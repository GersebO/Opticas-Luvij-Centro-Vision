import { Montserrat } from 'next/font/google'
import type { LogoBrand } from '@/components/ui/atoms/logo'
import { LogoMark } from '@/components/ui/atoms/logo-mark'
import { cn } from '@/lib/utils'

// Tipografía exclusiva de este logo; se declara aquí para que también cargue en Storybook
const logoFont = Montserrat({ subsets: ['latin'], weight: ['500', '700'] })

interface LogoFullProps {
  /** Nombre y bajada que van bajo el ojo */
  brand: LogoBrand
  className?: string
}

/** Logo azul completo: ojo con globo y el nombre centrado debajo. */
export function LogoFull({ brand, className }: LogoFullProps) {
  return (
    <span data-slot="logo-full" className={cn('flex flex-col items-center text-center leading-tight', logoFont.className, className)}>
      <LogoMark className="mb-1 h-auto w-48 max-w-full" />
      <span className="text-2xl font-bold tracking-tight text-logo-navy">{brand.name}</span>
      {brand.tagline && <span className="text-base font-medium text-logo-sky">{brand.tagline}</span>}
    </span>
  )
}
