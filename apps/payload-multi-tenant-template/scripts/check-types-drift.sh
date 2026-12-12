#!/bin/sh
#
# check-types-drift.sh
# Fails when the committed `src/types.ts` no longer matches what
# `payload generate:types` would produce from the current Payload config.
#
# Generation is redirected to a temp file via PAYLOAD_TS_OUTPUT_PATH, so the
# tracked file is never written and no git repository is required.
#
# POSIX sh only: the app image is Alpine, which ships no bash.

set -eu

app_dir="$(cd "$(dirname "$0")/.." && pwd)"
committed="${app_dir}/src/types.ts"

tmp_dir="$(mktemp -d)"
generated="${tmp_dir}/types.ts"
trap 'rm -rf "$tmp_dir"' EXIT

cd "$app_dir"
PAYLOAD_TS_OUTPUT_PATH="$generated" bun run generate:types

if [ ! -f "$committed" ]; then
  echo "ERROR: ${committed} is missing. Run \`bun run generate:types\` in apps/payload-multi-tenant-template and commit src/types.ts." >&2
  exit 1
fi

if ! diff -u "$committed" "$generated"; then
  echo "" >&2
  echo "ERROR: apps/payload-multi-tenant-template/src/types.ts is out of date with the Payload config (diff above: committed vs freshly generated)." >&2
  echo "Fix: run \`bun run generate:types\` in apps/payload-multi-tenant-template and commit src/types.ts." >&2
  exit 1
fi

echo "src/types.ts is up to date with the Payload config."
