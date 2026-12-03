import { AuthGuard } from '@/components/layout/AuthGuard'
import { ProductList } from '@/components/functional/product/ProductList'

export default function Page() {
  return (
    <AuthGuard roles={['admin', 'editor']}>
      <ProductList />
    </AuthGuard>
  )
}
