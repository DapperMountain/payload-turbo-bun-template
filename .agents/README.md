# Agent context (monorepo)

Canonical location for AI agent skills and workspace rules.

```text
.agents/
├── rules/                 # Synced practices + payload rules; user-stories.mdc and ship-checks.mdc hand-maintained
└── skills/
    ├── payload/           # Vendored from payloadcms/skills — bun run skills:update
    └── payload-overrides/   # Synced from @dappermountain/agent-payload — bun run agents:sync
```

Per-app overlays live under `apps/<name>/.agents/skills/` (e.g. `apps/payload-multi-tenant-template/.agents/skills/dapper-payload-app/`).

| Path | Managed by | Edit? |
|------|------------|-------|
| `skills/payload/` | `bun run skills:update` | No — vendored |
| `skills/payload-overrides/` | `bun run agents:sync` | No — re-sync |
| `rules/*.mdc` (most) | `bun run agents:sync` | No — re-sync |
| `rules/user-stories.mdc` | Hand-maintained | Yes |
| `rules/ship-checks.mdc` | Hand-maintained | Yes |
| `rules/README.md` | Hand-maintained | Yes |
| `apps/*/.../dapper-payload-app/` | Hand-maintained per app | Yes |

**Setup after clone / package bump:**

```bash
bun install
bun run agents:sync
bun run skills:install   # if payload skill missing
```

Lockfile: [`skills-lock.json`](../skills-lock.json) at repository root.

**Commits:** [`docs/COMMITS.md`](../docs/COMMITS.md); agent rule [`.agents/rules/commits.mdc`](rules/commits.mdc).

**Editor compatibility:** `.cursor/rules` and `.cursor/skills` symlink into this tree.

## Keeping context in sync

When code changes affect paths, env, scripts, tooling, or anything agents/developers rely on in docs, **update hand-maintained documentation in the same change** — do not wait to be asked.

- **Policy & triggers:** [MAINTAINING_AGENT_CONTEXT.md](MAINTAINING_AGENT_CONTEXT.md)
- **App file map:** [`apps/payload-multi-tenant-template/docs/MAINTAINING_DOCS.md`](../apps/payload-multi-tenant-template/docs/MAINTAINING_DOCS.md)
- **Enforced for agents:** [`rules/agent-workflow.mdc`](rules/agent-workflow.mdc) — “Documentation sync” section (`alwaysApply: true`)
