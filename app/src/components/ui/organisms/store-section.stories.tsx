import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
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

/** Con una segunda sucursal debajo de la principal. */
export const TwoBranches: Story = {
  args: { extraBranches: [{ address: 'Avenida Franklin 991', city: 'Santiago, Chile', mapUrl: 'about:blank', whatsapp: { ...whatsapp, href: 'https://wa.me/56993255004?text=Franklin' } }] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Sucursal 1')).toBeVisible()
    await expect(canvas.getByText('Sucursal 2')).toBeVisible()
    await expect(canvas.getByTitle('Mapa: Avenida Franklin 991')).toBeVisible()
    const buttons = canvas.getAllByRole('link', { name: 'Agendar hora' })
    await expect(buttons).toHaveLength(2)
    await expect(buttons[1]).toHaveAttribute('href', 'https://wa.me/56993255004?text=Franklin')
  },
}
