/**
 * `users` collection — auth, system roles, and per-tenant membership via the multi-tenant plugin.
 */
import { tenantsArrayField } from '@payloadcms/plugin-multi-tenant/fields'
import type { CollectionConfig } from 'payload'

import { usersAccess } from '@/access/collections'
import { custom } from '@/lang'

import { fieldHooks, hooks } from './hooks'

const Users: CollectionConfig = {
  slug: 'users',
  auth: { useAPIKey: true },
  trash: true,
  access: usersAccess,
  versions: true,
  /**
   * Relationship pickers only `select` the `useAsTitle` field (`fullName`). That virtual field is
   * not in the DB — merge these so `afterRead` can compute `fullName` for admin labels.
   */
  select: ({ select }) =>
    select ? { ...select, firstName: true, lastName: true, email: true } : undefined,
  admin: {
    useAsTitle: 'fullName',
    listSearchableFields: ['firstName', 'lastName', 'email'],
  },
  fields: [
    { name: 'firstName', type: 'text', required: true, label: 'First name' },
    { name: 'lastName', type: 'text', required: true, label: 'Last name' },
    {
      /** Virtual title (computed). `afterRead` uses `siblingData` (requires `select` merge). */
      name: 'fullName',
      type: 'text',
      virtual: true,
      admin: { hidden: true },
      hooks: fieldHooks,
    },
    {
      admin: { position: 'sidebar' },
      name: 'roles',
      type: 'select',
      label: 'Roles',
      defaultValue: ['SYSTEM_USER'],
      hasMany: true,
      saveToJWT: true,
      options: [
        { label: custom.roles.SYSTEM_ADMIN, value: 'SYSTEM_ADMIN' },
        { label: custom.roles.SYSTEM_USER, value: 'SYSTEM_USER' },
      ],
    },
    {
      ...tenantsArrayField({
        rowFields: [
          {
            name: 'roles',
            type: 'select',
            label: 'Roles',
            defaultValue: ['TENANT_USER'],
            hasMany: true,
            options: [
              { label: custom.roles.TENANT_ADMIN, value: 'TENANT_ADMIN' },
              { label: custom.roles.TENANT_USER, value: 'TENANT_USER' },
            ],
            required: true,
          },
        ],
      }),
      admin: { position: 'sidebar' },
    },
  ],
  hooks,
}

export default Users
