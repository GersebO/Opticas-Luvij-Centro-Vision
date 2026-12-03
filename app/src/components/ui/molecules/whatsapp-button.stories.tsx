import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { whatsapp } from '../fixtures/luvij'
import { WhatsappButton } from './whatsapp-button'
import source from './whatsapp-button.tsx?raw'

/** Molecules/WhatsappButton */
const meta = {
  title: 'Molecules/WhatsappButton',
  component: WhatsappButton,
  parameters: { componentSource: source },
  args: { ...whatsapp, label: 'Cotizar' },
} satisfies Meta<typeof WhatsappButton>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'Cotizar' })
    await expect(link).toHaveAttribute('target', '_blank')
  },
}
