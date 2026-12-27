import ProtectedRoute from '@/components/shared/ProtectedRoute'
import FundTransfer from '@/components/application/transfer/transfer'

export default function FundTransferPage() {
	return (
		<ProtectedRoute>
			<FundTransfer />
		</ProtectedRoute>
	)
}