import { Clock, Mail, Phone } from 'lucide-react'
import Link from 'next/link'
import { WhatsappButton, type WhatsappAction } from '@/components/ui/molecules/whatsapp-button'

interface SiteFooterProps {
  /** Logo; lo entrega el template */
  logo?: React.ReactNode
  /** Logo que cierra la página; lo entrega el template */
  closingLogo?: React.ReactNode
  /** Texto breve bajo el logo */
  description: string
  /** Redes sociales confirmadas; vacío = no se muestran */
  socials: { label: string; href: string }[]
  /** Sucursales */
  branches: { title: string; address: string; schedule: string | null }[]
  /** Enlaces rápidos; `external` abre en otra pestaña */
  links: { label: string; href: string; external?: boolean; onClick?: () => void }[]
  /** Teléfono visible */
  phone: string
  /** Enlace de WhatsApp */
  phoneHref: string
  /** Se llama al hacer clic en el teléfono */
  onPhoneClick?: () => void
  /** Correo; sin valor no se muestra */
  email?: string
  /** Aviso sobre el tiempo de respuesta */
  responseNote: string
  /** Botón para hablar con un asesor */
  whatsapp: WhatsappAction
  /** Texto de derechos */
  copyright: string
  /** Ruta del aviso de privacidad */
  privacyHref: string
}

const TITLE = 'text-sm font-bold tracking-wider uppercase'
const LINK = 'w-fit py-1 hover:text-brand hover:underline'

export function SiteFooter({ logo, closingLogo, description, socials, branches, links, phone, phoneHref, onPhoneClick, email, responseNote, whatsapp, copyright, privacyHref }: SiteFooterProps) {
  return (
    <footer className="border-t-8 border-brand bg-card text-sm">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 @2xl/landing:grid-cols-2 @5xl/landing:grid-cols-[1.3fr_1.2fr_1fr_1.2fr]">
        <div className="flex flex-col items-start gap-4">
          {logo}
          <p className="leading-relaxed text-muted-foreground">{description}</p>
          {socials.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {socials.map((social) => (
                <li key={social.href}><a href={social.href} target="_blank" rel="noopener noreferrer" className="block rounded-lg border px-3 py-2 font-semibold hover:border-brand">{social.label}</a></li>
              ))}
            </ul>
          )}
        </div>
        <div className="space-y-4">
          <h2 className={TITLE}>Nuestras sucursales</h2>
          <ul className="space-y-4">
            {branches.map((branch) => (
              <li key={branch.address} className="border-l-2 border-brand pl-3">
                <strong className="block">{branch.title}</strong>
                <span className="block">{branch.address}</span>
                {branch.schedule && <span className="block text-xs whitespace-pre-line text-muted-foreground">{branch.schedule}</span>}
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Enlaces rápidos" className="space-y-3">
          <h2 className={TITLE}>Enlaces rápidos</h2>
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={link.onClick} {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={LINK}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-3">
          <h2 className={TITLE}>Contacto directo</h2>
          <div className="flex items-center gap-3">
            <Phone aria-hidden className="size-4 shrink-0 text-brand" />
            <a href={phoneHref} target="_blank" rel="noopener noreferrer" onClick={onPhoneClick} className="py-1 font-semibold underline">{phone}</a>
          </div>
          {email && (
            <div className="flex items-center gap-3">
              <Mail aria-hidden className="size-4 shrink-0 text-brand" />
              <a href={`mailto:${email}`} className="py-1 break-all underline">{email}</a>
            </div>
          )}
          <p className="flex items-center gap-3"><Clock aria-hidden className="size-4 shrink-0 text-muted-foreground" />{responseNote}</p>
          <WhatsappButton {...whatsapp} label="Hablar con un asesor" className="mt-2 w-full" />
        </div>
      </div>
      {/* El margen inferior deja libre el botón flotante de WhatsApp */}
      <div data-slot="footer-closing" className="flex flex-col items-center gap-3 border-t bg-surface px-4 pt-8 pb-24 text-center @3xl/landing:pb-8">
        {closingLogo}
        <p>{copyright}</p>
        <Link href={privacyHref} className="py-1 font-semibold underline">Aviso de privacidad</Link>
      </div>
    </footer>
  )
}
