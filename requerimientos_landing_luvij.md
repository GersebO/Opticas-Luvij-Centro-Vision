# Landing Ópticas Luvij: plan y requerimientos

Fecha: 2 de diciembre de 2026

## Objetivo y alcance

La landing debe lograr que la persona vea los lentes, abra su detalle y escriba al WhatsApp +56 9 9325 5004. La venta se cierra en el chat, sin carrito ni pago en línea.

| Incluye | No incluye |
| --- | --- |
| Promo destacada, catálogo con fotos y detalle | Carrito y pago en línea |
| Botones a WhatsApp con mensaje ya escrito | Subida de recetas al sitio |
| Datos de la sucursal y agendamiento por chat | Agenda automática con horarios |
| API para administrar productos (fase 3) | Bot de WhatsApp o integración con WhatsApp Business API |

Supuesto: la receta se envía directo por WhatsApp y el sitio no la guarda.

## Plan de trabajo

Primero se publica la landing sin API; la API entra cuando necesiten cambiar productos y precios sin tocar código. Las duraciones son estimaciones para una persona.

| Fase | Tareas | Entregable | Duración estimada |
| --- | --- | --- | --- |
| 0. Contenido | Fotos, precios, condiciones de la promo y del envío, horario | Contenido aprobado | 2–3 días |
| 1. Landing | Cargar contenido y fotos, ajustar diseño, probar en celular | Landing lista | 3–5 días |
| 2. Publicación | Dominio, hosting estático, analítica, ficha de Google | Sitio en línea | 1–2 días |
| 3. API y panel | Base de datos, endpoints, login de administrador, panel | Catálogo autoadministrable | 2–3 semanas |
| 4. Mejora | Revisar clics por producto y ajustar orden y textos | Ajustes mensuales | Continuo |

## Requerimiento funcional: front

El front es una sola página, pensada primero para celular, donde todo camino termina en WhatsApp.

| ID | Función | Comportamiento esperado | Prioridad |
| --- | --- | --- | --- |
| RF-F01 | Encabezado | Fijo, con logo, enlaces a Catálogo y Sucursal y botón Cotizar | Alta |
| RF-F02 | Portada | Mensaje principal y botón para enviar la receta | Alta |
| RF-F03 | Promo estrella | Armazón + cristales + antirreflejo a $29.990, con condiciones visibles | Alta |
| RF-F04 | Catálogo | Tarjetas con foto, nombre, precio, etiqueta y descripción | Alta |
| RF-F05 | Detalle de producto | Ventana con galería, miniaturas, características, precio y botón a WhatsApp | Alta |
| RF-F06 | Cierre del detalle | Con botón, tecla Escape, clic fuera o botón Atrás del navegador | Alta |
| RF-F07 | Enlace directo | Cada producto abre con `#producto/<slug>`, útil para redes sociales | Media |
| RF-F08 | WhatsApp | Abre `wa.me/56993255004` en pestaña nueva con mensaje según el origen | Alta |
| RF-F09 | Botón flotante | WhatsApp siempre visible en celular | Media |
| RF-F10 | Sucursal | Dirección, mapa y botón Agendar hora | Alta |
| RF-F11 | Imagen faltante | Si una foto no carga, se muestra una ilustración de reemplazo | Media |
| RF-F12 | Medición | Registrar clics a WhatsApp y aperturas de detalle, sin datos personales | Media |

### Mensajes de WhatsApp

| Origen | Mensaje |
| --- | --- |
| Encabezado y botón flotante | Hola, vengo desde la página web y quiero cotizar. |
| Portada | Hola, quiero enviarles mi receta para cotizar. |
| Promo | Hola, quiero la promoción Armazón + Cristales + Antirreflejo de $29.990. |
| Producto | Hola, quiero cotizar {nombre} ({precio}) que vi en la web. |
| Sucursal | Hola, quiero agendar una hora para evaluación en San Diego 2080. |

WhatsApp solo recibe texto desde el enlace: la persona adjunta la foto de su receta en el chat.

## Requerimiento funcional: API

