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

/** El precio va siempre bajo el nombre, alineado a la izquierda, aunque ambos quepan en una línea. */
export const PriceBelowName: Story = {
  args: { product: { ...product, name: 'Sol' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const name = canvas.getByRole('heading', { name: 'Sol' }).getBoundingClientRect()
    const price = canvas.getByText(product.price).getBoundingClientRect()
    await expect(price.top).toBeGreaterThanOrEqual(name.bottom)
    await expect(Math.abs(price.left - name.left)).toBeLessThan(1)
  },
}
