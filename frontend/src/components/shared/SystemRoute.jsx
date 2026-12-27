'use client'

// responsibility: render system pages only for a signed-in system user
// note: this is a UX guard, the backend must still check systemUser

import Link from 'next/link'
import { ArrowLeft, ShieldAlert } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import ProtectedRoute from '@/components/shared/ProtectedRoute'

function AccessDenied() {
	return (
		<main className='flex min-h-dvh items-center justify-center bg-[#F4F6FB] px-4 text-[#202B49]'>
			<div className='w-full max-w-md rounded-2xl border border-[#E2E5F0] bg-white p-8 text-center shadow-xl shadow-slate-900/4'>
				<ShieldAlert
					size={32}
					className='mx-auto text-red-600'
					aria-hidden='true'
				/>

				<h1 className='mt-4 text-xl font-semibold tracking-tight'>
					Access denied
				</h1>

				<p className='mt-2 text-sm leading-6 text-slate-500'>
					Your account does not have permission to view this page.
				</p>

				<Link
					href='/dashboard'
					className='mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200'
				>
					<ArrowLeft
						size={16}
						aria-hidden='true'
					/>
					Back to dashboard
				</Link>
			</div>
		</main>
	)
}

// runs only after ProtectedRoute has confirmed there is a user
function SystemUserGate({ children }) {
	const { isSystemUser } = useAuth()

	if (!isSystemUser) return <AccessDenied />

	return children
}

export default function SystemRoute({ children }) {
	return (
		<ProtectedRoute>
			<SystemUserGate>{children}</SystemUserGate>
		</ProtectedRoute>
	)
}