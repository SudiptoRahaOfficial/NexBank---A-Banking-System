import ProtectedRoute from '@/components/shared/ProtectedRoute'
import Dashboard from '@/components/application/dashboard/dashboard'

export default function DashboardPage() {
	return (
		<ProtectedRoute>
			<Dashboard />
		</ProtectedRoute>
	)
}