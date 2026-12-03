import { Truck } from 'lucide-react'
import { WhatsappButton, type WhatsappAction } from '@/components/ui/molecules/whatsapp-button'

interface HeroBannerProps {
  /** Aviso destacado sobre el título */
  highlight: string
  /** Botón para enviar la receta */
  whatsapp: WhatsappAction
}

export function HeroBanner({ highlight, whatsapp }: HeroBannerProps) {
  return (
    <section className="flex flex-col items-center gap-6 px-4 py-14 text-center @3xl/landing:py-24">
      <p className="flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-bold uppercase tracking-wider text-ink-foreground">
        <Truck aria-hidden className="size-4" /> {highlight}
      </p>
      <h1 className="text-5xl font-black uppercase leading-none tracking-tight @3xl/landing:text-7xl">
        Cotiza tu <span className="block text-brand">receta hoy</span>
      </h1>
      <p className="max-w-xl text-lg text-muted-foreground">
        Envíanos tu receta médica por WhatsApp y cotiza armazones y cristales. Adjunta la foto de tu receta en el chat.
      </p>
      <WhatsappButton {...whatsapp} label="Enviar receta por WhatsApp" size="hero" />
    </section>
  )
}
