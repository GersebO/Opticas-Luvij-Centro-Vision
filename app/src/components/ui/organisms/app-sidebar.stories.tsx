import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Glasses } from 'lucide-react'
import { AppSidebar } from './app-sidebar'
import source from './app-sidebar.tsx?raw'

/** Organisms/AppSidebar */
const meta = {
  title: 'Organisms/AppSidebar',
  component: AppSidebar,
  parameters: { componentSource: source },
  args: { activeId: 'products', items: [{ id: 'products', href: '/products', label: 'Productos', icon: Glasses }] },
} satisfies Meta<typeof AppSidebar>

export default meta
type Story = StoryObj<typeof meta>

/** Comportamiento principal. */
export const Playground: Story = {}
