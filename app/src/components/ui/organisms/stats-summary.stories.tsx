import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { StatsSummary } from './stats-summary'
import source from './stats-summary.tsx?raw'

/** Organisms/StatsSummary */
const meta = {
  title: 'Organisms/StatsSummary',
  component: StatsSummary,
  parameters: { componentSource: source },
  args: { totals: { whatsappClicks: 4, detailOpens: 9 }, byProduct: [{ key: 'a', label: 'Clásicos', whatsappClicks: 4, detailOpens: 9 }], byDate: [] },
} satisfies Meta<typeof StatsSummary>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {}
