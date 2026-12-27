import ProtectedRoute from '@/components/shared/ProtectedRoute'
import Transactions from '@/components/application/transactions/transactions'

export default function TransactionsPage() {
	return (
		<ProtectedRoute>
			<Transactions />
		</ProtectedRoute>
	)
}