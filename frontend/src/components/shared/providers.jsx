'use client'

import { AuthProvider } from '@/context/AuthContext'
import { AccountProvider } from '@/context/AccountContext'

export default function Providers({ children }) {
	return (
		<AuthProvider>
			<AccountProvider>{children}</AccountProvider>
		</AuthProvider>
	)
}