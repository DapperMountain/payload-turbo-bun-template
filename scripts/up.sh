#!/bin/bash

# Creates Docker images, networks, volumes, and containers

# Source the shared utilities and variables from common.sh.
# Note: Here we're sourcing 'common.sh' relative to the current script's location
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/common.sh"

# Get the script's directory, parent directory, and app name
ROOT_DIR="$(get_parent_dir "$SCRIPT_DIR")"
APP_NAME="payload-multi-tenant-template"

echo "Starting $APP_NAME"

# Define Docker Compose file path
COMPOSE_FILE="$ROOT_DIR/compose.yml"
VOLUME_NAME="${COMPOSE_PROJECT_NAME:-payload-turbo-bun-template}_app_cache"
APP_URL="${TEMPLATE_APP_URL:-http://127.0.0.1:3001/}"

wait_for_http() {
  local label="$1"
  local code="000"
  # Progress goes to stderr so `code="$(wait_for_http …)"` only captures the status.
  echo "Waiting for the dev server ($label)" >&2
  for _ in $(seq 1 90); do
    code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$APP_URL" || true)"
    if [[ -n "$code" && "$code" != "000" ]]; then
      break
    fi
    sleep 2
  done
  printf '%s' "$code"
}

# Turbopack writes hashed external symlinks under `.next/dev/node_modules` on the
# first compile. Bun cannot resolve those links in the process that created them,
# so that process keeps returning 500. Replacing it (same as `compose restart app`)
# loads the links that are already on the volume. A *stale* `app_cache` volume can
# also leave workers crashing ("Jest worker…") until the volume is wiped — see
# `scripts/reset-app-cache.sh`. Stay on Turbopack via `turbo run dev`; do not switch
# to webpack.
recover_turbopack() {
  local code="$1"

  if [[ "$code" != "500" ]]; then
    return 0
  fi

  echo "Replacing the dev server so Turbopack externals resolve" >&2
  docker compose -f "$COMPOSE_FILE" restart app
  code="$(wait_for_http "after restart")"

  if [[ "$code" != "500" && "$code" != "000" ]]; then
    return 0
  fi

  echo "Still unhealthy — wiping Turbopack volume $VOLUME_NAME and recreating app" >&2
  docker compose -f "$COMPOSE_FILE" stop app || true
  docker compose -f "$COMPOSE_FILE" rm -f app || true
  docker volume rm "$VOLUME_NAME" 2>/dev/null || true
  docker compose -f "$COMPOSE_FILE" up -d app
  code="$(wait_for_http "after cache reset")"

  if [[ "$code" == "500" ]]; then
    echo "Replacing the dev server once more after cache reset" >&2
    docker compose -f "$COMPOSE_FILE" restart app
    code="$(wait_for_http "after cache reset restart")"
  fi

  if [[ "$code" == "500" || "$code" == "000" ]]; then
    echo "App still unhealthy (HTTP $code). Check: docker logs ${COMPOSE_PROJECT_NAME:-payload-turbo-bun-template}-app-1 --tail 80" >&2
    return 1
  fi
}

# Run Docker Compose
docker compose -f "$COMPOSE_FILE" up -d

# Always probe — a long-lived container can retain a bad `.next` volume even when
# `up -d` is a no-op. Previously we only recovered on cold start.
http_code="$(wait_for_http "initial")"
recover_turbopack "$http_code"
