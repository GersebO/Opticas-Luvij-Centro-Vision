'use client'

import { usePathname } from 'next/navigation'
import { Glasses, LayoutDashboard, MapPin, Tag } from 'lucide-react'
import { useAuth } from '@/store/hooks/useAuth.hook'
import type { UserRole } from '@/store/interfaces/response.interface'
import { AppSidebar, type NavEntry } from '@/components/ui/organisms/app-sidebar'

interface NavItem extends NavEntry {
  roles?: UserRole[]
}

// Los roles deben coincidir con los authorize(...) de cada router en la API
const navItems: NavItem[] = [
  { id: 'dashboard', href: '/dashboard', label: 'Resumen', icon: LayoutDashboard },
  { id: 'products', href: '/products', label: 'Productos', icon: Glasses, roles: ['admin', 'editor'] },
  { id: 'promotions', href: '/promotions', label: 'Promoción', icon: Tag, roles: ['admin', 'editor'] },
  { id: 'store', href: '/store', label: 'Sucursal', icon: MapPin, roles: ['admin'] },
]

export const Sidebar: React.FC = () => {
  const pathname = usePathname()
  const { user } = useAuth()
  const visibleItems = navItems.filter((item) => !item.roles || (user !== null && item.roles.includes(user.role)))
  const activeId = visibleItems.find((item) => pathname.startsWith(item.href))?.id ?? ''
  return <AppSidebar items={visibleItems} activeId={activeId} />
}
