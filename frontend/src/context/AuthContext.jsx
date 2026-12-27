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

	useEffect(() => {
		let isActive = true
		const unsubscribe = onSessionExpired(() => setUser(null))

		async function restoreSession() {
			try {
				const data = await refreshSession()
				if (isActive) setUser(data.user)
			} catch {
				// no restorable session: stay signed out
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
			isAuthenticated: Boolean(user),
			// these three don't change auth state
			signup: authService.signup,
			verifyEmail: authService.verifyEmail,
			resendVerifyEmail: authService.resendVerifyEmail,
			signin,
			signout,
			signoutAll,
		}),
		[user, isLoading, signin, signout, signoutAll],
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