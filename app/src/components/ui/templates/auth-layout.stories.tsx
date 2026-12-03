import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { brand } from '../fixtures/luvij'
import { AuthLayout } from './auth-layout'
import source from './auth-layout.tsx?raw'

/** Templates/AuthLayout */
const meta = {
  title: 'Templates/AuthLayout',
  component: AuthLayout,
  parameters: { componentSource: source, layout: 'fullscreen' },
  args: { brand, children: <p>Formulario</p> },
} satisfies Meta<typeof AuthLayout>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {}
