# Workspace rules (monorepo)

Canonical rules for AI coding agents (`.mdc`). **`.cursor/rules` is a symlink here.**

Most rules are **synced** from `@dappermountain/agent-practices` and `@dappermountain/agent-payload` via `bun run agents:sync`. Do not hand-edit synced files — change the packages (or re-sync after upgrades).

## Rule index

| File | Source | `alwaysApply` | Owns |
|------|--------|---------------|------|
| `bun.mdc` | practices sync | yes | Bun-only install, scripts, runtime |
| `agent-workflow.mdc` | practices sync | yes | How the agent edits and communicates; doc sync |
| `commits.mdc` | practices sync | yes | Devmoji + Conventional Commits |
| `clean.mdc` | practices sync | when relevant | Code readability |
| `typescript.mdc` | practices sync | `**/*.{ts,tsx,d.ts}` | Types, strictness, guards |
| `monorepo.mdc` | practices sync (auto) | yes | Workspaces, deps declaration, Turbo-from-root |
| `security-critical.mdc` | payload sync | when relevant | Payload Local API, hooks, transactions |
| `i18n.mdc` | payload sync | yes | Payload i18n vs localization (generic) |
| `user-stories.mdc` | **hand-maintained** | yes | One user story per branch/PR; Devmoji PR titles |
| `ship-checks.mdc` | **hand-maintained** | yes | App build and unit tests before every commit and pull request |

## App-specific conventions

| Topic | Location |
|-------|----------|
| Folder layout, barrels, TSDoc, tests | `apps/payload-multi-tenant-template/docs/CODE_CONVENTIONS.md` |
| Env / Zod config | `apps/payload-multi-tenant-template/config/README.md` |
| Payload overlay | `apps/payload-multi-tenant-template/.agents/skills/dapper-payload-app/` |
| Shared Payload overrides | `.agents/skills/payload-overrides/` (synced) |

## Payload reference

| Path | Source |
|------|--------|
| `.agents/skills/payload/` | Vendored — `bun run skills:update` |
| `.agents/skills/payload-overrides/` | Synced — `bun run agents:sync` |
| `apps/payload-multi-tenant-template/.../dapper-payload-app/` | Hand-maintained app overlay |

## Keeping docs in sync

- Policy: [`.agents/MAINTAINING_AGENT_CONTEXT.md`](../MAINTAINING_AGENT_CONTEXT.md)
- App checklist: `apps/payload-multi-tenant-template/docs/MAINTAINING_DOCS.md`
- Enforced in `agent-workflow.mdc` (always applied)

## Avoid duplicating guidance

- Do **not** put code-style rules in `agent-workflow.mdc` — use `clean.mdc`.
- Do **not** put barrel/layout rules in `typescript.mdc` — use app `CODE_CONVENTIONS.md`.
- Do **not** merge `security-critical.mdc` into the Payload skill — the rule is the short checklist; the skill is the full reference.
