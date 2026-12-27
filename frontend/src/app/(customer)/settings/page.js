import ProtectedRoute from '@/components/shared/ProtectedRoute'
import Settings from '@/components/application/settings/settings'

export default function SettingsPage() {
	return (
		<ProtectedRoute>
			<Settings />
		</ProtectedRoute>
	)
}