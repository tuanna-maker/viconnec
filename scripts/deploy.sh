#!/usr/bin/env bash
# Cùng luồng scripts/deploy.ps1 — chỉ dùng .env + docker-compose.local.yml / docker-compose.prod.yml
#
#   chmod +x scripts/deploy.sh && ./scripts/deploy.sh
#
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

DEPLOY_HOST="${DEPLOY_HOST:-14.225.217.232}"
DEPLOY_USER="${DEPLOY_USER:-root}"
REMOTE_PATH="${REMOTE_PATH:-/root/deloyment_production/viconnec}"

ENV_FILE=".env"
COMPOSE_PROD="docker-compose.prod.yml"
COMPOSE_UPLOAD="docker-compose.upload.yml"
ENV_UPLOAD=".env.upload"
WEB_TAR="viconnec-web.tar"
DOCKERFILE="Dockerfile"

require_nonempty() {
  local k="$1"
  if ! grep -qE "^[[:space:]]*${k}[[:space:]]*=" "$ENV_FILE"; then
    echo "Thiếu $k trong .env (xem .env.example)"; exit 1
  fi
  local v
  v="$(grep -E "^[[:space:]]*${k}[[:space:]]*=" "$ENV_FILE" | head -1 | cut -d= -f2- | sed 's/^[[:space:]]*//;s/[[:space:]]*$//;s/^"//;s/"$//;s/^'"'"'//;s/'"'"'$//')"
  if [[ -z "${v}" ]]; then echo "$k không được để trống."; exit 1; fi
}

echo "[0/5] Preflight..."
[[ -f "$ENV_FILE" && -f "$COMPOSE_PROD" && -f "$DOCKERFILE" ]] || { echo "Thiếu .env / $COMPOSE_PROD / Dockerfile"; exit 1; }
require_nonempty VITE_SUPABASE_URL
require_nonempty VITE_SUPABASE_PUBLISHABLE_KEY
require_nonempty DOCKER_IMAGE

DOCKER_IMAGE="$(grep -E '^[[:space:]]*DOCKER_IMAGE[[:space:]]*=' "$ENV_FILE" | head -1 | cut -d= -f2- | sed 's/^[[:space:]]*//;s/[[:space:]]*$//;s/^"//;s/"$//')"
VITE_URL="$(grep -E '^[[:space:]]*VITE_SUPABASE_URL[[:space:]]*=' "$ENV_FILE" | head -1 | cut -d= -f2- | sed 's/^[[:space:]]*//;s/[[:space:]]*$//;s/^"//;s/"$//')"
VITE_KEY="$(grep -E '^[[:space:]]*VITE_SUPABASE_PUBLISHABLE_KEY[[:space:]]*=' "$ENV_FILE" | head -1 | cut -d= -f2- | sed 's/^[[:space:]]*//;s/[[:space:]]*$//;s/^"//;s/"$//')"

REMOTE="${DEPLOY_USER}@${DEPLOY_HOST}"

echo "[1/5] docker build..."
docker build -f "$DOCKERFILE" \
  --build-arg "VITE_SUPABASE_URL=${VITE_URL}" \
  --build-arg "VITE_SUPABASE_PUBLISHABLE_KEY=${VITE_KEY}" \
  -t "$DOCKER_IMAGE" .

echo "[2/5] docker save..."
rm -f "$WEB_TAR"
docker save -o "$WEB_TAR" "$DOCKER_IMAGE"

echo "[3/5] scp..."
ssh "${REMOTE}" "mkdir -p ${REMOTE_PATH}/backups"
scp "$WEB_TAR" "${REMOTE}:${REMOTE_PATH}/"
scp "$ENV_FILE" "${REMOTE}:${REMOTE_PATH}/${ENV_UPLOAD}"
scp "$COMPOSE_PROD" "${REMOTE}:${REMOTE_PATH}/${COMPOSE_UPLOAD}"

echo "[4/5] Remote..."
ssh "${REMOTE}" bash <<EOF
set -e
cd ${REMOTE_PATH}
test -f ${WEB_TAR}
test -f ${ENV_UPLOAD}
test -f ${COMPOSE_UPLOAD}
ts=\$(date +%F-%H%M%S)
mkdir -p backups
mv -f .env.bak.* docker-compose.yml.bak.* backups/ 2>/dev/null || true
if [[ -f .env ]]; then cp -f .env "backups/.env.bak.\${ts}"; fi
if [[ -f docker-compose.yml ]]; then cp -f docker-compose.yml "backups/docker-compose.yml.bak.\${ts}"; fi
mv -f ${ENV_UPLOAD} .env
mv -f ${COMPOSE_UPLOAD} docker-compose.yml
docker load -i ${WEB_TAR}
docker compose --env-file .env up -d --force-recreate
rm -f ${WEB_TAR}
EOF

echo "[5/5] Cleanup local tar..."
rm -f "$WEB_TAR"
echo "=== Xong ==="
