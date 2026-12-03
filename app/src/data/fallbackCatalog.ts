// Copia del catálogo incluida en el sitio: se muestra solo si la API no responde y el
// navegador no tiene una copia guardada. Mismo contenido que api/migrations/005_seed.sql.
import type { IProduct } from '@/store/interfaces/product.interface'
import type { IPromotion } from '@/store/interfaces/promotion.interface'
import type { IStore } from '@/store/interfaces/store.interface'

const dates = { createdAt: '2026-12-02T00:00:00-03:00', updatedAt: null }

const product = (
  sortOrder: number, slug: string, name: string, price: number,
  description: string, features: string[], tag: string | null = null,
): IProduct => ({
  id: slug, slug, name, price, currency: 'CLP', tag, description, features,
  images: [], isActive: true, sortOrder, ...dates,
})

export const fallbackProducts: IProduct[] = [
  product(1, 'clasicos', 'Clásicos', 29990, 'Diseño atemporal de marco completo. Ligeros, confortables e ideales para el día a día.', ['Marco completo', 'Ligeros y confortables']),
  product(2, 'deportivos', 'Deportivos Fútbol', 39990, 'Armazones de policarbonato con banda elástica. Soporte contra impactos para la cancha.', ['Policarbonato', 'Banda elástica'], 'Alta resistencia'),
  product(3, 'metalicos', 'Metálicos', 34990, 'Elegancia minimalista. Marcos delgados de aleación resistente con plaquetas nasales.', ['Aleación resistente', 'Plaquetas nasales']),
  product(4, 'pasta', 'De Pasta', 32990, 'Fabricados en acetato de alta densidad. Modelos modernos y gruesos con mucha personalidad.', ['Acetato de alta densidad']),
  product(5, 'sol', 'De Sol (Ópticos)', 45000, 'Protección UV 400. Posibilidad de hacerlos ópticos según tu receta médica.', ['Protección UV 400', 'Ópticos según receta']),
  product(6, 'filtro-azul', 'Filtro Luz Azul', 35000, 'Protege tus ojos frente a computadores y celulares. Ideal para oficina y gamers.', ['Filtro de luz azul']),
]

export const fallbackPromotion: IPromotion = {
  id: 'fallback', title: 'Armazón + Cristales', subtitle: '+ Antirreflejo',
  conditions: 'Aumentos hasta 4/2.', price: 29990, startsAt: null, endsAt: null,
  isActive: true, ...dates,
}

export const fallbackStore: IStore = {
  id: 'fallback', address: 'San Diego 2080', unit: 'Local 105A',
  mall: 'Centro Comercial Franklin-San Diego', city: 'Santiago, Chile',
  phone: '+56 9 9325 5004', whatsapp: '56993255004', schedule: null,
  instagramUrl: null, facebookUrl: null, ...dates,
}
