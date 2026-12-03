import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent } from 'storybook/test'
import { product } from '../fixtures/luvij'
import { ProductDetail } from './product-detail'
import source from './product-detail.tsx?raw'

/** Organisms/ProductDetail */
const meta = {
  title: 'Organisms/ProductDetail',
  component: ProductDetail,
  parameters: { componentSource: source },
  args: { product, onClose: fn() },
} satisfies Meta<typeof ProductDetail>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {
  play: async ({ args }) => {
    await userEvent.keyboard('{Escape}')
    await expect(args.onClose).toHaveBeenCalled()
  },
}
