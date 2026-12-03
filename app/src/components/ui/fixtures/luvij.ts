// Datos de ejemplo para las historias (no se usan en la app)
import { fn } from 'storybook/test'

export const brand = { name: 'Ópticas Luvij', tagline: 'Centro Visión' }
export const whatsapp = { href: 'https://wa.me/56993255004?text=Hola', onClick: fn() }
export const product = {
  slug: 'deportivos', name: 'Deportivos Fútbol', price: '$39.990', tag: 'Alta resistencia',
  description: 'Armazones de policarbonato con banda elástica.', features: ['Policarbonato', 'Banda elástica'],
  images: [], whatsapp,
}
