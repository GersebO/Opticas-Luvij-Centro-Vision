import Link from 'next/link'
import { Logo, type LogoBrand } from '@/components/ui/atoms/logo'
import { LogoFull } from '@/components/ui/atoms/logo-full'

interface LandingLayoutProps {
  /** Marca (el logo vive en el template) */
  brand: LogoBrand
  /** Destino del logo */
  homeHref: string
  /** Navegación del encabezado fijo */
  header: React.ReactNode
  /** Marca del logo azul que cierra la página */
  closingBrand?: LogoBrand
  /** Pie de página; recibe los logos porque estos solo viven en el template */
  footer?: (logo: React.ReactNode, closingLogo: React.ReactNode) => React.ReactNode
  /** Elemento flotante */
  floating?: React.ReactNode
  children: React.ReactNode
}

/** Página pública de la landing. Excepción aprobada en LUV-001 (el estándar trae app-shell y auth-layout). */
export function LandingLayout({ brand, homeHref, header, closingBrand, footer, floating, children }: LandingLayoutProps) {
  return (
    <>
    <div className="@container/landing min-h-dvh w-full">
      <header className="sticky top-0 z-30 border-b bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2.5">
          <Link href={homeHref} aria-label="Inicio"><Logo brand={brand} /></Link>
          {header}
        </div>
      </header>
      <main>{children}</main>
      {footer?.(<Logo brand={brand} />, closingBrand && <LogoFull brand={closingBrand} />)}
    </div>
    {/* Fuera del contenedor: en navegadores antiguos @container atraparía un elemento fixed */}
    {floating}
    </>
  )
}
