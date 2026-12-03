import { AuthGuard } from '@/components/layout/AuthGuard'
import { StoreSettings } from '@/components/functional/store/StoreSettings'

export default function Page() {
  return (
    <AuthGuard roles={['admin']}>
      <StoreSettings />
    </AuthGuard>
  )
}
