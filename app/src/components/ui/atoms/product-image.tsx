'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Glasses } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ProductImageProps {
  /** URL de la foto; sin ella se muestra la ilustración de reemplazo */
  src?: string
  /** Texto alternativo */
  alt: string
  /** Carga inmediata (foto visible al abrir) */
  eager?: boolean
  className?: string
}

/** Foto de producto con ilustración de reemplazo si falta o no carga (RF-F11). */
export function ProductImage({ src, alt, eager, className }: ProductImageProps) {
  // Se recuerda qué URL falló: al cambiar de foto se vuelve a intentar
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  return (
    <span data-slot="product-image" className={cn('relative block aspect-[3/2] w-full overflow-hidden bg-surface', className)}>
      {src && src !== failedSrc ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          loading={eager ? 'eager' : 'lazy'}
          className="object-contain"
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <span role="img" aria-label={`${alt} (imagen de referencia)`} className="flex size-full flex-col items-center justify-center gap-2 text-ink/40">
          <Glasses aria-hidden className="size-20" strokeWidth={1.25} />
          <span className="text-xs font-semibold uppercase tracking-widest">Foto próximamente</span>
        </span>
      )}
    </span>
  )
}
