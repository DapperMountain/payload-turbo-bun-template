# Agents (monorepo)

This repository is a **Bun + Turborepo** monorepo. Shared agent practices and Payload rules come from `@dappermountain/agent-practices` and `@dappermountain/agent-payload` (synced into [`.agents/`](.agents/)). App-specific overlays live under each app.

## Reading order

1. **Monorepo** (this file) — layout index, commands, where skills live.
2. **Synced rules** — [`.agents/rules/`](.agents/rules/) (see [`rules/README.md`](.agents/rules/README.md)). Monorepo deps/Turbo: [`monorepo.mdc`](.agents/rules/monorepo.mdc). **UI copy:** Payload [`i18n.mdc`](.agents/rules/i18n.mdc). **How work ships:** [`user-stories.mdc`](.agents/rules/user-stories.mdc) — one user story, one branch, one pull request. **Before commit or PR:** [`ship-checks.mdc`](.agents/rules/ship-checks.mdc).
3. **App overlay** — when editing `apps/payload-multi-tenant-template`, read that app’s `AGENTS.md` and [`.agents/skills/dapper-payload-app/`](apps/payload-multi-tenant-template/.agents/skills/dapper-payload-app/) first (product facts win over shared defaults).
4. **Shared Payload overrides** — [`.agents/skills/payload-overrides/`](.agents/skills/payload-overrides/) (synced; beats vendored Payload when they conflict).
5. **Vendored Payload skill** — [`.agents/skills/payload/`](.agents/skills/payload/) ([payloadcms/skills](https://github.com/payloadcms/skills)).

Tools that expect `.cursor/rules` or `.cursor/skills` use symlinks into `.agents/` (see [`.agents/README.md`](.agents/README.md)).

**Documentation sync:** After changes that affect paths, env, scripts, or documented tooling, update hand-maintained docs in the same session — see [`.agents/MAINTAINING_AGENT_CONTEXT.md`](.agents/MAINTAINING_AGENT_CONTEXT.md). Agents follow the checklist in [`agent-workflow.mdc`](.agents/rules/agent-workflow.mdc).

**Refresh synced agent context** (after upgrading the DapperMountain packages):

```bash
bun run agents:sync
bun run skills:update   # vendored payload skill only
```

## Repository layout

```text
apps/
  payload-multi-tenant-template/   # Payload CMS + Admin + API (@payloadcms/next)
packages/
  ui/                              # @dappermountain/ui — shared design system
  typescript-config/               # Shared tsconfig fragments
docs/
  COMMITS.md
scripts/                           # up.sh, validate-commit-msg.ts
git-hooks.config.ts
compose.yml
```

The Payload app declares **Payload** (`payload`, `@payloadcms/*`), **Next/React**, and **`@dappermountain/ui`** in its own `package.json`. Declare dependencies in the lowest workspace that imports them — see [`monorepo.mdc`](.agents/rules/monorepo.mdc).

## Runtime and commands

- **Package manager**: Bun only (version in root `.tool-versions`). See `.agents/rules/bun.mdc`.
- **Install** (from repo root): `bun install` (also installs the commit-msg hook via `bun-git-hooks` — see `git-hooks.config.ts`)
- **Agent packages sync**: `bun run agents:sync` (practices + payload rules/overrides; includes `monorepo.mdc`)
- **Dev**: `bun run dev` (Turbo `dev` → `^build` for the Payload app)
- **Build app** (with deps): `bunx turbo build --filter=@dappermountain/payload-multi-tenant-template...` from repo root — Turbo cascades `^build`; per-package `bun run build` is only for isolated/atomic work
- **Docker full stack**: `./scripts/up.sh` (app on host port **3001**). The app container runs `turbo run dev` for the Payload app (Turbopack; `^build` first). Do not switch it to webpack. The app `dev` script sets `NODE_PATH=.next/dev/node_modules` so Bun can resolve Turbopack hashed externals (`pg-<hash>`). `up.sh` probes health after every start: on HTTP 500 it restarts the app, and if still unhealthy it wipes the Turbopack `app_cache` volume and recreates the container. Manual reset: `./scripts/reset-app-cache.sh`.
- **Lint / format** (root): `bun run lint`, `bun run format`
- **Tests** (Payload app): from `apps/payload-multi-tenant-template`, `bun test` — see that app’s [`docs/TESTING.md`](apps/payload-multi-tenant-template/docs/TESTING.md)
- **Commits:** [Devmoji](https://github.com/folke/devmoji) + Conventional Commits — [`docs/COMMITS.md`](docs/COMMITS.md); agents: [`.agents/rules/commits.mdc`](.agents/rules/commits.mdc); hooks install on `bun install` via `bun-git-hooks` — no AI `Co-authored-by:` trailers
- **Shipping:** one user story per Gitflow branch (`feature/`, `bugfix/`, or `hotfix/`) and pull request into `main` — [`.agents/rules/user-stories.mdc`](.agents/rules/user-stories.mdc). Ship gates before each commit and before the pull request — [`.agents/rules/ship-checks.mdc`](.agents/rules/ship-checks.mdc)

## Payload skill (shared)

- Overrides: [`.agents/skills/payload-overrides/SKILL.md`](.agents/skills/payload-overrides/SKILL.md)
- Hub: [`.agents/skills/payload/SKILL.md`](.agents/skills/payload/SKILL.md)
- Update vendored copy: `bun run skills:update` from repository root

Lockfile: [`skills-lock.json`](skills-lock.json).

## Apps

| App | Agent entry |
|-----|-------------|
| `apps/payload-multi-tenant-template` | [apps/payload-multi-tenant-template/AGENTS.md](apps/payload-multi-tenant-template/AGENTS.md) |
