'use client'

import { useEffect, useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/atoms/alert'
import { Button } from '@/components/ui/atoms/button'
import { Spinner } from '@/components/ui/atoms/spinner'
import { ProductTable } from '@/components/ui/organisms/product-table'
import { useAuth } from '@/store/hooks/useAuth.hook'
import { useProduct } from '@/store/hooks/useProduct.hook'
import { formatPrice } from '@/utils/format'
import { ProductForm } from './ProductForm'

export const ProductList: React.FC = () => {
  const { productList, selectedProduct, productGetAll, productRemove, productSelect, isLoading, hasError, errorMessage } = useProduct()
  const { user } = useAuth()
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    productSelect(null)
    productGetAll()
  }, [productGetAll, productSelect])

  const handleEdit = (id: string | null) => {
    productSelect(productList.find((p) => p.id === id) ?? null)
    setEditing(true)
  }

  const handleRemove = async (id: string) => {
    const name = productList.find((p) => p.id === id)?.name
    if (window.confirm(`¿Eliminar "${name}" del catálogo?`)) await productRemove(id)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Productos</h1>
        {!editing && <Button onClick={() => handleEdit(null)}>Nuevo producto</Button>}
      </div>
      {editing ? (
        <ProductForm key={selectedProduct?.id ?? 'new'} product={selectedProduct} onClose={() => { setEditing(false); productSelect(null) }} />
      ) : (
        <>
          {hasError && <Alert variant="destructive"><AlertDescription>{errorMessage}</AlertDescription></Alert>}
          {isLoading && productList.length === 0 ? <Spinner /> : (
            <ProductTable
              rows={productList.map((p) => ({ id: p.id, name: p.name, slug: p.slug, price: formatPrice(p.price), sortOrder: p.sortOrder, isActive: p.isActive, imageCount: p.images.length }))}
              onEdit={handleEdit}
              onRemove={user?.role === 'admin' ? handleRemove : undefined}
            />
          )}
        </>
      )}
    </div>
  )
}
