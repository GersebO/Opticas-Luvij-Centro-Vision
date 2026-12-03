'use client'

import { useState } from 'react'
import { EntityForm, type FieldConfig } from '@/components/ui/organisms/entity-form'
import { ImageManager } from '@/components/ui/organisms/image-manager'
import { useProduct } from '@/store/hooks/useProduct.hook'
import type { IProduct } from '@/store/interfaces/product.interface'
import { assetUrl } from '@/utils/assets'
import { formToProduct, productToForm, type ProductFormValues } from '@/utils/forms'

const FIELDS: FieldConfig[] = [
  { name: 'name', label: 'Nombre' },
  { name: 'slug', label: 'Identificador del enlace', hint: 'Se usa en #producto/…; vacío = se genera desde el nombre' },
  { name: 'price', label: 'Precio en pesos', type: 'number' },
  { name: 'tag', label: 'Etiqueta (opcional)' },
  { name: 'description', label: 'Descripción', type: 'textarea' },
  { name: 'features', label: 'Características', type: 'textarea', hint: 'Una por línea' },
  { name: 'sortOrder', label: 'Orden en el catálogo', type: 'number' },
  { name: 'isActive', label: 'Visible en la web', type: 'checkbox' },
]

interface ProductFormProps {
  product: IProduct | null   // null = nuevo
  onClose: () => void
}

export const ProductForm: React.FC<ProductFormProps> = ({ product, onClose }) => {
  const { productUpsert, productUploadImage, productRemoveImage, isLoading, hasError, errorMessage, fieldErrors } = useProduct()
  const [values, setValues] = useState<ProductFormValues>(() => productToForm(product))
  const [alt, setAlt] = useState('')

  const handleSubmit = async () => {
    if (await productUpsert(formToProduct(values, product?.id))) onClose()
  }

  return (
    <div className="grid gap-8 rounded-xl bg-card p-4 @3xl/shell:grid-cols-2">
      <div className="space-y-4">
        <h2 className="font-bold">{product ? `Editar ${product.name}` : 'Nuevo producto'}</h2>
        <EntityForm
          fields={FIELDS}
          values={values}
          // "features.0" (error de una línea) se muestra en el campo "features"
          errors={Object.fromEntries(Object.entries(fieldErrors).map(([field, message]) => [field.split('.')[0], message]))}
          errorMessage={hasError ? errorMessage : undefined}
          isLoading={isLoading}
          onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      </div>
      {product ? (
        <ImageManager
          images={product.images.map((i) => ({ id: i.id, src: assetUrl(i.url), alt: i.alt }))}
          alt={alt}
          isLoading={isLoading}
          onAltChange={setAlt}
          onUpload={async (file) => { if (await productUploadImage(product.id, file, alt)) setAlt('') }}
          onRemove={productRemoveImage}
        />
      ) : (
        <p className="text-sm text-muted-foreground">Guarda el producto para agregarle fotos.</p>
      )}
    </div>
  )
}
