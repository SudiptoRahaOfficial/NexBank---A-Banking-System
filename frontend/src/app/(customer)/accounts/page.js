import ProtectedRoute from '@/components/shared/ProtectedRoute'
import Accounts from '@/components/application/accounts/accounts'

export default function AccountsPage() {
	return (
		<ProtectedRoute>
			<Accounts />
		</ProtectedRoute>
	)
}