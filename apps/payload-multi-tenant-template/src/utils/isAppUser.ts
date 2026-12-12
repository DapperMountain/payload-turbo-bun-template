import type { User } from '@/types'

/** Authenticated principal from Payload (users collection). */
export type AuthPrincipal = User

/**
 * Narrows `req.user` to the app `users` collection.
 *
 * Payload 4 MCP authenticates as a normal users principal (API key, JWT, or OAuth) —
 * there is no separate MCP API Keys collection.
 */
export function isAppUser(principal: unknown): principal is User {
  return (
    principal != null &&
    typeof principal === 'object' &&
    'collection' in principal &&
    (principal as { collection?: string }).collection === 'users'
  )
}
