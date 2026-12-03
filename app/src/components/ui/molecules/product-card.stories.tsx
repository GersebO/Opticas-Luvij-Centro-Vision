import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { product } from '../fixtures/luvij'
import { ProductCard } from './product-card'
import source from './product-card.tsx?raw'

/** Molecules/ProductCard */
const meta = {
  title: 'Molecules/ProductCard',
  component: ProductCard,
  parameters: { componentSource: source },
  args: { product, onOpen: fn() },
} satisfies Meta<typeof ProductCard>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Ver detalle' }))
    await expect(args.onOpen).toHaveBeenCalledWith('deportivos')
  },
}
