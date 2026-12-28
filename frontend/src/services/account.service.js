// responsibility: one function per account endpoint

import { http } from './client'

// the list endpoint returns "_id" but create returns "id": the UI only sees "id"
function normalizeAccount(account) {
	return {
		id: account.id ?? account._id,
		user: account.user,
		status: account.status,
		currency: account.currency,
		createdAt: account.createdAt ?? null,
	}
}

// GET /api/accounts
export async function getAccounts() {
	const data = await http.get('/accounts', { auth: true })
	return data.accounts.map(normalizeAccount)
}

// POST /api/accounts/create-account
export async function createAccount() {
	const data = await http.post('/accounts/create-account', undefined, {
		auth: true,
	})
	return normalizeAccount(data.account)
}

// GET /api/accounts/balance/:accountId
export async function getAccountBalance(accountId) {
	const data = await http.get(
		`/accounts/balance/${encodeURIComponent(accountId)}`,
		{ auth: true },
	)
	return data.balance.currentBalance
}