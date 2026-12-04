import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { whatsapp } from '../fixtures/luvij'
import { StoreSection } from './store-section'
import source from './store-section.tsx?raw'

/** Organisms/StoreSection */
const meta = {
  title: 'Organisms/StoreSection',
  component: StoreSection,
  parameters: { componentSource: source },
  args: { whatsapp, address: 'San Diego 2080', unit: 'Local 105A', mall: 'Centro Comercial Franklin-San Diego', city: 'Santiago, Chile', schedule: null, mapUrl: 'about:blank' },
} satisfies Meta<typeof StoreSection>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {}

/** Con dos sucursales: el selector alterna dirección, botón y mapa. */
export const TwoBranches: Story = {
  args: { extraBranches: [{ address: 'Avenida Franklin 991', city: 'Santiago, Chile', mapUrl: 'about:blank', whatsapp: { ...whatsapp, href: 'https://wa.me/56993255004?text=Franklin' } }] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const first = canvas.getByRole('button', { name: 'San Diego 2080' })
    const second = canvas.getByRole('button', { name: 'Avenida Franklin 991' })
    await expect(first).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByTitle('Mapa: San Diego 2080')).toBeVisible()
    await userEvent.click(second)
    await expect(second).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByTitle('Mapa: Avenida Franklin 991')).toBeVisible()
    await expect(canvas.queryByTitle('Mapa: San Diego 2080')).toBeNull()
    await expect(canvas.getByRole('link', { name: 'Agendar hora' })).toHaveAttribute('href', 'https://wa.me/56993255004?text=Franklin')
  },
}
