import type { Tenant, User } from '@/types'
import { expect } from 'bun:test'
import { CollectionSlug, Payload } from 'payload'

export const createTenant = async (
  payload: Payload,
  data: Omit<Tenant, 'id' | 'createdAt' | 'updatedAt'>,
) => {
  const response = await payload.create({
    collection: 'tenants',
    data,
  })

  expect(response).toHaveProperty('id')

  return response
}

export const findResourceByKey = async <T>(
  payload: Payload,
  collection: CollectionSlug,
  key: string,
  value: unknown,
): Promise<T> => {
  const doc = await payload.findOne({
    collection,
    depth: 0,
    where: { [key]: { equals: value } },
  })

  expect(doc).toBeTruthy()

  return doc as unknown as T
}

export const deleteResourceById = async (
  payload: Payload,
  collection: CollectionSlug,
  id: string,
) => {
  await payload.delete({
    collection,
    id,
  })

  const verify = await payload.findOne({
    collection,
    depth: 0,
    where: { id: { equals: id } },
  })

  expect(verify).toBeNull()
}

export const createUser = async (
  payload: Payload,
  data: Omit<User, 'id' | 'createdAt' | 'updatedAt'> & {
    tenants: { tenant: string; roles: string[] }[]
  },
) => {
  const response = await payload.create({
    collection: 'users',
    data,
  })

  expect(response).toHaveProperty('id')
  return response
}
