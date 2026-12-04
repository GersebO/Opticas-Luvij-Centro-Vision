'use client'

import { useEffect, useRef } from 'react'
import { WhatsappButton } from '@/components/ui/molecules/whatsapp-button'
import { HeroBanner } from '@/components/ui/organisms/hero-banner'
import { ProductDetail } from '@/components/ui/organisms/product-detail'
import { ProductGrid } from '@/components/ui/organisms/product-grid'
import { PromoBanner } from '@/components/ui/organisms/promo-banner'
import { SiteFooter } from '@/components/ui/organisms/site-footer'
import { SiteHeader } from '@/components/ui/organisms/site-header'
import { StoreSection } from '@/components/ui/organisms/store-section'
import { LandingLayout } from '@/components/ui/templates/landing-layout'
import { brand } from '@/config/brand'
import { footerBrand } from '@/config/footerBrand'
import { branchHours, contactEmail, extraBranches, mainBranchName } from '@/data/extraBranches'
import { useCatalog } from '@/store/hooks/useCatalog.hook'
import type { EventOrigin } from '@/store/interfaces/event.interface'
import type { IProduct } from '@/store/interfaces/product.interface'
import { assetUrl } from '@/utils/assets'
import { formatPrice } from '@/utils/format'
import { whatsappUrl, type WhatsappMessage } from '@/utils/whatsapp'
import { useProductRoute } from './useProductRoute'

export const Landing: React.FC = () => {
  const { productList, promotion, storeInfo, isReady, isStale, catalogLoad, catalogTrack } = useCatalog()
  const { slug, open, close } = useProductRoute()
  const openedHere = useRef(false)

  useEffect(() => {
    catalogLoad()
  }, [catalogLoad])

  const selected = productList.find((p) => p.slug === slug) ?? null
  const selectedSlug = selected?.slug

  // Medición de aperturas de detalle (RF-F12)
  useEffect(() => {
    if (!selectedSlug) return
    catalogTrack({ type: 'detail_open', origin: openedHere.current ? 'catalog' : 'link', slug: selectedSlug })
    openedHere.current = false
  }, [selectedSlug, catalogTrack])

  const whatsapp = (message: WhatsappMessage, productSlug: string | null = null) => ({
    href: whatsappUrl(storeInfo.whatsapp, message),
    onClick: () => catalogTrack({ type: 'whatsapp_click', origin: message.origin as EventOrigin, slug: productSlug }),
  })

  const price = (value: number) => (isReady ? formatPrice(value) : undefined)
  // Mientras no se confirme el precio vigente, el mensaje de WhatsApp tampoco lo lleva
  const quoted = (value: number) => (isReady ? value : undefined)

  const toView = (product: IProduct) => ({
    slug: product.slug,
    name: product.name,
    price: price(product.price),
    tag: product.tag,
    description: product.description,
    features: product.features,
    images: product.images.map((image) => ({ src: assetUrl(image.url), alt: image.alt })),
    whatsapp: whatsapp({ origin: 'product', name: product.name, price: quoted(product.price) }, product.slug),
  })

  const handleOpen = (next: string) => {
    openedHere.current = true
    open(next)
  }

  const mapQuery = (address: string, city: string) => encodeURIComponent(`${address}, ${city}`)
  const maps = (address: string, city: string) => ({
    mapUrl: `https://www.google.com/maps?q=${mapQuery(address, city)}&output=embed`,
    mapLink: `https://www.google.com/maps/search/?api=1&query=${mapQuery(address, city)}`,
  })
  const mainHours = storeInfo.schedule ?? branchHours
  const footerWhatsapp = whatsapp({ origin: 'footer' })
  const consult = (label: string, topic?: string) => ({ label, external: true, ...whatsapp({ origin: 'footer', topic }) })
  const footerBranches = [
    { title: `Sucursal 1: ${mainBranchName}`, address: [storeInfo.address, storeInfo.unit].filter(Boolean).join(', '), schedule: mainHours },
    ...extraBranches.map((branch, index) => ({ title: `Sucursal ${index + 2}: ${branch.name}`, address: branch.address, schedule: branchHours })),
  ]
  const footerLinks = [
    { label: 'Catálogo de armazones', href: '#catalogo' },
    ...(productList.some((p) => p.slug === 'filtro-azul') ? [{ label: 'Lentes con filtro azul', href: '#producto/filtro-azul' }] : []),
    consult('Fotocromáticos (G2)', 'cristales fotocromáticos G2'),
    consult('Multifocales digitales', 'multifocales digitales'),
    consult('Cotizador online'),
    { label: 'Sucursales', href: '#sucursal' },
  ]

  return (
    <LandingLayout
      brand={brand}
      homeHref="/"
      footerLogo={footerBrand}
      header={
        <SiteHeader
          links={[{ href: '#catalogo', label: 'Catálogo' }, { href: '#sucursal', label: 'Sucursal' }]}
          whatsapp={whatsapp({ origin: 'header' })}
        />
      }
      floating={<WhatsappButton {...whatsapp({ origin: 'floating' })} label="Cotizar por WhatsApp" floating className="md:hidden" />}
      footer={(logo) => (
        <SiteFooter
          logo={logo}
          description="Salud visual accesible en Santiago. Marcos de tendencia y cristales monofocales, bifocales, multifocales digitales y fotocromáticos G2."
          socials={[
            ...(storeInfo.instagramUrl ? [{ label: 'Instagram', href: storeInfo.instagramUrl }] : []),
            ...(storeInfo.facebookUrl ? [{ label: 'Facebook', href: storeInfo.facebookUrl }] : []),
          ]}
          branches={footerBranches}
          links={footerLinks}
          phone={storeInfo.phone}
          phoneHref={footerWhatsapp.href}
          onPhoneClick={footerWhatsapp.onClick}
          email={contactEmail}
          responseNote="Respuesta por WhatsApp en menos de 15 min"
          whatsapp={footerWhatsapp}
          copyright={`© ${new Date().getFullYear()} Ópticas Luvij Centro Visión. Todos los derechos reservados. Santiago, Chile.`}
          privacyHref="/privacidad"
        />
      )}
    >
      <HeroBanner highlight="Envío a domicilio sin costo" whatsapp={whatsapp({ origin: 'hero' })} />
      {promotion && (
        <PromoBanner
          title={promotion.title}
          subtitle={promotion.subtitle}
          conditions={promotion.conditions}
          price={price(promotion.price)}
          whatsapp={whatsapp({ origin: 'promo', title: `${promotion.title} ${promotion.subtitle}`.trim(), price: quoted(promotion.price) })}
        />
      )}
      <ProductGrid
        products={productList.map((p) => ({ ...toView(p), image: toView(p).images[0] }))}
        notice={isStale ? 'Mostrando una copia del catálogo: confirma el precio por WhatsApp.' : undefined}
        onOpen={handleOpen}
      />
      <StoreSection
        address={storeInfo.address}
        unit={storeInfo.unit}
        mall={storeInfo.mall}
        city={storeInfo.city}
        schedule={mainHours}
        {...maps(storeInfo.address, storeInfo.city)}
        whatsapp={whatsapp({ origin: 'store', address: storeInfo.address })}
        extraBranches={extraBranches.map((branch) => ({
          address: branch.address,
          city: branch.city,
          schedule: branchHours,
          ...maps(branch.address, branch.city),
          whatsapp: whatsapp({ origin: 'store', address: branch.address }),
        }))}
      />
      <ProductDetail product={selected ? toView(selected) : null} onClose={close} />
    </LandingLayout>
  )
}
