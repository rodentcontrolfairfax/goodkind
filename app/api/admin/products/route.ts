import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/admin-auth'
import { getMongoDb, isMongoConfigured } from '@/lib/mongodb'

export const dynamic = 'force-dynamic'

async function guard() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (!isMongoConfigured()) return NextResponse.json({ error: 'Database not connected yet. Set MONGODB_URI.' }, { status: 503 })
  const db = await getMongoDb()
  if (!db) return NextResponse.json({ error: 'Database connection failed.' }, { status: 503 })
  return db.collection('products')
}

export async function GET() {
  const col = await guard()
  if (col instanceof NextResponse) return col
  const products = await col.find({}).sort({ category: 1, name: 1 }).toArray()
  return NextResponse.json({ products: products.map(({ _id, ...p }) => p) })
}

export async function POST(req: Request) {
  const col = await guard()
  if (col instanceof NextResponse) return col
  const body = await req.json().catch(() => null)
  if (!body?.asin || !body?.name) return NextResponse.json({ error: 'asin and name required' }, { status: 400 })
  const doc = { ...body, id: body.asin, affiliateUrl: `https://www.amazon.com/dp/${body.asin}/?tag=salonblowouta-20`, status: body.status || 'Published', updatedAt: new Date() }
  await col.updateOne({ asin: body.asin }, { $set: doc }, { upsert: true })
  return NextResponse.json({ ok: true })
}

export async function PUT(req: Request) {
  return POST(req)
}

export async function DELETE(req: Request) {
  const col = await guard()
  if (col instanceof NextResponse) return col
  const { asin } = await req.json().catch(() => ({ asin: '' }))
  if (!asin) return NextResponse.json({ error: 'asin required' }, { status: 400 })
  await col.deleteOne({ asin })
  return NextResponse.json({ ok: true })
}
