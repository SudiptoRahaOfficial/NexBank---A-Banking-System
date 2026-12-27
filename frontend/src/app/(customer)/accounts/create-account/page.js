import ProtectedRoute from '@/components/shared/ProtectedRoute'
import CreateAccount from '@/components/application/create-account/createAccount'

export default function CreateAccountPage() {
	return (
		<ProtectedRoute>
			<CreateAccount />
		</ProtectedRoute>
	)
}