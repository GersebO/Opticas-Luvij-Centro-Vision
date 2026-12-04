import { formatPrice } from './format'

/** Mensajes de WhatsApp según el origen (requerimiento, "Mensajes de WhatsApp"). */
export type WhatsappMessage =
  | { origin: 'header' | 'floating' }
  | { origin: 'footer'; topic?: string }
  | { origin: 'hero' }
  | { origin: 'promo'; title: string; price?: number }
  | { origin: 'product'; name: string; price?: number }
  | { origin: 'store'; address: string }

export function whatsappText(message: WhatsappMessage): string {
  switch (message.origin) {
    case 'hero':
      return 'Hola, quiero enviarles mi receta para cotizar.'
    case 'promo':
      return `Hola, quiero la promoción ${message.title}${message.price ? ` de ${formatPrice(message.price)}` : ''}.`
    case 'product':
      return `Hola, quiero cotizar ${message.name}${message.price ? ` (${formatPrice(message.price)})` : ''} que vi en la web.`
    case 'store':
      return `Hola, quiero agendar una hora para evaluación en ${message.address}.`
    case 'footer':
      if (message.topic) return `Hola, quiero consultar por ${message.topic}.`
    // sin tema, usa el mensaje general
    default:
      return 'Hola, vengo desde la página web y quiero cotizar.'
  }
}

export function whatsappUrl(phone: string, message: WhatsappMessage): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(whatsappText(message))}`
}
