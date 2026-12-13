// Seeds all current static products into MongoDB (upsert by asin).
// Usage: MONGODB_URI="mongodb+srv://..." node scripts/seed-mongodb.mjs
import { readFileSync } from 'node:fs'
import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI
if (!uri) {
  console.error('MONGODB_URI env is missing. Set it first, do not hardcode it.')
  process.exit(1)
}

const source = readFileSync(new URL('../lib/products.ts', import.meta.url), 'utf8')
const match = source.match(/export const products:Product\[\]=(\[[\s\S]*?\])\nexport const categorySlug/)
if (!match) {
  console.error('Could not parse products from lib/products.ts')
  process.exit(1)
}
const products = JSON.parse(match[1])
console.log(`Found ${products.length} products to seed.`)

const client = new MongoClient(uri)
try {
  await client.connect()
  const col = client.db(process.env.MONGODB_DB || 'goodkind').collection('products')
  await col.createIndex({ asin: 1 }, { unique: true })
  let upserted = 0
  for (const p of products) {
    const res = await col.updateOne(
      { asin: p.asin },
      { $set: { ...p, benefit: p.description, whoFits: p.bestFor, updatedAt: new Date() } },
      { upsert: true },
    )
    if (res.upsertedCount || res.modifiedCount) upserted++
  }
  console.log(`Seed complete: ${upserted} inserted/updated, ${await col.countDocuments()} total in DB.`)
} finally {
  await client.close()
}
