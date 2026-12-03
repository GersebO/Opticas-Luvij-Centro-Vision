# LUV-001 — Landing Ópticas Luvij, API, panel y publicación

Estado: APROBADO · 2026-12-02 · versión 1
Versión: 1
Fecha: 2026-12-02
Documentos de entrada: `requerimientos_landing_luvij.md`, `landing_page_premium_pticas_luvij _2.html`, prompt del usuario

## Objetivo
Que la persona vea los lentes, abra su detalle y escriba al WhatsApp de la óptica; que la óptica administre catálogo, promoción y sucursal sin tocar código. Entrega completa y publicada con PM2 y nginx.

## Contexto actual
Repositorio sin código: solo README, requerimiento y prototipo. Guías: db 2026-11, api 3.3, frontend 2.4, storybook 1.0.

## Requisitos
| ID | Requisito |
|---|---|
| REQ-1 | Landing RF-F01 a RF-F12 |
| REQ-2 | API RF-A01 a RF-A13, con rutas y respuestas del estándar |
| REQ-3 | Panel: login, resumen, productos y fotos, promoción, sucursal |
| REQ-4 | No funcionales: 360 px, teclado, fotos WebP < 200 KB, contraseñas con hash, validación en servidor, SEO |
| REQ-5 | Publicable con PM2 y nginx en archivo aparte; la ruta de Cloudflare la crea el usuario |

## Criterios de aceptación
| ID | Criterio | Requisito | Prueba |
|---|---|---|---|
| CA-1 | Cada botón abre WhatsApp con número y mensaje correctos | REQ-1 | `app/tests/unit/utils/whatsapp.test.ts`; recorrido en navegador |
| CA-2 | El detalle se cierra con botón, Escape, clic fuera y Atrás; abre con `#producto/<slug>` | REQ-1 | Recorrido en navegador |
| CA-3 | Sin desplazamiento horizontal a 360 px | REQ-4 | Recorrido en navegador (Android/iPhone reales: usuario) |
| CA-4 | Un cambio de precio en el panel se ve en la landing | REQ-2, REQ-3 | Recorrido en navegador y de API |
| CA-5 | Si la API falla se muestra la copia local | REQ-1 | `catalog.store.test.ts`; recorrido en navegador |
| CA-6 | Errores 400/401/403/404/409/429 con formato estándar | REQ-2 | `api/tests/integration/routes/catalog.test.ts` |
| CA-7 | Fotos JPG/PNG/WebP ≤ 5 MB, guardadas como WebP < 200 KB | REQ-2, REQ-4 | `api/tests/unit/services/product.test.ts` |
| CA-8 | La medición no admite datos personales | REQ-1, REQ-4 | `catalog.test.ts` (evento con campo extra → 400) |

## Cambios por capa
- BD: `001_initial_schema`, `002_auth_tokens` (db-guide §13), `003_catalog`, `004_event`, `005_seed`.
- API: entidades product, promotion, store, event; auth del estándar. Públicos: `products/getPublic`, `products/getBySlug/:slug`, `promotions/getActive`, `store/get`, `events/register`. Editor/admin: `products/getAll|getById|upsert|uploadImage|removeImage`, `promotions/getAll|upsert`. Solo admin: `products/remove`, `store/upsert`. Autenticado: `events/getSummary`.
- Front: `/`, `/privacidad`, `/login`, `/dashboard`, `/products`, `/promotions`, `/store`.
- UI: componentes propios con historia; template `landing-layout`.
- Publicación: `docker-compose.yml`, `deploy/`.

## Riesgos
- El contenido (fotos, condiciones, horario) sigue sin confirmar por la óptica.
- Sin respaldo automático de base y fotos.

## Fuera de alcance
Carrito, pago, recetas en el sitio, agenda automática, bot de WhatsApp, gestión de usuarios desde el panel, ficha de Google, respaldos.

## Contradicciones detectadas
- Rutas y errores REST del requerimiento vs estándar → decidió el usuario: manda el estándar.
- `admin_users` vs `users`; campos en español e `id` entero vs inglés y uuid → estándar.
- Estándar prohíbe desplegar → el usuario autorizó publicar con PM2 y nginx.

## Excepciones aprobadas
Template propio para la landing; subida de fotos en la misma API.

## Desviaciones durante la implementación
- Sin `output: standalone` (se publica con `next start`).
- Corrección de un error del código de la guía en `utils/errors.ts` (`instanceof` de subclases).
- Rutas `users/*` del estándar no expuestas (fuera de alcance); el administrador se crea con `yarn create-admin`.
- Next.js 16.5 (la guía verificó 16.4).
- Tras la primera revisión: se editó `004_event` (aún no integrada) para guardar solo slugs existentes; `access_log off` en nginx; recorrido de navegador versionado en `app/e2e/landing.e2e.mjs` (`yarn test:e2e`, CA-1 a CA-5).
