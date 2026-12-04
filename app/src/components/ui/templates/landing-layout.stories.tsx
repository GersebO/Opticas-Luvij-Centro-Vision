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

/** Con el logo azul al final de la página. */
export const WithFooterLogo: Story = {
  args: { footer: (logo: React.ReactNode) => <footer>{logo}Pie</footer>, footerLogo: { name: 'Ópticas LUVIJ', tagline: 'Centro Visión' } },
  play: async ({ canvasElement }) => {
    const logo = canvasElement.querySelector('[data-slot="logo-full"]') as HTMLElement
    await expect(within(logo).getByText('Ópticas LUVIJ')).toBeVisible()
    await expect(logo.getBoundingClientRect().top).toBeGreaterThan(canvasElement.querySelector('footer')!.getBoundingClientRect().bottom - 1)
    // Espacio reservado para el botón flotante
    await expect(getComputedStyle(logo.parentElement!).paddingBottom).toBe('96px')
  },
}
