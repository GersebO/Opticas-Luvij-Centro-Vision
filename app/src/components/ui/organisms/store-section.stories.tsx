import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { whatsapp } from '../fixtures/luvij'
import { StoreSection } from './store-section'
import source from './store-section.tsx?raw'

const hours = 'Lunes a sábado: 10:00 a 19:00'

/** Organisms/StoreSection */
const meta = {
  title: 'Organisms/StoreSection',
  component: StoreSection,
  parameters: { componentSource: source },
  args: { whatsapp, address: 'San Diego 2080', unit: 'Local 105A', mall: 'Centro Comercial Franklin-San Diego', city: 'Santiago, Chile', schedule: null, mapUrl: 'about:blank', mapLink: 'https://www.google.com/maps' },
} satisfies Meta<typeof StoreSection>

export default meta
type Story = StoryObj<typeof meta>

/** Una sola sucursal: sin opciones de mapa. */
export const Playground: Story = {}

/** Con dos sucursales: "Ver en el mapa" cambia el mapa y el mensaje de Agendar hora. */
export const TwoBranches: Story = {
  args: {
    schedule: hours,
    extraBranches: [{ address: 'Avenida Franklin 991', city: 'Santiago, Chile', schedule: hours, mapUrl: 'about:blank', mapLink: 'https://www.google.com/maps?q=franklin', whatsapp: { ...whatsapp, href: 'https://wa.me/56993255004?text=Franklin' } }],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getAllByText(hours)).toHaveLength(2)
    await expect(canvas.getByTitle('Mapa: San Diego 2080')).toBeVisible()
    const second = canvas.getByRole('button', { name: 'Ver en el mapa: Avenida Franklin 991' })
    await userEvent.click(second)
    await expect(second).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByTitle('Mapa: Avenida Franklin 991')).toBeVisible()
    await expect(canvas.getByRole('link', { name: 'Agendar hora' })).toHaveAttribute('href', 'https://wa.me/56993255004?text=Franklin')
    await expect(canvas.getByRole('link', { name: 'Abrir en Google Maps' })).toHaveAttribute('href', 'https://www.google.com/maps?q=franklin')
  },
}
