import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { LogoFull } from './logo-full'
import source from './logo-full.tsx?raw'

/** Atoms/LogoFull */
const meta = {
  title: 'Atoms/LogoFull',
  component: LogoFull,
  parameters: { componentSource: source },
  args: { brand: { name: 'Ópticas LUVIJ', tagline: 'Centro Visión' } },
} satisfies Meta<typeof LogoFull>

export default meta
type Story = StoryObj<typeof meta>

/** El nombre queda debajo del ojo. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const mark = canvasElement.querySelector('[data-slot="logo-mark"]')!.getBoundingClientRect()
    const name = within(canvasElement).getByText('Ópticas LUVIJ').getBoundingClientRect()
    await expect(name.top).toBeGreaterThanOrEqual(mark.bottom)
  },
}
