import { createHash, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

export const ADMIN_COOKIE = 'goodkind_admin'

function expectedToken(): string | null {
  const password = process.env.ADMIN_PASSWORD
  if (!password) return null
  return createHash('sha256').update(`goodkind-admin:${password}`).digest('hex')
}

export function checkPassword(input: string): boolean {
  const password = process.env.ADMIN_PASSWORD
  if (!password || !input) return false
  const a = Buffer.from(input)
  const b = Buffer.from(password)
  return a.length === b.length && timingSafeEqual(a, b)
}

export function adminToken(): string | null {
  return expectedToken()
}

export async function isAdmin(): Promise<boolean> {
  const token = expectedToken()
  if (!token) return false
  const store = await cookies()
  return store.get(ADMIN_COOKIE)?.value === token
}
