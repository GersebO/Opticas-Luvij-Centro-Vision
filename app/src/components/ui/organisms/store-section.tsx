import { Clock, MapPin } from 'lucide-react'
import { WhatsappButton, type WhatsappAction } from '@/components/ui/molecules/whatsapp-button'

interface StoreSectionProps {
  /** Calle y número */
  address: string
  /** Local */
  unit: string
  /** Centro comercial */
  mall: string
  /** Ciudad */
  city: string
  /** Horario; null = por confirmar, no se muestra */
  schedule: string | null
  /** URL del mapa embebido */
  mapUrl: string
  /** Botón Agendar hora */
  whatsapp: WhatsappAction
}

export function StoreSection({ address, unit, mall, city, schedule, mapUrl, whatsapp }: StoreSectionProps) {
  return (
    <section id="sucursal" aria-labelledby="store-title" className="scroll-mt-28 bg-ink px-4 py-14 text-ink-foreground">
      <div className="mx-auto grid max-w-5xl gap-10 @3xl/landing:grid-cols-2">
        <div className="space-y-5">
          <h2 id="store-title" className="text-4xl font-black uppercase">Consulta <span className="block text-brand">presencial</span></h2>
          <p className="opacity-80">Si no tienes tu receta actualizada, visítanos y agenda una evaluación visual.</p>
          <div className="flex gap-3">
            <MapPin aria-hidden className="size-6 shrink-0 text-brand" />
            <address className="not-italic">
              <strong className="block uppercase">Nuestra sucursal</strong>
              {[address, unit].filter(Boolean).join(', ')}
              <span className="block opacity-80">{mall}</span>
              <span className="block opacity-80">{city}</span>
            </address>
          </div>
          {schedule && (
            <div className="flex gap-3">
              <Clock aria-hidden className="size-6 shrink-0 text-brand" />
              <p className="whitespace-pre-line">{schedule}</p>
            </div>
          )}
          <WhatsappButton {...whatsapp} label="Agendar hora" variant="brand" size="hero" />
        </div>
        <iframe title={`Mapa: ${address}`} src={mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-2xl border-0 bg-surface @3xl/landing:h-full" />
      </div>
    </section>
  )
}
