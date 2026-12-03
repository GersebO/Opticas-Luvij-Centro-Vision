import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { ProductImage } from './product-image'
import source from './product-image.tsx?raw'

/** Atoms/ProductImage */
const meta = {
  title: 'Atoms/ProductImage',
  component: ProductImage,
  parameters: { componentSource: source },
  args: { alt: 'Lentes Clásicos' },
} satisfies Meta<typeof ProductImage>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('img', { name: /imagen de referencia/ })).toBeVisible()
  },
}
