// responsibility: one function per auth endpoint
import { http, setAccessToken, withSessionLock } from './client'

export function signup({ name, email, password }) {
	return http.post('/auth/signup', { name, email, password })
}

export function verifyEmail({ email, otp }) {
	return http.post('/auth/verify-email', { email, otp })
}

export function resendVerifyEmail({ email }) {
	return http.post('/auth/resend-verify-email', { email })
}

export function signin({ email, password }) {
	return withSessionLock(async () => {
		const data = await http.post('/auth/signin', { email, password })
		setAccessToken(data.accessToken)
		return data
	})
}

// forget the token only once the server session is really gone
function endSession(path) {
	return withSessionLock(async () => {
		try {
			await http.post(path)
		} catch (error) {
			// 401 means the session is already invalid
			if (error.status !== 401) throw error
		}
		setAccessToken(null)
	})
}

export function signout() {
	return endSession('/auth/signout')
}

export function signoutAll() {
	return withSessionLock(async () => {
		await http.post('/auth/signout-all')
		setAccessToken(null)
	})
}