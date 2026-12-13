import { NextResponse } from 'next/server'
import { ADMIN_COOKIE, adminToken, checkPassword } from '@/lib/admin-auth'
import { isMongoConfigured } from '@/lib/mongodb'

export const dynamic = 'force-dynamic'

export async function GET() {
  return NextResponse.json({ dbConfigured: isMongoConfigured(), passwordSet: Boolean(process.env.ADMIN_PASSWORD) })
}

export async function POST(req: Request) {
  const { password } = await req.json().catch(() => ({ password: '' }))
  if (!process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'ADMIN_PASSWORD env is not set yet.' }, { status: 503 })
  }
  if (!checkPassword(String(password || ''))) {
    return NextResponse.json({ error: 'Wrong password.' }, { status: 401 })
  }
  const res = NextResponse.json({ ok: true })
  res.cookies.set(ADMIN_COOKIE, adminToken()!, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 12,
  })
  return res
}
