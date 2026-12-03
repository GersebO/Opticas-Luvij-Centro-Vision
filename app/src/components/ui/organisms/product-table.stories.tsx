import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { ProductTable } from './product-table'
import source from './product-table.tsx?raw'

/** Organisms/ProductTable */
const meta = {
  title: 'Organisms/ProductTable',
  component: ProductTable,
  parameters: { componentSource: source },
  args: { rows: [{ id: '1', name: 'Clásicos', slug: 'clasicos', price: '$29.990', sortOrder: 1, isActive: true, imageCount: 0 }], onEdit: fn() },
} satisfies Meta<typeof ProductTable>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Editar Clásicos' }))
    await expect(args.onEdit).toHaveBeenCalledWith('1')
  },
}
