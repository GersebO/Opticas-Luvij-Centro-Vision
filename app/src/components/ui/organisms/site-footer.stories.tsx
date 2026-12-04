import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { SiteFooter } from './site-footer'
import source from './site-footer.tsx?raw'

/** Organisms/SiteFooter */
const meta = {
  title: 'Organisms/SiteFooter',
  component: SiteFooter,
  parameters: { componentSource: source },
  args: { name: 'Ópticas Luvij', address: 'San Diego 2080', phone: '+56 9 9325 5004', phoneHref: 'https://wa.me/56993255004', socials: [], privacyHref: '/privacidad' },
} satisfies Meta<typeof SiteFooter>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {}

/** Con las direcciones de dos sucursales. */
export const TwoBranches: Story = {
  args: { extraAddresses: ['Avenida Franklin 991, Santiago, Chile'] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('San Diego 2080')).toBeVisible()
    await expect(canvas.getByText('Avenida Franklin 991, Santiago, Chile')).toBeVisible()
  },
}
