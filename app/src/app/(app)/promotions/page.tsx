import { AuthGuard } from '@/components/layout/AuthGuard'
import { PromotionEditor } from '@/components/functional/promotion/PromotionEditor'

export default function Page() {
  return (
    <AuthGuard roles={['admin', 'editor']}>
      <PromotionEditor />
    </AuthGuard>
  )
}
