'use client'

import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { Button } from '@/components/ui/atoms/button'
import { Badge } from '@/components/ui/atoms/badge'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/atoms/dialog'
import { Price } from '@/components/ui/atoms/price'
import { ProductImage } from '@/components/ui/atoms/product-image'
import { WhatsappButton, type WhatsappAction } from '@/components/ui/molecules/whatsapp-button'
import { cn } from '@/lib/utils'

export interface ProductDetailData {
  slug: string
  name: string
  price?: string
  tag: string | null
  description: string
  features: string[]
  images: { src: string; alt: string }[]
  whatsapp: WhatsappAction
}

interface ProductDetailProps {
  /** Producto abierto; null = ventana cerrada */
  product: ProductDetailData | null
  /** Botón cerrar, tecla Escape o clic fuera */
  onClose: () => void
}

function Gallery({ product }: { product: ProductDetailData }) {
  const [index, setIndex] = useState(0)
  const current = product.images[index]

  return (
    <div className="space-y-2">
      <ProductImage src={current?.src} alt={current?.alt || product.name} eager className="rounded-xl" />
      {product.images.length > 1 && (
        <ul className="flex flex-wrap gap-2">
          {product.images.map((image, i) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ver foto ${i + 1}`}
                aria-pressed={i === index}
                className={cn('block w-20 cursor-pointer overflow-hidden rounded-lg border-2', i === index ? 'border-brand' : 'border-transparent')}
              >
                <ProductImage src={image.src} alt={image.alt || `${product.name} ${i + 1}`} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function ProductDetail({ product, onClose }: ProductDetailProps) {
  return (
    <Dialog open={product !== null} onOpenChange={(open) => { if (!open) onClose() }}>
      {product && (
        <DialogContent showCloseButton={false} className="max-h-[92dvh] overflow-y-auto sm:max-w-lg">
          <DialogClose asChild>
            <Button variant="secondary" size="icon-lg" aria-label="Cerrar" className="absolute top-5 right-5 z-10 rounded-full shadow">
              <X aria-hidden />
            </Button>
          </DialogClose>
          {/* key: al cambiar de producto la galería vuelve a la primera foto */}
          <Gallery key={product.slug} product={product} />
          {product.tag && <Badge className="w-fit bg-ink text-ink-foreground uppercase">{product.tag}</Badge>}
          <DialogTitle className="text-2xl font-black uppercase">{product.name}</DialogTitle>
          <Price value={product.price} className="text-3xl text-brand" />
          <DialogDescription className="text-base">{product.description}</DialogDescription>
          {product.features.length > 0 && (
            <ul className="space-y-1.5">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm font-medium">
                  <Check aria-hidden className="size-4 text-brand" /> {feature}
                </li>
              ))}
            </ul>
          )}
          <WhatsappButton {...product.whatsapp} label="Cotizar por WhatsApp" />
        </DialogContent>
      )}
    </Dialog>
  )
}
