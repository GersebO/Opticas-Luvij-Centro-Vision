import { Glasses } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface LogoBrand {
  /** Nombre principal de la marca */
  name: string
  /** Bajada bajo el nombre */
  tagline?: string
}

interface LogoProps {
  /** Datos de la marca */
  brand: LogoBrand
  /** Tono según el fondo */
  tone?: 'light' | 'dark'
  className?: string
}

export function Logo({ brand, tone = 'light', className }: LogoProps) {
  return (
    <span data-slot="logo" className={cn('flex items-center gap-2', className)}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
        <Glasses aria-hidden className="size-5" />
      </span>
      <span className={cn('flex flex-col leading-tight', tone === 'dark' ? 'text-ink-foreground' : 'text-ink')}>
        <span className="text-sm font-extrabold whitespace-nowrap uppercase tracking-tight sm:text-base">{brand.name}</span>
        {brand.tagline && <span className="text-[0.6rem] font-semibold whitespace-nowrap uppercase tracking-wider opacity-70">{brand.tagline}</span>}
      </span>
    </span>
  )
}
