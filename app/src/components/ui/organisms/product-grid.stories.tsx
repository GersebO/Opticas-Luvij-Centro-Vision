import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { fn } from 'storybook/test'
import { product } from '../fixtures/luvij'
import { ProductGrid } from './product-grid'
import source from './product-grid.tsx?raw'

/** Organisms/ProductGrid */
const meta = {
  title: 'Organisms/ProductGrid',
  component: ProductGrid,
  parameters: { componentSource: source },
  args: { products: [product], onOpen: fn() },
} satisfies Meta<typeof ProductGrid>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {}

/** Sin productos. */
export const Empty: Story = { args: { products: [] } }
