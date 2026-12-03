#!/usr/bin/env bash
# Genera api/.env y app/.env.production con secretos aleatorios. No sobrescribe archivos existentes.
# Uso: bash deploy/setup-env.sh [dominio]
set -euo pipefail
cd "$(dirname "$0")/.."
DOMAIN="${1:-luvij.gormeno.com}"
secret() { node -e "process.stdout.write(require('crypto').randomBytes($1).toString('hex'))"; }
umask 077

if [ -e api/.env ]; then
  echo "api/.env ya existe: se conserva."
else
  DB_PASSWORD="$(secret 24)"
  cat > api/.env <<ENV
NODE_ENV=production
API_NAME=luvij-api
API_HOST=127.0.0.1
API_PORT=4010
API_VERSION=v1
UPLOADS_DIR=uploads
LOG_LEVEL=info

DB_HOST=127.0.0.1
DB_PORT=5433
DB_NAME=luvij
DB_USER=luvij
DB_PASSWORD=$DB_PASSWORD
DB_POOL_MAX=10
DB_SSL=false
DATABASE_URL=postgres://luvij:$DB_PASSWORD@127.0.0.1:5433/luvij?sslmode=disable

JWT_ACCESS_SECRET=$(secret 64)
JWT_REFRESH_SECRET=$(secret 64)
JWT_ACCESS_EXPIRATION=15m
JWT_REFRESH_EXPIRATION=7d
JWT_ISSUER=luvij-api

CORS_ALLOWED_ORIGINS=https://$DOMAIN
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=600
ENV
  echo "Creado api/.env"
fi

if [ -e app/.env.production ]; then
  echo "app/.env.production ya existe: se conserva."
else
  printf 'NEXT_PUBLIC_API_URL=https://%s/api/v1\nNEXT_PUBLIC_SITE_URL=https://%s\n' "$DOMAIN" "$DOMAIN" > app/.env.production
  echo "Creado app/.env.production ($DOMAIN)"
fi
