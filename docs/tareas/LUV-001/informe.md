# Informe — LUV-001 — Landing Ópticas Luvij, API, panel y publicación

Estado final: **BLOQUEADA** (regla del estándar: la segunda revisión terminó con hallazgos importantes; se corrigieron después, sin tercera revisión)
Rama: `feature/LUV-001-landing-api` (sin push ni merge)
Plan: `docs/tareas/LUV-001/plan.md` (versión 1, aprobado 2026-12-02)

## Resumen
Se construyeron la landing, el panel, la API, las migraciones y los archivos de publicación (`deploy/`). Probado en local con una base desechable. La publicación (`.env`, PM2, nginx) está pendiente de ejecutar. Subdominio confirmado por el usuario: `luvij.gormeno.com`.

## Criterios de aceptación
| ID | Resultado | Evidencia |
|---|---|---|
| CA-1 | ✅ | `whatsapp.test.ts`; `yarn test:e2e` (número y mensaje de cada botón) |
| CA-2 | ✅ | `yarn test:e2e` (4 formas de cierre y enlace directo); `productRoute.test.ts` |
| CA-3 | ✅ en emulación a 360 px | `yarn test:e2e`. Falta probar en Android y iPhone reales |
| CA-4 | ✅ | `yarn test:e2e` (cambia el precio en el panel y lo lee en la landing) |
| CA-5 | ✅ | `catalog.store.test.ts`; `yarn test:e2e` |
| CA-6 | ✅ | `catalog.test.ts` y `auth.test.ts` (status y formato) |
| CA-7 | ✅ | `product.test.ts`, `catalog.test.ts` |
| CA-8 | ✅ | `catalog.test.ts`; comprobación manual contra la base: un slug inexistente no se guarda |

## Verificación ejecutada (último estado)
| Comando | Proyecto | Resultado |
|---|---|---|
| `node scripts/check-standards.mjs` | raíz | 0 errores, 1 aviso (FE009 en `product-detail.tsx`: la ventana usa `sm:` porque se dibuja fuera del contenedor) |
| `yarn typecheck`, `yarn test`, `yarn build` | api | OK, 65 pruebas; cobertura de líneas 87 % |
| `yarn typecheck`, `yarn lint`, `yarn test`, `yarn build` | app | OK, 86 pruebas (unitarias e historias) |
| `yarn build-storybook` | app | OK (última ejecución antes de las correcciones de la 2ª revisión, que no tocaron `ui`) |
| `yarn test:e2e` con base nueva | app + api | 35 comprobaciones OK |
| `nginx -t` con una copia de la configuración | deploy | OK (antes de quitar `location = /health`) |
| `docker compose config` | deploy | OK |

## Revisión independiente
Hecha por un subagente de propósito general siguiendo `.claude/agents/revisor.md`.

**Primera revisión: CAMBIOS REQUERIDOS** (sin críticos). Importantes y resolución:
1. El log guardaba IP y user-agent contra lo que dice el aviso → se quitaron, `access_log off` en nginx y aviso ajustado.
2. JSON mal formado respondía 500 → 400 / 413.
3. Redirección abierta en `?next=` → `utils/safeNext.ts` con pruebas (el defecto viene de frontend-guide §16).
4. CA-7 sin demostrar el límite de 200 KB → pruebas con fotos ruidosas JPG, PNG y WebP.
5. CA-2/3/4 sin prueba en el repo → `app/e2e/landing.e2e.mjs`.
6 y 7. Cobertura bajo 70 % → pruebas de auth, models, stores y services.

**Segunda revisión: CAMBIOS REQUERIDOS** (sin críticos; confirmó corregido lo anterior). Importantes y resolución posterior, verificada solo por quien implementó:
1. La prueba de CA-3 daba un falso positivo (`innerWidth` crece en emulación móvil) → compara contra el ancho del dispositivo.
2. CA-1 no comprobaba el número ni todos los botones → ahora los comprueba todos.
3. CA-6 no comprobaba el formato en 403/404/409/429 → agregado.

Menores corregidos tras la segunda: URL mal codificada respondía 500; conexión sin liberar en `/health`; `/health` ya no se expone por nginx.

Menores pendientes:
- Datos para buscadores, título y aviso de privacidad tienen dirección y teléfono fijos: no cambian al editar la sucursal.
- `005_seed` no revierte en su `down`.
- Rutas con parámetros sin `validateRequest` (un UUID inválido lo rechaza la base con 400).
- Historias: la mayoría sin `play`, sin `Mobile` ni por variante; faltan JSDoc en algunas props.
- `models.test.ts` no verifica el orden de los parámetros; ninguna prueba unitaria ejecuta SQL.
- `test:e2e` no corre en CI.

## Desviaciones del plan
Las anotadas al final de `plan.md`. Además, el análisis previo se hizo sin el subagente `analista` (repositorio vacío).

## Pruebas existentes modificadas
Ninguna integrada en `main`.

## Pendientes y riesgos para quien integra
- Publicar: `bash deploy/setup-env.sh`, `bash deploy/deploy.sh`, `yarn --cwd api create-admin`, `sudo bash deploy/setup-nginx.sh`.
- Sin respaldo automático de la base ni de `api/uploads/`.
- Contenido por confirmar con la óptica: fotos, "aumentos hasta 4/2", cristales incluidos, envío, horario, redes. El aviso de privacidad debe revisarlo un abogado.
- Para que los hooks y controles del estándar actúen, abrir Claude Code dentro de este repositorio.
- `.claude/quality-gate.json` (lo edita una persona): agregar los comandos de typecheck, lint y test que trae como ejemplo, con `--cwd api` y `--cwd app`.

## Error encontrado en el estándar base
En `Agentes-Skills-work`: `api-guide` (`utils/errors.ts`) usa `Object.setPrototypeOf(this, AppError.prototype)`, que rompe `instanceof` de las subclases; y `frontend-guide` (`LoginForm`, `safeNext`) permite `?next=/\dominio`. Conviene corregirlos allá.

## Decisiones que necesita tomar el usuario
- Si acepta las correcciones posteriores a la segunda revisión (o pide otra revisión) antes del merge.
- Push y merge de la rama.
