'use client'

import { useState } from 'react'
import { WhatsappButton, type WhatsappAction } from '@/components/ui/molecules/whatsapp-button'
import { cn } from '@/lib/utils'

export interface StoreBranch {
  /** Calle y número */
  address: string
  /** Ciudad */
  city: string
  /** Horario; null = por confirmar, no se muestra */
  schedule: string | null
  /** URL del mapa embebido */
  mapUrl: string
  /** Enlace para abrir el mapa en otra pestaña */
  mapLink: string
  /** Botón Agendar hora cuando esta sucursal está elegida */
  whatsapp: WhatsappAction
}

interface StoreSectionProps extends StoreBranch {
  /** Local */
  unit: string
  /** Centro comercial */
  mall: string
  /** Otras sucursales; si hay, cada una se puede ver en el mapa */
  extraBranches?: StoreBranch[]
}

export function StoreSection({ unit, mall, extraBranches = [], ...main }: StoreSectionProps) {
  const [selected, setSelected] = useState(0)
  const branches = [
    { ...main, title: [main.address, unit].filter(Boolean).join(', '), place: [mall, main.city].filter(Boolean).join(', ') },
    ...extraBranches.map((extra) => ({ ...extra, title: extra.address, place: extra.city })),
  ]
  const current = branches[selected] ?? branches[0]
  const choosable = branches.length > 1
  return (
    <section id="sucursal" aria-labelledby="store-title" className="scroll-mt-28 bg-ink px-4 py-14 text-ink-foreground">
      <div className="mx-auto grid max-w-5xl gap-10 @3xl/landing:grid-cols-2">
        <div className="space-y-5">
          <h2 id="store-title" className="text-4xl font-black uppercase">Consulta <span className="block text-brand">presencial</span></h2>
          <p className="opacity-80">Si no tienes tu receta actualizada, visítanos y agenda una evaluación visual.</p>
          <ul className="space-y-4">
            {branches.map((branch, index) => (
              <li key={branch.address} className={cn('border-l-4 pl-3', branch === current ? 'border-brand' : 'border-ink-foreground/20')}>
                <address className="not-italic">
                  <strong className="block">{branch.title}</strong>
                  <span className="block opacity-80">{branch.place}</span>
                </address>
                {branch.schedule && <p className="text-sm whitespace-pre-line opacity-80">{branch.schedule}</p>}
                {choosable && (
                  <button
                    type="button"
                    aria-pressed={branch === current}
                    aria-label={`Ver en el mapa: ${branch.address}`}
                    onClick={() => setSelected(index)}
                    className="cursor-pointer py-1 text-sm font-semibold underline decoration-brand decoration-2 underline-offset-4"
                  >
                    Ver en el mapa
                  </button>
                )}
              </li>
            ))}
          </ul>
          <WhatsappButton {...current.whatsapp} label="Agendar hora" variant="brand" size="hero" />
        </div>
        <div className="flex flex-col gap-2">
          <iframe key={current.address} title={`Mapa: ${current.address}`} src={current.mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-2xl border-0 bg-surface @3xl/landing:min-h-96 @3xl/landing:flex-1" />
          <a href={current.mapLink} target="_blank" rel="noopener noreferrer" className="w-fit py-1 text-sm underline underline-offset-4">Abrir en Google Maps</a>
        </div>
      </div>
    </section>
  )
}
