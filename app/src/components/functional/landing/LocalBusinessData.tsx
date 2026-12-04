import { extraBranches } from '@/data/extraBranches'
import { fallbackStore } from '@/data/fallbackCatalog'
import { config } from '@/utils/config'

/** Datos del local para buscadores (schema.org). */
export const LocalBusinessData: React.FC = () => {
  const postal = (streetAddress: string) => ({ '@type': 'PostalAddress', streetAddress, addressLocality: 'Santiago', addressCountry: 'CL' })
  const streets = [`${fallbackStore.address}, ${fallbackStore.unit}`, ...extraBranches.map((branch) => branch.address)]
  const data = streets.map((street) => ({
    '@context': 'https://schema.org',
    '@type': 'Optician',
    name: 'Ópticas Luvij Centro Visión',
    url: config.siteUrl,
    telephone: `+${fallbackStore.whatsapp}`,
    address: postal(street),
  }))
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
