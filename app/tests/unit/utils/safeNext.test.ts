import { describe, it, expect } from 'vitest'
import { safeNext } from '@/utils/safeNext'
import { whatsappText } from '@/utils/whatsapp'

describe('safeNext', () => {
  it.each([null, '', 'https://evil.com', '//evil.com', '/\\evil.com', '/\t/evil.com', '/..//evil.com', 'javascript:alert(1)'])('rechaza %j', (next) => {
    expect(safeNext(next)).toBe('/dashboard')
  })
  it('conserva rutas internas', () => {
    expect(safeNext('/products?x=1')).toBe('/products?x=1')
  })
})

describe('precio aún no confirmado', () => {
  it('el mensaje no cita un precio antiguo', () => {
    expect(whatsappText({ origin: 'product', name: 'Pasta' })).toBe('Hola, quiero cotizar Pasta que vi en la web.')
  })
})
