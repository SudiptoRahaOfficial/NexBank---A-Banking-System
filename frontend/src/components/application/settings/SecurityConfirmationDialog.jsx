'use client'

import { useEffect, useRef } from 'react'
import { AlertTriangle, LoaderCircle, X } from 'lucide-react'

const FOCUSABLE_SELECTOR =
	'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'

export default function SecurityConfirmationDialog({
	isOpen,
	title,
	description,
	confirmLabel = 'Confirm',
	errorMessage,
	onConfirm,
	onClose,
	isLoading = false,
}) {
	const dialogRef = useRef(null)
	const cancelButtonRef = useRef(null)

	// latest props for the key listener, without re-subscribing it
	const latestRef = useRef({ onClose, isLoading })

	useEffect(() => {
		latestRef.current = { onClose, isLoading }
	})

	// runs only when the dialog opens or closes
	useEffect(() => {
		if (!isOpen) return

		const previousActiveElement = document.activeElement

		const handleKeyDown = (event) => {
			const dialog = dialogRef.current

			if (event.key === 'Escape' && !latestRef.current.isLoading) {
				event.preventDefault()
				latestRef.current.onClose?.()
			}

			if (event.key !== 'Tab' || !dialog) return

			const elements = dialog.querySelectorAll(FOCUSABLE_SELECTOR)

			// everything is disabled: keep focus inside the dialog
			if (elements.length === 0) {
				event.preventDefault()
				return
			}

			const firstElement = elements[0]
			const lastElement = elements[elements.length - 1]

			if (event.shiftKey && document.activeElement === firstElement) {
				event.preventDefault()
				lastElement.focus()
			} else if (
				!event.shiftKey &&
				document.activeElement === lastElement
			) {
				event.preventDefault()
				firstElement.focus()
			}
		}

		document.addEventListener('keydown', handleKeyDown)

		return () => {
			document.removeEventListener('keydown', handleKeyDown)
			previousActiveElement?.focus()
		}
	}, [isOpen])

	// disabled buttons can't hold focus, so move it to the dialog while loading
	useEffect(() => {
		if (!isOpen) return

		const target = isLoading ? dialogRef.current : cancelButtonRef.current
		target?.focus()
	}, [isOpen, isLoading])

	if (!isOpen) return null

	const handleBackdropClick = (event) => {
		if (event.target === event.currentTarget && !isLoading) {
			onClose?.()
		}
	}

	return (
		<div
			className='fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/50 p-4 backdrop-blur-sm'
			onMouseDown={handleBackdropClick}
		>
			<div
				ref={dialogRef}
				tabIndex={-1}
				role='alertdialog'
				aria-modal='true'
				aria-busy={isLoading}
				aria-labelledby='security-dialog-title'
				aria-describedby='security-dialog-description'
				className='w-full max-w-md rounded-2xl border border-[#E2E5F0] bg-white p-5 shadow-xl outline-none sm:p-6'
			>
				<div className='flex items-start justify-between gap-4'>
					<div className='flex items-start gap-3'>
						<div className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]'>
							<AlertTriangle size={21} />
						</div>

						<div className='pt-0.5'>
							<h2
								id='security-dialog-title'
								className='text-lg font-semibold text-[#202B49]'
							>
								{title}
							</h2>

							<p
								id='security-dialog-description'
								className='mt-2 text-sm leading-6 text-[#6B7280]'
							>
								{description}
							</p>
						</div>
					</div>

					<button
						type='button'
						onClick={onClose}
						disabled={isLoading}
						aria-label='Close confirmation dialog'
						className='flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#6B7280] transition-colors hover:bg-[#F4F6FB] hover:text-[#202B49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-50'
					>
						<X size={18} />
					</button>
				</div>

				{errorMessage && (
					<p
						role='alert'
						className='mt-5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm leading-5 text-[#B91C1C]'
					>
						{errorMessage}
					</p>
				)}

				<div className='mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end'>
					<button
						ref={cancelButtonRef}
						type='button'
						onClick={onClose}
						disabled={isLoading}
						className='inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#E2E5F0] bg-white px-4 py-2.5 text-sm font-medium text-[#202B49] transition-colors hover:bg-[#F4F6FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-50'
					>
						Cancel
					</button>

					<button
						type='button'
						onClick={onConfirm}
						disabled={isLoading}
						className='inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] disabled:cursor-not-allowed disabled:opacity-60'
					>
						{isLoading && (
							<LoaderCircle
								size={16}
								className='animate-spin'
							/>
						)}

						{isLoading ? 'Processing...' : confirmLabel}
					</button>
				</div>
			</div>
		</div>
	)
}