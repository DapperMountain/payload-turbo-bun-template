import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const appDir = path.dirname(fileURLToPath(import.meta.url))

const nextConfig: NextConfig = {
  output: 'standalone',
  outputFileTracingRoot: path.join(appDir, '../../'),
  reactCompiler: true,
  transpilePackages: ['@dappermountain/ui', 'tamagui', 'react-native-web'],
  turbopack: {
    /**
     * `react-native` ships Flow syntax that Turbopack cannot parse, and it has no web
     * implementation — universal components must resolve to react-native-web.
     */
    resolveAlias: {
      'react-native': 'react-native-web',
    },
    /** `.web.*` must precede the bare extensions so platform overrides win on web. */
    resolveExtensions: [
      '.web.tsx',
      '.web.ts',
      '.web.jsx',
      '.web.js',
      '.tsx',
      '.ts',
      '.jsx',
      '.js',
      '.mjs',
      '.json',
    ],
  },
  experimental: {
    turbopackFileSystemCacheForDev: true,
    /**
     * Run React Compiler inside Turbopack (Rust) instead of Babel/JS. The Babel path
     * fails under Bun with missing `@babel/types` generated modules in Turbopack workers.
     */
    turbopackRustReactCompiler: true,
    turbopackServerFastRefresh: true,
  },
  reactStrictMode: true,
}

export default withPayload(nextConfig, {
  /**
   * Bundle Payload (and related server deps) in dev so Turbopack does not externalize `payload` as a
   * synthetic package (`payload-<hash>`), which Node cannot resolve at runtime.
   * @see https://payloadcms.com/docs/configuration/overview#withpayload-options
   */
  devBundleServerPackages: true,
})
