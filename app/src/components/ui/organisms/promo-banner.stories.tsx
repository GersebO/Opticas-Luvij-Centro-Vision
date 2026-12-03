import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { whatsapp } from '../fixtures/luvij'
import { PromoBanner } from './promo-banner'
import source from './promo-banner.tsx?raw'

/** Organisms/PromoBanner */
const meta = {
  title: 'Organisms/PromoBanner',
  component: PromoBanner,
  parameters: { componentSource: source },
  args: { whatsapp, title: 'Armazón + Cristales', subtitle: '+ Antirreflejo', conditions: 'Aumentos hasta 4/2.', price: '$29.990' },
} satisfies Meta<typeof PromoBanner>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {}
