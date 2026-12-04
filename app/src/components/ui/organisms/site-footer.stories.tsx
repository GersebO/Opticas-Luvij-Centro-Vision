import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { whatsapp } from '../fixtures/luvij'
import { SiteFooter } from './site-footer'
import source from './site-footer.tsx?raw'

const hours = 'Lunes a sábado: 10:00 a 19:00'

/** Organisms/SiteFooter */
const meta = {
  title: 'Organisms/SiteFooter',
  component: SiteFooter,
  parameters: { componentSource: source, layout: 'fullscreen' },
  args: {
    description: 'Salud visual accesible en Santiago. Cristales monofocales, bifocales, multifocales digitales y fotocromáticos G2.',
    socials: [],
    branches: [
      { title: 'Sucursal 1: San Diego', address: 'San Diego 2080, Local 105A', schedule: hours },
      { title: 'Sucursal 2: Franklin', address: 'Avenida Franklin 991', schedule: hours },
    ],
    links: [
      { label: 'Catálogo de armazones', href: '#catalogo' },
      { label: 'Cotizador online', href: 'https://wa.me/56993255004', external: true },
    ],
    phone: '+56 9 9325 5004',
    phoneHref: 'https://wa.me/56993255004',
    email: 'opticasluvij@gmail.com',
    responseNote: 'Respuesta por WhatsApp en menos de 15 min',
    whatsapp,
    copyright: '© 2026 Ópticas Luvij Centro Visión',
    privacyHref: '/privacidad',
  },
} satisfies Meta<typeof SiteFooter>

export default meta
type Story = StoryObj<typeof meta>

/** Sucursales, enlaces y contacto. */
export const Playground: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const closing = within(canvasElement.querySelector('[data-slot="footer-closing"]') as HTMLElement)
    await expect(closing.getByText(args.copyright)).toBeVisible()
    await expect(closing.getByRole('link', { name: 'Aviso de privacidad' })).toHaveAttribute('href', '/privacidad')
    await expect(canvas.getByText('Sucursal 2: Franklin')).toBeVisible()
    await expect(canvas.getAllByText(hours)).toHaveLength(2)
    await expect(canvas.getByRole('link', { name: 'Catálogo de armazones' })).toHaveAttribute('href', '#catalogo')
    await expect(canvas.getByRole('link', { name: 'Cotizador online' })).toHaveAttribute('target', '_blank')
    await expect(canvas.getByRole('link', { name: args.phone })).toHaveAttribute('href', args.phoneHref)
    await expect(canvas.getByRole('link', { name: 'Hablar con un asesor' })).toBeVisible()
    await expect(canvas.getByRole('link', { name: 'opticasluvij@gmail.com' })).toHaveAttribute('href', 'mailto:opticasluvij@gmail.com')
  },
}
