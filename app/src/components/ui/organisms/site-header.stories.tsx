import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { whatsapp } from '../fixtures/luvij'
import { SiteHeader } from './site-header'
import source from './site-header.tsx?raw'

/** Organisms/SiteHeader */
const meta = {
  title: 'Organisms/SiteHeader',
  component: SiteHeader,
  parameters: { componentSource: source },
  args: { whatsapp, links: [{ href: '#catalogo', label: 'Catálogo' }] },
} satisfies Meta<typeof SiteHeader>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {}
