import { Landmark, ShieldCheck } from 'lucide-react'

export default function LoadingScreen({
	title = 'Securing your session',
	message = 'Please wait while we prepare your accounts.',
}) {
	return (
		<main className='relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#F4F6FB] px-6 text-[#202B49]'>
			{/* Background decoration */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 overflow-hidden'
			>
				<div className='absolute -left-28 -top-32 h-80 w-80 rounded-full bg-indigo-100/70 blur-3xl' />
				<div className='absolute -right-28 top-1/3 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl' />
				<div className='absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-violet-100/40 blur-3xl' />
			</div>

			<div
				role='status'
				aria-live='polite'
				className='relative flex w-full max-w-sm flex-col items-center text-center'
			>
				{/* NexBank branding */}
				<div className='mb-10 flex items-center gap-2'>
					<span className='flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/15'>
						<Landmark
							size={21}
							aria-hidden='true'
						/>
					</span>

					<span className='text-2xl font-bold tracking-tight'>
						Nex<span className='text-indigo-600'>Bank</span>
					</span>
				</div>

				{/* Loading indicator */}
				<div
					aria-hidden='true'
					className='relative mb-7 flex h-14 w-14 items-center justify-center'
				>
					<div className='absolute inset-0 rounded-full border-2 border-indigo-100' />
					<div className='absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-indigo-600 motion-reduce:animate-none' />
					<ShieldCheck
						size={22}
						className='text-indigo-600'
					/>
				</div>

				{/* Loading message */}
				<p className='text-base font-semibold tracking-tight'>
					{title}
				</p>
				<p className='mt-2 text-sm leading-6 text-slate-500'>
					{message}
				</p>

				{/* Loading progress animation */}
				<div
					aria-hidden='true'
					className='mt-8 h-1 w-36 overflow-hidden rounded-full bg-[#E2E5F0]'
				>
					<div className='h-full w-1/2 animate-[nexbank-loading_1.8s_ease-in-out_infinite] rounded-full bg-indigo-600 motion-reduce:animate-none' />
				</div>
			</div>

			{/* Footer */}
			<p className='absolute inset-x-0 bottom-7 px-6 text-center text-xs font-medium tracking-wide text-slate-400'>
				Banking built on trust and security.
			</p>
		</main>
	)
}