# MCP (Model Context Protocol)

This app uses the official **[`@payloadcms/plugin-mcp`](https://payloadcms.com/docs/plugins/mcp)** plugin (`@payloadcms/plugin-mcp` 4.x) so AI agents can call Payload over MCP.

Configuration lives in the `plugins` array in [`config/payload.ts`](../config/payload.ts) (`mcpPlugin` after `multiTenantPlugin`).

## Enable / disable

| Variable | Default | Effect |
|----------|---------|--------|
| `MCP_ENABLED` | `true` | When `false`, the plugin sets `disabled: true` (schema stays consistent; `/api/mcp` is inactive). |

After changing the flag or first install, restart the dev server.

## What the plugin adds

- **HTTP endpoint:** `{SERVER_URL}/api/mcp` (e.g. `http://localhost:3000/api/mcp` for local `bun dev`, or `http://localhost:3001/api/mcp` with root Docker Compose).
- **Generic tools** (not one tool per collection): `findDocuments`, `createDocuments`, `updateDocument`, `deleteDocuments`, `findGlobal`, `updateGlobal`, `getConfigInfo`, schema helpers, and related builtins. Pass a collection/global **`slug`** in the tool arguments.
- **Defaults:** every collection and global is available through those tools. Payload access control and multi-tenant rules still apply to the authenticated user.
- There is **no** MCP → API Keys admin collection in Payload 4. Auth is normal Payload user auth (API key, JWT, or **built-in OAuth**).
- Unsigned requests get an OAuth challenge (`WWW-Authenticate`) because the plugin’s built-in OAuth server is on by default. Clients that complete the Allow flow receive a user access token. API keys and user JWTs still work the same way. Set `oauth: false` on `mcpPlugin` only if you want to disable that login flow.

## Security and multi-tenant

- Authenticate with any of:
  - **Built-in OAuth** (plugin default): client follows the `WWW-Authenticate` challenge, user signs in via Admin and clicks Allow
  - **Users API key:** `Authorization: users API-Key <key>` (collection slug + `API-Key`, not `Bearer`)
  - **Users JWT** (login): `Authorization: Bearer <jwt>`
- Collection access rules, hooks, and the **multi-tenant** plugin apply to that user — same as the REST API.
- Prefer a **system admin** or tightly scoped user for automation; do not share credentials broader than the automation needs.
- In development only, `?overrideAccess=true` on `/api/mcp` skips access checks (rejected outside `NODE_ENV=development`).

## Setup (local)

1. Ensure `MCP_ENABLED=true` in `.env` (default in [`.env.example`](../.env.example)).
2. Start Payload: `bun run dev` (from repo root) or `bun dev` (from this app) or `./scripts/up.sh` (from repo root).
3. Prefer OAuth in clients that support it (unsigned `/api/mcp` returns the challenge). Or create a users API key in Admin → **Users**, or log in and copy a JWT for short-lived tests.
4. Point your MCP client at `{public URL}/api/mcp` (OAuth) or the same URL with an API key / Bearer header.

## Agent `mcp.json`

Most MCP clients (Cursor, VS Code Copilot, Claude Desktop, and others) register servers in an **`mcp.json`** (user or project settings). They do not open `/api/mcp` by themselves — add a server entry.

Prefer **direct HTTP** (Payload serves streamable HTTP on `/api/mcp`).

**OAuth (recommended when the client supports it):** omit auth headers and do **not** append `?overrideAccess=true`.

```json
{
  "mcpServers": {
    "payload-multi-tenant-template": {
      "type": "http",
      "url": "http://127.0.0.1:3001/api/mcp"
    }
  }
}
```

**API key instead of OAuth:**

```json
{
  "mcpServers": {
    "payload-multi-tenant-template": {
      "url": "http://127.0.0.1:3001/api/mcp",
      "headers": {
        "Authorization": "users API-Key ${env:PAYLOAD_USER_API_KEY}"
      }
    }
  }
}
```

Set the key in your shell (e.g. `~/.zshrc`): `export PAYLOAD_USER_API_KEY="…"` from the user’s API key in Admin. Restart the agent after changing env vars. Do **not** use `Bearer` for users API keys — that is for JWTs only.

Expect tools named **`findDocuments`** / **`createDocuments`** (with a `slug` argument), not legacy per-collection tool names.

| How you run the app | MCP URL on your Mac |
|---------------------|---------------------|
| `bun dev` in `apps/payload-multi-tenant-template` (host) | `http://127.0.0.1:3000/api/mcp` |
| Root `./scripts/up.sh` / Docker Compose (`3001:3000`) | `http://127.0.0.1:3001/api/mcp` |

Use the same host/port as `NEXT_PUBLIC_SERVER_URL` in `.env`. Prefer **`127.0.0.1`** if `localhost` fails.

## Test the endpoint

```bash
curl -i "${NEXT_PUBLIC_SERVER_URL:-http://localhost:3000}/api/mcp" \
  -X POST \
  -H "Authorization: users API-Key YOUR_USER_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":"1","method":"tools/list","params":{}}'
```

Example tool call (after auth):

```bash
curl -sS "${NEXT_PUBLIC_SERVER_URL:-http://localhost:3000}/api/mcp" \
  -X POST \
  -H "Authorization: users API-Key YOUR_USER_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tools/call","params":{"name":"findDocuments","arguments":{"slug":"tenants","limit":1}}}'
```

Or use the [MCP Inspector](https://github.com/modelcontextprotocol/inspector) with the same URL and header.

## Custom tools

Add prompts, tools, or resources via top-level `tools` / `prompts` / `resources` on `mcpPlugin` in [`config/payload.ts`](../config/payload.ts). See the installed plugin types and [Payload MCP plugin docs](https://payloadcms.com/docs/plugins/mcp) (published docs may still describe the Payload 3 API-key model — trust the 4.x package behavior).

## Docker / Turbopack note

The app `dev` script sets `NODE_PATH=.next/dev/node_modules` so Bun can resolve Turbopack hashed SSR externals (`pg-<hash>`, etc.). If `/` returns HTTP 500 after a cold start, use root `./scripts/up.sh` (restart, then wipe `app_cache` if needed) — do not switch dev to webpack.

## Related docs

- [Payload MCP plugin](https://payloadcms.com/docs/plugins/mcp)
- [Config env vars](../config/README.md)
