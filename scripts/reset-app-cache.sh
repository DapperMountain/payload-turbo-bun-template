#!/bin/bash
# Wipe the Docker Turbopack `.next` volume and recreate the app container.
# Use when Admin keeps showing "Jest worker…" / work-store / 500s after
# schema or dependency changes — a stale `app_cache` volume is the usual cause.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=common.sh
source "$SCRIPT_DIR/common.sh"

ROOT_DIR="$(get_parent_dir "$SCRIPT_DIR")"
COMPOSE_FILE="$ROOT_DIR/compose.yml"
VOLUME_NAME="${COMPOSE_PROJECT_NAME:-payload-turbo-bun-template}_app_cache"

echo "Resetting Turbopack cache volume: $VOLUME_NAME"

docker compose -f "$COMPOSE_FILE" stop app || true
docker compose -f "$COMPOSE_FILE" rm -f app || true
docker volume rm "$VOLUME_NAME" 2>/dev/null || true

exec "$SCRIPT_DIR/up.sh"
