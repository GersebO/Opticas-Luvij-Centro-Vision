import { cn } from '@/lib/utils'

interface PriceProps {
  /** Precio ya formateado; sin él se muestra un espacio de carga */
  value?: string
  className?: string
}

export function Price({ value, className }: PriceProps) {
  if (!value) {
    return <span role="status" aria-label="Cargando precio" className={cn('inline-block h-[1em] w-24 animate-pulse rounded bg-ink/10', className)} />
  }
  return <span data-slot="price" className={cn('font-extrabold tabular-nums', className)}>{value}</span>
}
