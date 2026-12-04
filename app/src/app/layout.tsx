import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { config } from '@/utils/config'
import './globals.css'

const inter = Inter({ variable: '--font-sans', subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: 'Ópticas Luvij Centro Visión | Lentes y cotización por WhatsApp',
  description: 'Armazones, cristales y promoción estrella en San Diego 2080 y Avenida Franklin 991, Santiago. Envía tu receta y cotiza por WhatsApp.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={inter.variable}>
      <body className="min-h-dvh">{children}</body>
    </html>
  )
}
