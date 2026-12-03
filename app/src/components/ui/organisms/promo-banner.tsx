import { Price } from '@/components/ui/atoms/price'
import { WhatsappButton, type WhatsappAction } from '@/components/ui/molecules/whatsapp-button'

interface PromoBannerProps {
  /** Título de la promoción */
  title: string
  /** Complemento del título */
  subtitle: string
  /** Condiciones visibles (RF-F03) */
  conditions: string
  /** Precio formateado; sin él se muestra cargando */
  price?: string
  /** Botón de la promoción */
  whatsapp: WhatsappAction
}

export function PromoBanner({ title, subtitle, conditions, price, whatsapp }: PromoBannerProps) {
  return (
    <section aria-labelledby="promo-title" className="bg-brand px-4 py-12 text-brand-foreground">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center @3xl/landing:flex-row @3xl/landing:justify-between @3xl/landing:text-left">
        <div className="space-y-2">
          <p className="inline-block bg-ink px-3 py-1 text-xs font-bold uppercase tracking-widest">Promoción estrella</p>
          <h2 id="promo-title" className="text-3xl font-black uppercase @3xl/landing:text-5xl">
            {title} <span className="block">{subtitle}</span>
          </h2>
          {conditions && <p className="text-sm font-semibold">*{conditions}</p>}
        </div>
        <div className="flex flex-col items-center gap-4">
          <Price value={price} className="text-6xl font-black" />
          <WhatsappButton {...whatsapp} label="Lo quiero" variant="ink" size="hero" />
        </div>
      </div>
    </section>
  )
}
