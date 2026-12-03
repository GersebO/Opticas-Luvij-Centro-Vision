import type { Meta, StoryObj } from '@storybook/nextjs-vite'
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
