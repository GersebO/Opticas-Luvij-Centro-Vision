import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { brand } from '../fixtures/luvij'
import { LandingLayout } from './landing-layout'
import source from './landing-layout.tsx?raw'

/** Templates/LandingLayout */
const meta = {
  title: 'Templates/LandingLayout',
  component: LandingLayout,
  parameters: { componentSource: source, layout: 'fullscreen' },
  args: { brand, homeHref: '/', header: <span>Navegación</span>, children: <p className="p-8">Contenido</p> },
} satisfies Meta<typeof LandingLayout>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {}

/** El template entrega al pie el logo azul de cierre. */
export const WithClosingLogo: Story = {
  args: { closingBrand: { name: 'Opticas LUVIJ', tagline: 'Centro Visión' }, footer: (_logo: React.ReactNode, closing: React.ReactNode) => <footer>{closing}</footer> },
  play: async ({ canvasElement }) => {
    const footer = canvasElement.querySelector('footer') as HTMLElement
    await expect(within(footer).getByText('Opticas LUVIJ')).toBeVisible()
    await expect(footer.querySelector('[data-slot="logo-mark"]')).toBeVisible()
  },
}
