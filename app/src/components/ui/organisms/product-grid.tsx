import { ProductCard, type ProductCardData } from '@/components/ui/molecules/product-card'

interface ProductGridProps {
  /** Productos en el orden en que se muestran */
  products: ProductCardData[]
  /** Aviso bajo el título (p. ej. catálogo sin conexión) */
  notice?: string
  /** Abre el detalle */
  onOpen: (slug: string) => void
}

export function ProductGrid({ products, notice, onOpen }: ProductGridProps) {
  return (
    <section id="catalogo" aria-labelledby="catalog-title" className="scroll-mt-28 px-4 py-14">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="space-y-3 text-center">
          <h2 id="catalog-title" className="text-4xl font-black uppercase">Nuestro catálogo</h2>
          <div aria-hidden className="mx-auto h-1.5 w-20 bg-brand" />
          {notice && <p role="status" className="text-sm text-muted-foreground">{notice}</p>}
        </div>
        {products.length === 0 ? (
          <p className="text-center text-muted-foreground">Pronto publicaremos nuevos modelos. Escríbenos por WhatsApp.</p>
        ) : (
          <ul className="grid gap-6 @2xl/landing:grid-cols-2 @5xl/landing:grid-cols-3">
            {products.map((product) => (
              <li key={product.slug}><ProductCard product={product} onOpen={onOpen} /></li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
