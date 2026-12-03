import { fallbackStore } from '@/data/fallbackCatalog'
import { config } from '@/utils/config'

/** Datos del local para buscadores (schema.org). */
export const LocalBusinessData: React.FC = () => {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Optician',
    name: 'Ópticas Luvij Centro Visión',
    url: config.siteUrl,
    telephone: `+${fallbackStore.whatsapp}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${fallbackStore.address}, ${fallbackStore.unit}`,
      addressLocality: 'Santiago',
      addressCountry: 'CL',
    },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
