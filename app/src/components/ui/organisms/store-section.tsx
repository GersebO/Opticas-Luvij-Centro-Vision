'use client'

import { useState } from 'react'
import { Clock, MapPin } from 'lucide-react'
import { WhatsappButton, type WhatsappAction } from '@/components/ui/molecules/whatsapp-button'
import { cn } from '@/lib/utils'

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
  /** Otras sucursales; si hay, un selector alterna dirección, botón y mapa */
  extraBranches?: StoreBranch[]
}

export function StoreSection({ address, unit, mall, city, schedule, mapUrl, whatsapp, extraBranches = [] }: StoreSectionProps) {
  const [selected, setSelected] = useState(0)
  const branches = [
    { address, unit, mall, city, schedule, mapUrl, whatsapp },
    ...extraBranches.map((extra) => ({ ...extra, unit: '', mall: '', schedule: null })),
  ]
  const branch = branches[selected] ?? branches[0]
  return (
    <section id="sucursal" aria-labelledby="store-title" className="scroll-mt-28 bg-ink px-4 py-14 text-ink-foreground">
      <div className="mx-auto grid max-w-5xl gap-10 @3xl/landing:grid-cols-2">
        <div className="space-y-5">
          <h2 id="store-title" className="text-4xl font-black uppercase">Consulta <span className="block text-brand">presencial</span></h2>
          <p className="opacity-80">Si no tienes tu receta actualizada, visítanos y agenda una evaluación visual.</p>
          {branches.length > 1 && (
            <div role="group" aria-label="Elige una sucursal" className="flex flex-wrap gap-2">
              {branches.map((item, index) => (
                <button
                  key={item.address}
                  type="button"
                  aria-pressed={item === branch}
                  onClick={() => setSelected(index)}
                  className={cn('cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition', item === branch ? 'border-ink-foreground bg-ink-foreground text-ink' : 'border-ink-foreground/30 hover:border-ink-foreground')}
                >
                  {item.address}
                </button>
              ))}
            </div>
          )}
          <div className="flex gap-3">
            <MapPin aria-hidden className="size-6 shrink-0 text-brand" />
            <address className="not-italic">
              <strong className="block uppercase">Nuestra sucursal</strong>
              {[branch.address, branch.unit].filter(Boolean).join(', ')}
              {branch.mall && <span className="block opacity-80">{branch.mall}</span>}
              <span className="block opacity-80">{branch.city}</span>
            </address>
          </div>
          {branch.schedule && (
            <div className="flex gap-3">
              <Clock aria-hidden className="size-6 shrink-0 text-brand" />
              <p className="whitespace-pre-line">{branch.schedule}</p>
            </div>
          )}
          <WhatsappButton {...branch.whatsapp} label="Agendar hora" variant="brand" size="hero" />
        </div>
        <iframe key={branch.mapUrl + branch.address} title={`Mapa: ${branch.address}`} src={branch.mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-2xl border-0 bg-surface @3xl/landing:h-full @3xl/landing:min-h-96" />
      </div>
    </section>
  )
}
