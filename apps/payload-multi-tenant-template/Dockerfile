ARG PROJECT
ARG PROJECT_PATH

# Pass at build time from `.tool-versions` (compose / fly deploy / docker build --build-arg).
# No default — keeps the Bun pin out of this file.
ARG BUN_VERSION

FROM docker.io/oven/bun:${BUN_VERSION}-alpine AS base
WORKDIR /app

# ================= TURBO PRUNE ===================

FROM base AS pruned
ARG PROJECT

COPY . .

# Prune the monorepo to only include the project and its dependencies
RUN bunx turbo prune --scope="${PROJECT}" --docker

# ================ INSTALL DEPS ===================

FROM base AS deps

# Bring in the pruned workspace
COPY --from=pruned /app/out/full .
COPY --from=pruned /app/bun.lock ./bun.lock

# Install all deps (including devDeps).
# Do not use --frozen-lockfile here: the lockfile is for the full monorepo, while this layer only has
# turbo-pruned sources; Bun still resolves the same versions but may adjust the lockfile for the subset.
RUN bun install

# If you want to be absolutely sure TS types are present in the pruned tree,
# and you've declared them in the root or DS devDependencies, this is usually
# not needed. But if prune stripped them due to scope, you can uncomment:
#
# RUN bun add -d @types/react @types/react-dom @types/node typescript

# =================== BUILD =======================

FROM base AS builder
ARG PROJECT_PATH
ARG PROJECT

# `next build` / `payload build` import route modules that validate @config.
# Runtime-only secrets are substituted with build-phase placeholders; this URL is not.
ARG NEXT_PUBLIC_SERVER_URL
ENV NEXT_PUBLIC_SERVER_URL=${NEXT_PUBLIC_SERVER_URL}

COPY --from=deps /app .

# Build the project and its dependencies in the pruned workspace
RUN bunx turbo build --filter="${PROJECT}..."

# ================== RELEASE ======================

FROM base AS release
ARG PROJECT_PATH

# Copy the built project and its static assets to the release image
COPY --from=builder /app/${PROJECT_PATH}/.next/standalone ./
COPY --from=builder /app/${PROJECT_PATH}/.next/static ./${PROJECT_PATH}/.next/static
# Requires public/ to exist in the build context; public/.gitkeep keeps it tracked.
COPY --from=builder /app/${PROJECT_PATH}/public ./${PROJECT_PATH}/public

EXPOSE 3000

WORKDIR /app/${PROJECT_PATH}
CMD ["bun", "server.js"]
