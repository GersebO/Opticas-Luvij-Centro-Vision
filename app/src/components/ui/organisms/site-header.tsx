import { WhatsappButton, type WhatsappAction } from '@/components/ui/molecules/whatsapp-button'

interface SiteHeaderProps {
  /** Enlaces a secciones de la página */
  links: { href: string; label: string }[]
  /** Botón Cotizar */
  whatsapp: WhatsappAction
}

export function SiteHeader({ links, whatsapp }: SiteHeaderProps) {
  return (
    <>
      {/* En pantallas angostas los enlaces bajan a una segunda fila (order-last + w-full) */}
      <nav aria-label="Principal" className="order-last flex w-full justify-center gap-6 @lg/landing:order-none @lg/landing:ml-auto @lg/landing:w-auto">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="rounded px-1.5 py-1 text-sm font-semibold uppercase hover:text-brand">
            {link.label}
          </a>
        ))}
      </nav>
      <WhatsappButton {...whatsapp} label="Cotizar" variant="ink" size="sm" />
    </>
  )
}
