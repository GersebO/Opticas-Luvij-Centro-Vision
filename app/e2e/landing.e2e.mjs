// Recorrido real en navegador (CA-1 a CA-5). MODIFICA DATOS (precio, foto): usar solo con una base de prueba.
// Requiere API y front corriendo y un administrador creado:
//   E2E_EMAIL=… E2E_PASSWORD=… yarn test:e2e [urlFront] [urlApi]
import { createRequire } from 'node:module'
import { chromium } from 'playwright'
const { E2E_EMAIL, E2E_PASSWORD } = process.env
if (!E2E_EMAIL || !E2E_PASSWORD) throw new Error('Defina E2E_EMAIL y E2E_PASSWORD')
let failures = 0
const B = process.argv[2] ?? 'http://localhost:4511'
const API = process.argv[3] ?? 'http://localhost:4510'
for (const u of [B, API + '/health']) for (let i = 0; i < 60; i++) { try { await fetch(u); break } catch { await new Promise(r => setTimeout(r, 300)) } }
const ok = (n, c, x = '') => { if (!c) failures++; console.log(c ? 'OK  ' : 'FALLA', n, c ? '' : x) }
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true })
const page = await ctx.newPage()
const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/google|ERR_/.test(m.text())) errors.push(m.text()) })
await page.goto(B); await page.getByRole('heading', { name: 'Nuestro catálogo' }).waitFor(); await page.waitForTimeout(1500)
// En emulación móvil window.innerWidth crece con el contenido: se compara contra el ancho del dispositivo
const overflow = async () => (await page.evaluate(() => document.documentElement.scrollWidth)) - page.viewportSize().width
ok('sin scroll horizontal 360', await overflow() <= 0, await overflow())
// CA-1: cada botón apunta al número correcto y lleva su mensaje
const PHONE = 'https://wa.me/56993255004'
const wa = async (name, locator, expected) => {
  const url = new URL(await locator.getAttribute('href'))
  const text = url.searchParams.get('text')
  const good = url.origin + url.pathname === PHONE && (expected instanceof RegExp ? expected.test(text) : text === expected)
  ok(name, good && (await locator.getAttribute('target')) === '_blank', url.href)
}
const GENERIC = 'Hola, vengo desde la página web y quiero cotizar.'
const productText = (name) => new RegExp(`^Hola, quiero cotizar ${name.replace(/[()]/g, '\\$&')} \\(\\$[0-9.]+\\) que vi en la web\\.$`)
await wa('encabezado', page.locator('header').getByRole('link', { name: 'Cotizar' }), GENERIC)
await wa('flotante', page.getByRole('link', { name: 'Cotizar por WhatsApp' }), GENERIC)
await wa('portada', page.getByRole('link', { name: 'Enviar receta por WhatsApp' }), 'Hola, quiero enviarles mi receta para cotizar.')
await wa('promo', page.getByRole('link', { name: 'Lo quiero' }), 'Hola, quiero la promoción Armazón + Cristales + Antirreflejo de $29.990.')
await wa('agendar', page.getByRole('link', { name: 'Agendar hora' }), 'Hola, quiero agendar una hora para evaluación en San Diego 2080.')
await page.getByRole('button', { name: 'Ver en el mapa: Avenida Franklin 991' }).click()
await wa('agendar sucursal 2', page.getByRole('link', { name: 'Agendar hora' }), 'Hola, quiero agendar una hora para evaluación en Avenida Franklin 991.')
await wa('teléfono del pie', page.locator('footer').getByRole('link', { name: '+56 9 9325 5004' }), GENERIC)
const cards = page.locator('[data-slot=product-card]')
ok('6 productos', await cards.count() === 6, await cards.count())
for (const card of await cards.all()) {
  const name = await card.getByRole('heading').textContent()
  await wa('tarjeta ' + name, card.getByRole('link', { name: 'Cotizar' }), productText(name))
}
await page.getByRole('button', { name: 'Ver detalle' }).nth(1).click()
await wa('detalle', page.getByRole('dialog').getByRole('link', { name: 'Cotizar por WhatsApp' }), productText('Deportivos Fútbol'))
await page.keyboard.press('Escape'); await page.getByRole('dialog').waitFor({ state: 'detached' })
const dialog = page.getByRole('dialog')
const openIt = async () => { await page.getByRole('button', { name: 'Ver detalle' }).nth(1).click(); await dialog.waitFor() }
const gone = async n => { await dialog.waitFor({ state: 'detached', timeout: 4000 }).then(() => ok(n, !page.url().includes('#producto'), page.url())).catch(e => ok(n, false, e.message)) }
await openIt(); ok('hash al abrir', page.url().endsWith('#producto/deportivos'), page.url())
await dialog.getByRole('button', { name: 'Cerrar' }).click(); await gone('cierra con botón')
await openIt(); await page.keyboard.press('Escape'); await gone('cierra con Escape')
await openIt(); await page.mouse.click(4, 4); await gone('cierra con clic fuera')
await openIt(); await page.goBack(); await gone('cierra con Atrás')
await page.goto(B + '/#producto/filtro-azul'); await page.reload(); await dialog.waitFor(); ok('enlace directo', (await dialog.textContent()).includes('Filtro Luz Azul'))
await page.keyboard.press('Escape'); await gone('cierra enlace directo')
// Panel
await page.goto(B + '/dashboard'); await page.waitForURL(/login/); ok('panel exige sesión', true)
await page.getByLabel('Email').fill(E2E_EMAIL); await page.getByLabel('Contraseña').fill(E2E_PASSWORD); await page.getByRole('button', { name: 'Ingresar' }).click()
await page.getByText(/Visitas del/).waitFor(); ok('login y resumen', true); ok('panel sin scroll horizontal', await overflow() <= 0, await overflow())
await page.getByRole('link', { name: 'Productos' }).click(); await page.getByRole('button', { name: 'Editar Clásicos' }).click()
await page.getByLabel('Precio en pesos').fill('0'); await page.getByRole('button', { name: 'Guardar' }).click(); ok('error por campo', await page.getByText('El precio debe ser mayor que 0').isVisible({ timeout: 3000 }).catch(() => false) || await page.getByText('El precio debe ser mayor que 0').waitFor().then(() => true))
await page.getByLabel('Precio en pesos').fill('27990'); await page.getByRole('button', { name: 'Guardar' }).click(); await page.getByRole('cell', { name: '$27.990' }).waitFor(); ok('guarda precio', true)
await page.getByRole('button', { name: 'Editar Clásicos' }).click()
const sharp = createRequire(new URL('../../api/package.json', import.meta.url))('sharp')
const buffer = await sharp({ create: { width: 900, height: 600, channels: 3, background: '#1e3a8a' } }).jpeg().toBuffer()
await page.getByLabel('Agregar foto').setInputFiles({ name: 'a.jpg', mimeType: 'image/jpeg', buffer }); await page.getByRole('button', { name: 'Quitar' }).first().waitFor(); ok('sube foto desde panel', true)
for (const [link, h] of [['Promoción', 'Promoción estrella'], ['Sucursal', 'Sucursal']]) { await page.getByRole('link', { name: link }).click(); await page.getByRole('heading', { name: h }).waitFor(); await page.getByRole('button', { name: 'Guardar' }).click(); await page.getByText(/guardad[ao]s?\./).filter({ visible: true }).waitFor(); ok('guarda ' + link, true) }
await page.goto(B); await page.getByText('$27.990').first().waitFor({ timeout: 8000 }); ok('precio nuevo visible en la landing', true)
await page.waitForTimeout(800); ok('foto carga', await page.evaluate(() => [...document.images].some(i => i.src.includes('/uploads/') && i.naturalWidth > 0)) || await page.locator('img').first().scrollIntoViewIfNeeded().then(() => page.waitForTimeout(800)).then(() => page.evaluate(() => [...document.images].some(i => i.naturalWidth > 0))))
// API caída: copia guardada
await page.route(API + '/api/**', r => r.abort()); await page.reload(); await page.getByText('Mostrando una copia del catálogo').waitFor(); ok('copia local si la API falla', await page.getByText('$27.990').first().isVisible())
await page.unroute(API + '/api/**')
// En el panel el contenido se desplaza dentro de <main>: el documento no crece si algo se desborda
const mainOverflow = () => page.locator('main:visible').evaluate((el) => el.scrollWidth - el.clientWidth)
// LUV-002: las pantallas del panel quedan centradas y los formularios usan dos columnas
for (const [width, height] of [[1440, 900], [360, 740]]) {
  await page.setViewportSize({ width, height })
  for (const [link, heading, pairs = []] of [['Resumen', 'Resumen'], ['Productos', 'Productos'], ['Promoción', 'Promoción estrella', [['title', 'subtitle'], ['startsAt', 'endsAt']]], ['Sucursal', 'Sucursal', [['address', 'unit'], ['mall', 'city'], ['phone', 'whatsapp'], ['instagramUrl', 'facebookUrl']]]]) {
    await page.goto(B + '/dashboard'); await page.getByRole('link', { name: link, exact: true }).click()
    await page.getByRole('heading', { name: heading, level: 1 }).waitFor(); await page.waitForTimeout(900)
    const box = await page.locator('[data-slot=centered-layout]:visible').boundingBox()
    const main = await page.locator('main:visible').boundingBox()
    const left = box.x - main.x, right = main.x + main.width - (box.x + box.width)
    ok(`${link} centrado a ${width}`, Math.abs(left - right) <= 16, `${left} / ${right}`)
    ok(`${link} sin scroll horizontal a ${width}`, await overflow() <= 0 && await mainOverflow() <= 0, `${await overflow()} / ${await mainOverflow()}`)
    for (const pair of pairs) {
      const [a, b] = await Promise.all(pair.map((n) => page.locator(`[data-field=${n}]:visible`).boundingBox()))
      ok(`${link} ${pair.join('+')} ${width > 1000 ? 'lado a lado' : 'apilados'} a ${width}`, width > 1000 ? Math.abs(a.y - b.y) < 2 && b.x > a.x : b.y > a.y, JSON.stringify([a, b]))
    }
    if (process.env.E2E_SHOTS) await page.screenshot({ path: `${process.env.E2E_SHOTS}/${link}-${width}.png` })
  }
}
const wide = await browser.newPage({ viewport: { width: 1280, height: 800 } }); await wide.goto(B); await wide.waitForTimeout(1500); ok('sin scroll horizontal en escritorio', await wide.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
ok('sin errores de página', errors.filter(e => !/400|404|401|Failed to load/.test(e)).length === 0, errors.join('\n'))
await browser.close()
process.exit(failures ? 1 : 0)
