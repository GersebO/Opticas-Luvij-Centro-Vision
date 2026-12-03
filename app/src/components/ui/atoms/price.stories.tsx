import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Price } from './price'
import source from './price.tsx?raw'

/** Atoms/Price */
const meta = {
  title: 'Atoms/Price',
  component: Price,
  parameters: { componentSource: source },
  args: { value: '$29.990' },
} satisfies Meta<typeof Price>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {}

/** Mientras no se conoce el precio vigente. */
export const Loading: Story = { args: { value: undefined } }