La API (fase 3) entrega el catálogo a la landing y permite administrarlo. Es REST con JSON bajo `/api/v1`.

| ID | Método y ruta | Función | Acceso |
| --- | --- | --- | --- |
| RF-A01 | GET /products | Lista productos activos, ordenados | Público |
| RF-A02 | GET /products/{slug} | Detalle de un producto | Público |
| RF-A03 | GET /promotions/active | Promoción vigente según fechas | Público |
| RF-A04 | GET /store | Dirección, teléfono, horario y redes | Público |
| RF-A05 | POST /events | Registra clic o apertura de detalle | Público, con límite de frecuencia |
| RF-A06 | POST /auth/login | Inicio de sesión del administrador | Público, con límite de intentos |
| RF-A07 | POST /admin/products | Crea un producto | Administrador |
| RF-A08 | PUT /admin/products/{id} | Edita, activa o desactiva | Administrador |
| RF-A09 | DELETE /admin/products/{id} | Baja lógica | Administrador |
| RF-A10 | POST /admin/products/{id}/images | Sube fotos JPG, PNG o WebP, máximo 5 MB | Administrador |
| RF-A11 | PUT /admin/promotions/{id} | Edita precio, condiciones y vigencia | Administrador |
| RF-A12 | PUT /admin/store | Edita datos de la sucursal | Administrador |
| RF-A13 | GET /admin/events/summary | Clics por producto y por fecha | Administrador |

### Respuesta de GET /products/{slug}

```json
{
  "id": 2,
  "slug": "deportivos",
  "nombre": "Deportivos Fútbol",
  "precio": 39990,
  "moneda": "CLP",
  "etiqueta": "Alta resistencia",
  "descripcion": "Armazones de policarbonato con banda elástica.",
  "caracteristicas": ["Policarbonato", "Banda elástica"],
  "imagenes": [{ "url": "/img/deportivos-1.webp", "alt": "Vista frontal" }],
  "activo": true,
  "orden": 2
}
```

### Reglas

- `slug` único; `nombre` obligatorio; `precio` entero en pesos, mayor que 0.
- Errores: 400 datos inválidos, 401 sin sesión, 404 no existe, 409 slug repetido, 429 demasiadas solicitudes.
- Formato de error: `{ "error": { "code": "...", "message": "..." } }`.
- POST /events recibe `tipo`, `origen` y `slug`, nunca datos personales.
- Si la API falla, el front muestra la última copia local del catálogo.

Tablas: `products`, `product_images`, `promotions`, `store`, `admin_users`, `events`.

## Requisitos no funcionales

- Carga principal bajo 2,5 segundos en 4G; fotos WebP de menos de 200 KB.
- Uso correcto desde 360 px de ancho, con teclado y buen contraste.
- HTTPS, contraseñas con hash y validación en el servidor.
- Título, descripción y datos del local para buscadores.

## Criterios de aceptación

- [ ] Cada botón abre WhatsApp con el número y mensaje correctos.
- [ ] El detalle muestra las fotos y datos del producto elegido, y se cierra de las cuatro formas.
- [ ] La página funciona en Android y iPhone sin desplazamiento horizontal.
- [ ] Un cambio de precio en el panel se ve en la landing (fase 3).

## Pendientes por confirmar con la óptica

- [ ] Fotos reales de cada modelo y de la fachada (idealmente 3 por modelo).
- [ ] Qué significa "aumentos hasta 4/2" (¿esfera ±4,00 y cilindro ±2,00?) y vigencia de la promo.
- [ ] Si los precios del catálogo incluyen cristales.
- [ ] Comunas y condiciones del envío sin costo.
- [ ] Horario de atención y quién hace la evaluación visual (optómetra no es lo mismo que oftalmólogo).
- [ ] Enlaces de Instagram y Facebook.

## Datos personales

Una receta es un dato de salud. La Ley 21.719 se [postergó al 15 de octubre de 2027](https://www.leydedatos.com/ley-21-855/) por la Ley 21.855. Conviene publicar desde ya un aviso de privacidad y revisarlo con un abogado.
