# Ópticas Luvij Centro Visión

Landing que lleva a WhatsApp, API de catálogo y panel de administración. Sigue el estándar de `Agentes-Skills-work` (ver `AGENTS.md`).

| Carpeta | Qué es | Puerto |
|---|---|---|
| `app/` | Next.js: landing en `/`, panel en `/login` | 4011 |
| `api/` | Express + TypeScript bajo `/api/v1` | 4010 |
| `api/migrations/` | PostgreSQL (schema `app`) | 5433 |
| `deploy/` | PM2 y nginx | |

## Publicar en el servidor
```bash
bash deploy/setup-env.sh luvij.gormeno.com   # genera los .env (una vez)
bash deploy/deploy.sh                        # base de datos, build y PM2
yarn --cwd api create-admin                  # tu usuario del panel (una vez)
sudo bash deploy/setup-nginx.sh luvij.gormeno.com
```
Luego, en Cloudflare: `luvij.gormeno.com` → `http://localhost:80`.

Para actualizar tras cambios: `bash deploy/deploy.sh`.

## Desarrollo
Copia `api/.env.example` → `api/.env` y `app/.env.example` → `app/.env.local`, levanta la base con
`docker compose --env-file api/.env up -d --wait`, y en cada carpeta `yarn install` y `yarn dev`
(en `api/`, antes `yarn db:migrate`).

## Verificación
`node scripts/check-standards.mjs` · en `api/`: `yarn typecheck && yarn test` · en `app/`: `yarn typecheck && yarn lint && yarn test && yarn build-storybook`
(las historias necesitan `npx playwright install chromium`).

## Datos que conviene respaldar
La base (volumen Docker `luvij_dbdata`) y las fotos (`api/uploads/`). No hay respaldo automático.
