import { postgresAdapter } from '@payloadcms/db-postgres'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'

import { migrations } from '@/database/migrations'

import collections, { Users } from '@/collections'
import { seed } from '@/database/seed'
import endpoints from '@/endpoints'
import { i18n, localization } from '@/lang'
import { isAppUser, userIsSystemAdmin } from '@/utils'

import config from '@config'

import { postgresPoolOptions } from './adapters/postgres-pool'

const filename = fileURLToPath(import.meta.url)
const rootDir = path.resolve(path.dirname(filename), '..')

export default buildConfig({
  serverURL: config.server.serverURL,
  admin: {
    user: Users.slug,
    suppressHydrationWarning: true,
    components: {
      providers: ['@/components/admin/SyncLocaleLanguageProvider#SyncLocaleLanguageProvider'],
    },
  },
  /**
   * Payload 4 default depth is 1 (was 2). Keep the platform default; callers that need
   * nested populate must pass `depth` explicitly.
   */
  defaultDepth: 1,
  collections,
  endpoints,
  hooks: {
    afterInit: [
      async ({ payload }) => {
        await seed(payload)
      },
    ],
  },
  i18n,
  localization,
  editor: lexicalEditor({}),
  secret: config.payload.secret,
  typescript: { outputFile: path.resolve(rootDir, 'src', 'types.ts') },
  ...(config.features.graphql
    ? { graphQL: { schemaOutputFile: path.resolve(rootDir, 'src', 'schema.graphql') } }
    : {}),
  db: postgresAdapter({
    idType: 'uuidv7',
    migrationDir: path.resolve(rootDir, 'src', 'database', 'migrations'),
    prodMigrations: migrations,
    pool: postgresPoolOptions(config.database),
  }),
  cors: config.server.corsOrigins,
  csrf: config.server.corsOrigins,
  plugins: [
    multiTenantPlugin({
      collections: {},
      tenantsSlug: 'tenants',
      tenantsArrayField: { includeDefaultField: false },
      userHasAccessToAllTenants: (user) => isAppUser(user) && userIsSystemAdmin(user),
    }),
    // Payload 4 enables every collection/global by default; only override opt-outs.
    // OAuth stays on (plugin default) so clients can use the built-in login flow.
    mcpPlugin({
      disabled: !config.features.mcp,
      collections: {},
      mcp: {
        serverOptions: {
          serverInfo: {
            name: 'payload-multi-tenant-template',
            version: '1.0.0',
          },
        },
      },
    }),
  ],
  telemetry: config.features.telemetry,
})
