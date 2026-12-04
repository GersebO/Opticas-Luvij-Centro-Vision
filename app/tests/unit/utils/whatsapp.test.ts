import { describe, it, expect } from 'vitest'
import { whatsappText, whatsappUrl } from '@/utils/whatsapp'
import { slugFromHash } from '@/utils/productHash'
import { formatPrice } from '@/utils/format'
import { formToProduct, productToForm, slugify } from '@/utils/forms'

describe('mensajes de WhatsApp (RF-F08)', () => {
  it.each([
    [{ origin: 'header' as const }, 'Hola, vengo desde la página web y quiero cotizar.'],
    [{ origin: 'floating' as const }, 'Hola, vengo desde la página web y quiero cotizar.'],
    [{ origin: 'hero' as const }, 'Hola, quiero enviarles mi receta para cotizar.'],
    [{ origin: 'promo' as const, title: 'Armazón + Cristales + Antirreflejo', price: 29990 }, 'Hola, quiero la promoción Armazón + Cristales + Antirreflejo de $29.990.'],
    [{ origin: 'product' as const, name: 'Metálicos', price: 34990 }, 'Hola, quiero cotizar Metálicos ($34.990) que vi en la web.'],
    [{ origin: 'store' as const, address: 'San Diego 2080' }, 'Hola, quiero agendar una hora para evaluación en San Diego 2080.'],
    [{ origin: 'store' as const, address: 'Avenida Franklin 991' }, 'Hola, quiero agendar una hora para evaluación en Avenida Franklin 991.'],
    [{ origin: 'footer' as const }, 'Hola, vengo desde la página web y quiero cotizar.'],
    [{ origin: 'footer' as const, topic: 'multifocales digitales' }, 'Hola, quiero consultar por multifocales digitales.'],
  ])('%o', (message, text) => {
    expect(whatsappText(message)).toBe(text)
  })

  it('arma el enlace wa.me codificando el texto', () => {
    const url = new URL(whatsappUrl('56993255004', { origin: 'promo', title: 'A + B', price: 1000 }))
    expect(url.origin + url.pathname).toBe('https://wa.me/56993255004')
    expect(url.searchParams.get('text')).toBe('Hola, quiero la promoción A + B de $1.000.')
  })
})

describe('utilidades', () => {
  it('lee el slug del enlace directo (RF-F07)', () => {
    expect(slugFromHash('#producto/filtro-azul')).toBe('filtro-azul')
    expect(slugFromHash('#catalogo')).toBeNull()
    expect(slugFromHash('#producto/<script>')).toBeNull()
  })

  it('formatea precios y genera slugs', () => {
    expect(formatPrice(45000)).toBe('$45.000')
    expect(slugify('Clásicos XL ')).toBe('clasicos-xl')
    expect(formToProduct({ ...productToForm(null), name: 'De Sol', price: '45.000', features: 'a\n\n b ' }))
      .toMatchObject({ slug: 'de-sol', price: 45000, features: ['a', 'b'], tag: null })
  })
})
