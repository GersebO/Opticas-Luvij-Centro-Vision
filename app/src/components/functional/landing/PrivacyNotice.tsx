import { LegalArticle } from '@/components/ui/organisms/legal-article'
import { LandingLayout } from '@/components/ui/templates/landing-layout'
import { brand } from '@/config/brand'

export const PrivacyNotice: React.FC = () => (
  <LandingLayout brand={brand} homeHref="/" header={null}>
    <LegalArticle
      title="Aviso de privacidad"
      backHref="/"
      sections={[
        { heading: 'Qué registra este sitio', body: 'Contamos los clics a WhatsApp y las aperturas del detalle de cada producto, con la fecha y la parte de la página usada. No guardamos nombres, teléfonos, correos, direcciones IP ni identificadores de las visitas. La dirección IP se usa solo de forma temporal, en memoria, para frenar abusos; se registra únicamente en intentos fallidos de acceso al panel de administración.' },
        { heading: 'Tu receta', body: 'Este sitio no recibe ni almacena recetas. Si decides enviarla, la adjuntas directamente en el chat de WhatsApp de la óptica. Una receta es un dato de salud: envía solo lo necesario para cotizar.' },
        { heading: 'Servicios de terceros', body: 'El sitio se entrega a través de Cloudflare. WhatsApp, Cloudflare y el mapa de Google tienen sus propias políticas de privacidad, que se aplican al usarlos.' },
        { heading: 'Tu navegador', body: 'Guardamos en tu equipo una copia del catálogo para mostrarlo si hay problemas de conexión.' },
        { heading: 'Consultas', body: 'Para consultar, corregir o eliminar información que nos hayas enviado, escríbenos por WhatsApp al +56 9 9325 5004.' },
      ]}
    />
  </LandingLayout>
)
