#!/bin/sh
#
# check-schema-drift.sh
# Fails when the committed `src/schema.graphql` no longer matches what
# `payload-graphql generate:schema` would produce from the current Payload config.
#
# Generation is redirected to a temp file via PAYLOAD_GRAPHQL_SCHEMA_PATH, so the
# tracked file is never written and no git repository is required.
#
# POSIX sh only: the app image is Alpine, which ships no bash.

set -eu

app_dir="$(cd "$(dirname "$0")/.." && pwd)"
committed="${app_dir}/src/schema.graphql"

tmp_dir="$(mktemp -d)"
generated="${tmp_dir}/schema.graphql"
trap 'rm -rf "$tmp_dir"' EXIT

cd "$app_dir"
PAYLOAD_GRAPHQL_SCHEMA_PATH="$generated" bun run generate:schema

if [ ! -f "$committed" ]; then
  echo "ERROR: ${committed} is missing. Run \`bun run generate:schema\` in apps/payload-multi-tenant-template and commit src/schema.graphql." >&2
  exit 1
fi

if ! diff -u "$committed" "$generated"; then
  echo "" >&2
  echo "ERROR: apps/payload-multi-tenant-template/src/schema.graphql is out of date with the Payload config (diff above: committed vs freshly generated)." >&2
  echo "Fix: run \`bun run generate:schema\` in apps/payload-multi-tenant-template and commit src/schema.graphql." >&2
  exit 1
fi

echo "src/schema.graphql is up to date with the Payload config."
