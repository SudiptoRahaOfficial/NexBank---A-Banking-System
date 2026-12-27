'use client'

// responsibility: render protected pages only for a signed-in user
// note: this is a UX guard, the backend still enforces the real security

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { AlertCircle, RefreshCw } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import LoadingScreen from '@/components/shared/loadingScreen'

function SessionError() {
	return (
		<main className='flex min-h-dvh items-center justify-center bg-[#F4F6FB] px-4 text-[#202B49]'>
			<div
				role='alert'
				className='w-full max-w-md rounded-2xl border border-[#E2E5F0] bg-white p-8 text-center shadow-xl shadow-slate-900/4'
			>
				<AlertCircle
					size={32}
					className='mx-auto text-amber-600'
					aria-hidden='true'
				/>

				<h1 className='mt-4 text-xl font-semibold tracking-tight'>
					We couldn&apos;t check your session
				</h1>

				<p className='mt-2 text-sm leading-6 text-slate-500'>
					Please check your connection and try again.
				</p>

				<button
					type='button'
					onClick={() => window.location.reload()}
					className='mt-6 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200'
				>
					<RefreshCw
						size={16}
						aria-hidden='true'
					/>
					Try again
				</button>
			</div>
		</main>
	)
}

export default function ProtectedRoute({ children }) {
	const router = useRouter()
	const { user, isLoading, sessionError } = useAuth()

	// redirect only when we know the user is signed out
	const shouldRedirect = !isLoading && !user && !sessionError

	useEffect(() => {
		if (shouldRedirect) router.replace('/signin')
	}, [shouldRedirect, router])

	// the check itself failed (network or server problem)
	if (!isLoading && !user && sessionError) return <SessionError />

	// checking the session, or redirecting
	if (isLoading || !user) return <LoadingScreen />

	return children
}