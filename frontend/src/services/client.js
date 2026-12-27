// responsibility: single place for all http communication with the backend
import axios from 'axios'

// access token stays in memory only (never localStorage)
let accessToken = null
// shared in-flight refresh request
let refreshPromise = null
// lets AuthContext know when the session has ended
let sessionExpiredHandler = null

export class ApiError extends Error {
	constructor(message, status, data = null) {
		super(message)
		this.name = 'ApiError'
		this.status = status
		this.data = data
	}
}

export function setAccessToken(token) {
	accessToken = token
}

export function onSessionExpired(handler) {
	sessionExpiredHandler = handler
	return () => {
		sessionExpiredHandler = null
	}
}

// runs cookie-changing requests one at a time, even across browser tabs
export function withSessionLock(task) {
	if (typeof navigator !== 'undefined' && navigator.locks) {
		return navigator.locks.request('nexbank:session', task)
	}
	return task()
}

export const http = axios.create({
	baseURL: '/api',
	// generous, because some endpoints send email before responding
	timeout: 30000,
})

function toApiError(error) {
	if (error instanceof ApiError) return error

	const { response, code } = error

	if (!response) {
		const message =
			code === 'ECONNABORTED'
				? 'The request timed out. Please try again.'
				: 'Network error. Please check your connection.'
		return new ApiError(message, 0)
	}

	const fallback =
		response.status === 429
			? 'Too many attempts. Please wait and try again.'
			: 'Something went wrong. Please try again.'

	return new ApiError(
		response.data?.message || fallback,
		response.status,
		response.data,
	)
}

http.interceptors.request.use((config) => {
	if (config.auth && accessToken) {
		config.headers.Authorization = `Bearer ${accessToken}`
		config.sentToken = accessToken
	}
	return config
})

http.interceptors.response.use(
	(response) => {
		const { data, status } = response

		// NexBank can return 200 with status: 'failed'
		if (data?.status === 'failed') {
			throw new ApiError(data.message, status, data)
		}

		return data
	},
	async (error) => {
		const { config, response } = error

		// retry a protected request once after a 401
		if (response?.status === 401 && config?.auth && !config.isRetry) {
			config.isRetry = true

			// refresh only if no one else has already replaced the token
			if (config.sentToken === accessToken) await refreshSession()

			return http(config)
		}

		throw toApiError(error)
	},
)

export function refreshSession() {
	if (!refreshPromise) {
		refreshPromise = withSessionLock(async () => {
			try {
				const data = await http.post('/auth/refresh-token')
				accessToken = data.accessToken
				return data
			} catch (error) {
				// only a 401 ends the session, not a network blip or a 500
				if (error.status === 401) {
					accessToken = null
					sessionExpiredHandler?.()
				}
				throw error
			}
		}).finally(() => {
			refreshPromise = null
		})
	}

	return refreshPromise
}