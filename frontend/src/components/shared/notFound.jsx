import Link from 'next/link'
import { ArrowLeft, ArrowRight, Landmark, SearchX } from 'lucide-react'

export default function NotFound() {
	return (
		<main className='relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#F4F6FB] px-4 py-8 text-[#202B49] sm:px-6 sm:py-10'>
			{/* Background decoration */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 overflow-hidden'
			>
				<div className='absolute -left-28 -top-32 h-80 w-80 rounded-full bg-indigo-100/70 blur-3xl' />
				<div className='absolute -right-28 top-1/3 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl' />
				<div className='absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-violet-100/40 blur-3xl' />
			</div>

			<div className='relative w-full max-w-xl'>
				<section className='rounded-2xl border border-[#E2E5F0] bg-white p-6 text-center shadow-xl shadow-slate-900/4 sm:p-10'>
					{/* NexBank branding */}
					<Link
						href='/'
						aria-label='NexBank home'
						className='group inline-flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2'
					>
						<span className='flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/15 transition-colors group-hover:bg-indigo-700'>
							<Landmark
								size={19}
								aria-hidden='true'
							/>
						</span>

						<span className='text-xl font-bold tracking-tight'>
							Nex<span className='text-indigo-600'>Bank</span>
						</span>
					</Link>

					<div
						aria-hidden='true'
						className='mx-auto mt-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50 text-indigo-600'
					>
						<SearchX size={30} />
					</div>

					<p className='mt-6 text-sm font-semibold tracking-widest text-indigo-600'>
						ERROR 404
					</p>

					<h1 className='mt-2 text-2xl font-semibold tracking-tight sm:text-3xl'>
						Page not found
					</h1>

					<p className='mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500'>
						The page you are looking for doesn&apos;t exist or may
						have been moved. Your accounts are not affected.
					</p>

					<div className='mt-8 flex flex-col-reverse justify-center gap-3 sm:flex-row'>
						<Link
							href='/'
							className='inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#E2E5F0] bg-white px-5 text-sm font-semibold transition-colors hover:bg-[#F4F6FB] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200'
						>
							<ArrowLeft
								size={17}
								aria-hidden='true'
							/>
							Back to home
						</Link>

						<Link
							href='/dashboard'
							className='group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-md shadow-indigo-600/15 transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200'
						>
							Go to dashboard
							<ArrowRight
								size={17}
								className='transition-transform group-hover:translate-x-0.5'
								aria-hidden='true'
							/>
						</Link>
					</div>
				</section>
			</div>
		</main>
	)
}