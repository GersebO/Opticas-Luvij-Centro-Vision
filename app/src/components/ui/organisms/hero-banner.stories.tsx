import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { whatsapp } from '../fixtures/luvij'
import { HeroBanner } from './hero-banner'
import source from './hero-banner.tsx?raw'

/** Organisms/HeroBanner */
const meta = {
  title: 'Organisms/HeroBanner',
  component: HeroBanner,
  parameters: { componentSource: source },
  args: { whatsapp, highlight: 'Envío a domicilio sin costo' },
} satisfies Meta<typeof HeroBanner>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {}
