import { Clock, MapPin } from 'lucide-react'
import { WhatsappButton, type WhatsappAction } from '@/components/ui/molecules/whatsapp-button'

export interface StoreBranch {
  /** Calle y número */
  address: string
  /** Ciudad */
  city: string
  /** URL del mapa embebido */
  mapUrl: string
  /** Botón Agendar hora de esta sucursal */
  whatsapp: WhatsappAction
}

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
  /** Otras sucursales; se muestran debajo de la principal */
  extraBranches?: StoreBranch[]
}

const MAP_CLASS = 'h-80 w-full rounded-2xl border-0 bg-surface @3xl/landing:h-full'

export function StoreSection({ address, unit, mall, city, schedule, mapUrl, whatsapp, extraBranches = [] }: StoreSectionProps) {
  return (
    <section id="sucursal" aria-labelledby="store-title" className="scroll-mt-28 bg-ink px-4 py-14 text-ink-foreground">
      <div className="mx-auto grid max-w-5xl gap-10 @3xl/landing:grid-cols-2">
        <div className="space-y-5">
          <h2 id="store-title" className="text-4xl font-black uppercase">Consulta <span className="block text-brand">presencial</span></h2>
          <p className="opacity-80">Si no tienes tu receta actualizada, visítanos y agenda una evaluación visual.</p>
          <div className="flex gap-3">
            <MapPin aria-hidden className="size-6 shrink-0 text-brand" />
            <address className="not-italic">
              <strong className="block uppercase">{extraBranches.length > 0 ? 'Sucursal 1' : 'Nuestra sucursal'}</strong>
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
        <iframe title={`Mapa: ${address}`} src={mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className={MAP_CLASS} />
      </div>
      {extraBranches.map((branch, index) => (
        <div key={branch.address} data-slot="store-branch" className="mx-auto mt-12 grid max-w-5xl gap-10 border-t border-ink-foreground/20 pt-12 @3xl/landing:grid-cols-2">
          <div className="space-y-5">
            <div className="flex gap-3">
              <MapPin aria-hidden className="size-6 shrink-0 text-brand" />
              <address className="not-italic">
                <strong className="block uppercase">Sucursal {index + 2}</strong>
                {branch.address}
                <span className="block opacity-80">{branch.city}</span>
              </address>
            </div>
            <WhatsappButton {...branch.whatsapp} label="Agendar hora" variant="brand" size="hero" />
          </div>
          <iframe title={`Mapa: ${branch.address}`} src={branch.mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className={`${MAP_CLASS} @3xl/landing:min-h-64`} />
        </div>
      ))}
    </section>
  )
}
