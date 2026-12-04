import Link from 'next/link'

interface SiteFooterProps {
  /** Nombre del local */
  name: string
  /** Dirección completa */
  address: string
  /** Direcciones de otras sucursales */
  extraAddresses?: string[]
  /** Teléfono visible */
  phone: string
  /** Enlace de WhatsApp */
  phoneHref: string
  /** Se llama al hacer clic en el teléfono */
  onPhoneClick?: () => void
  /** Redes sociales confirmadas; vacío = no se muestran */
  socials: { label: string; href: string }[]
  /** Ruta del aviso de privacidad */
  privacyHref: string
}

export function SiteFooter({ name, address, extraAddresses = [], phone, phoneHref, onPhoneClick, socials, privacyHref }: SiteFooterProps) {
  return (
    <footer className="border-t-8 border-brand bg-card px-4 pt-10 pb-8 text-sm">
      <div className="mx-auto flex max-w-5xl flex-col gap-4">
        <p className="text-lg font-extrabold uppercase">{name}</p>
        <p>{address}</p>
        {extraAddresses.map((extra) => <p key={extra}>{extra}</p>)}
        <a href={phoneHref} target="_blank" rel="noopener noreferrer" onClick={onPhoneClick} className="w-fit py-1 font-semibold underline">{phone}</a>
        {socials.length > 0 && (
          <ul className="flex gap-4">
            {socials.map((social) => (
              <li key={social.href}><a href={social.href} target="_blank" rel="noopener noreferrer" className="underline">{social.label}</a></li>
            ))}
          </ul>
        )}
        <Link href={privacyHref} className="w-fit py-1 underline">Aviso de privacidad</Link>
        <p className="text-muted-foreground">© {name}.</p>
      </div>
    </footer>
  )
}
