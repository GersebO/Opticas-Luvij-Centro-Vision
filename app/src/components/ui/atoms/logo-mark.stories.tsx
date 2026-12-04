import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'
import { LogoMark } from './logo-mark'
import source from './logo-mark.tsx?raw'

/** Atoms/LogoMark */
const meta = {
  title: 'Atoms/LogoMark',
  component: LogoMark,
  parameters: { componentSource: source },
  args: { className: 'h-auto w-96 max-w-full' },
} satisfies Meta<typeof LogoMark>

export default meta
type Story = StoryObj<typeof meta>

/** Dibujo del logo; queda oculto a los lectores de pantalla. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-slot="logo-mark"]')).toHaveAttribute('aria-hidden', 'true')
  },
}
