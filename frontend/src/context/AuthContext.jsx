'use client'

import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from 'react'
import * as authService from '@/services/auth.service'
import { onSessionExpired, refreshSession } from '@/services/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null)
	// true until the existing session has been checked
	const [isLoading, setIsLoading] = useState(true)
	// true when the session check itself failed
	const [sessionError, setSessionError] = useState(false)

	useEffect(() => {
		let isActive = true
		const unsubscribe = onSessionExpired(() => setUser(null))

		async function restoreSession() {
			try {
				const data = await refreshSession()
				if (isActive) setUser(data.user)
			} catch (error) {
				// 401 just means signed out, anything else is a real failure
				if (isActive && error.status !== 401) setSessionError(true)
			} finally {
				if (isActive) setIsLoading(false)
			}
		}

		restoreSession()

		return () => {
			isActive = false
			unsubscribe()
		}
	}, [])

	const signin = useCallback(async (credentials) => {
		const data = await authService.signin(credentials)
		setSessionError(false)
		setUser(data.user)
		return data
	}, [])

	const signout = useCallback(async () => {
		await authService.signout()
		setUser(null)
	}, [])

	const signoutAll = useCallback(async () => {
		await authService.signoutAll()
		setUser(null)
	}, [])

	const value = useMemo(
		() => ({
			user,
			isLoading,
			sessionError,
			isAuthenticated: Boolean(user),
			isSystemUser: user?.systemUser === true,
			// these three don't change auth state
			signup: authService.signup,
			verifyEmail: authService.verifyEmail,
			resendVerifyEmail: authService.resendVerifyEmail,
			signin,
			signout,
			signoutAll,
		}),
		[user, isLoading, sessionError, signin, signout, signoutAll],
	)

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
	const context = useContext(AuthContext)

	if (!context) {
		throw new Error('useAuth must be used inside AuthProvider')
	}

	return context
}