'use client'

// responsibility: keeps the user's accounts and balances & exposes account actions

import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from 'react'
import * as accountService from '@/services/account.service'

const AccountContext = createContext(null)

export function AccountProvider({ children }) {
	const [accounts, setAccounts] = useState([])
	// { [accountId]: { amount, isLoading, error } }
	const [balances, setBalances] = useState({})
	const [isLoading, setIsLoading] = useState(true)
	const [error, setError] = useState('')
	const [isCreating, setIsCreating] = useState(false)

	// used to ignore responses that arrive out of order
	const accountsRequestRef = useRef(0)
	const balanceRequestsRef = useRef({})
	// shared in-flight create request, so a double click makes one account
	const createRequestRef = useRef(null)

	const refreshBalance = useCallback(async (accountId) => {
		const requestId = (balanceRequestsRef.current[accountId] ?? 0) + 1
		balanceRequestsRef.current[accountId] = requestId

		const update = (changes) => {
			if (balanceRequestsRef.current[accountId] !== requestId) return

			setBalances((previous) => ({
				...previous,
				[accountId]: {
					// null means unknown: never show it as zero
					amount: null,
					...previous[accountId],
					...changes,
				},
			}))
		}

		update({ isLoading: true, error: '' })

		try {
			const amount = await accountService.getAccountBalance(accountId)
			update({ amount, isLoading: false })
		} catch (balanceError) {
			update({ isLoading: false, error: balanceError.message })
		}
	}, [])

	const loadAccounts = useCallback(async () => {
		const requestId = ++accountsRequestRef.current
		const isLatest = () => requestId === accountsRequestRef.current

		try {
			const list = await accountService.getAccounts()
			if (!isLatest()) return

			setAccounts(list)
			setError('')

			// balances load separately, so one failure doesn't hide the rest
			list.forEach((account) => refreshBalance(account.id))
		} catch (loadError) {
			if (isLatest()) setError(loadError.message)
		} finally {
			if (isLatest()) setIsLoading(false)
		}
	}, [refreshBalance])

	useEffect(() => {
		loadAccounts()
	}, [loadAccounts])

	const refreshAccounts = useCallback(() => {
		setIsLoading(true)
		setError('')
		return loadAccounts()
	}, [loadAccounts])

	const createAccount = useCallback(() => {
		if (createRequestRef.current) return createRequestRef.current

		setIsCreating(true)

		createRequestRef.current = accountService
			.createAccount()
			.then((account) => {
				setAccounts((previous) => [...previous, account])
				return account
			})
			.finally(() => {
				// re-sync even on failure: a timed out request may have succeeded
				loadAccounts()
				createRequestRef.current = null
				setIsCreating(false)
			})

		return createRequestRef.current
	}, [loadAccounts])

	const value = useMemo(
		() => ({
			accounts,
			balances,
			isLoading,
			error,
			isCreating,
			createAccount,
			refreshAccounts,
			refreshBalance,
		}),
		[
			accounts,
			balances,
			isLoading,
			error,
			isCreating,
			createAccount,
			refreshAccounts,
			refreshBalance,
		],
	)

	return (
		<AccountContext.Provider value={value}>
			{children}
		</AccountContext.Provider>
	)
}

export function useAccounts() {
	const context = useContext(AccountContext)

	if (!context) {
		throw new Error('useAccounts must be used inside AccountProvider')
	}

	return context
}