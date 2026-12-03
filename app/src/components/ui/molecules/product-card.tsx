import { Badge } from '@/components/ui/atoms/badge'
import { Button } from '@/components/ui/atoms/button'
import { Price } from '@/components/ui/atoms/price'
import { ProductImage } from '@/components/ui/atoms/product-image'
import { WhatsappButton, type WhatsappAction } from '@/components/ui/molecules/whatsapp-button'

export interface ProductCardData {
  slug: string
  name: string
  /** Precio formateado; sin él se muestra cargando */
  price?: string
  tag: string | null
  description: string
  image?: { src: string; alt: string }
  whatsapp: WhatsappAction
}

interface ProductCardProps {
  /** Datos de la tarjeta */
  product: ProductCardData
  /** Abre el detalle */
  onOpen: (slug: string) => void
}

export function ProductCard({ product, onOpen }: ProductCardProps) {
  return (
    <article data-slot="product-card" className="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-ink/10 bg-card transition hover:border-ink hover:shadow-xl">
      <button type="button" onClick={() => onOpen(product.slug)} aria-label={`Ver fotos de ${product.name}`} className="relative cursor-pointer">
        <ProductImage src={product.image?.src} alt={product.image?.alt || product.name} />
        {product.tag && <Badge className="absolute top-3 left-3 bg-ink text-ink-foreground uppercase">{product.tag}</Badge>}
      </button>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl font-extrabold uppercase">{product.name}</h3>
          <Price value={product.price} className="text-2xl text-brand" />
        </div>
        <p className="flex-1 text-sm text-muted-foreground">{product.description}</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="touch" className="flex-1 rounded-full" onClick={() => onOpen(product.slug)}>Ver detalle</Button>
          <WhatsappButton {...product.whatsapp} label="Cotizar" className="flex-1" />
        </div>
      </div>
    </article>
  )
}
