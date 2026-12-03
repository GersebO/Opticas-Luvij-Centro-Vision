# LUV-002 — Centrar y ordenar las pantallas del panel

Estado: APROBADO · 2026-12-02 · versión 1
Documentos de entrada: prompt del usuario ("promociones y sucursal se ven pegadas a la izquierda; arreglar el dashboard")

## Requisitos
| ID | Requisito |
|---|---|
| REQ-1 | Resumen, Productos, Promoción y Sucursal usan un mismo layout de contenido centrado |
| REQ-2 | Formularios de promoción y sucursal en dos columnas cuando hay espacio |

## Criterios de aceptación
| ID | Criterio | Prueba |
|---|---|---|
| CA-1 | A 1440 px el contenido de las 4 pantallas queda centrado en su área | `app/e2e/landing.e2e.mjs` |
| CA-2 | A 1440 px los campos pareados quedan lado a lado y a 360 px uno bajo otro, sin desplazamiento horizontal | `app/e2e/landing.e2e.mjs` |
| CA-3 | Promoción y sucursal siguen guardando | `app/e2e/landing.e2e.mjs`, stores |

## Cambios
Solo front: `ui/templates/centered-layout`, `ui/organisms/entity-form`, `ui/organisms/stats-summary`, functional de las 4 pantallas. Sin API, BD ni landing.

Detalles agregados al revisar capturas: separación del logo en `app-shell`, fechas del resumen en DD-MM-AAAA, columnas "WhatsApp" y "Detalles", y `app/public/.gitkeep` (sin esa carpeta Storybook no compila en una copia limpia).

## Publicación (autorizada con el plan)
`yarn build` en `app/` y `pm2 restart luvij-front`.
