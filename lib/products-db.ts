import { products as staticProducts, type Product } from '@/lib/products'
import { getMongoDb } from '@/lib/mongodb'

export type DbProduct = Product & {
  benefit?: string
  whoFits?: string
  whoSkip?: string
  howToUse?: string
}

function mapDoc(doc: Record<string, unknown>): DbProduct {
  const asin = String(doc.asin || doc.id || '')
  return {
    id: asin,
    asin,
    slug: String(doc.slug || asin.toLowerCase()),
    name: String(doc.name || ''),
    brand: String(doc.brand || ''),
    category: String(doc.category || 'Serums'),
    bestFor: String(doc.whoFits || doc.bestFor || ''),
    keyword: String(doc.keyword || doc.name || ''),
    description: String(doc.benefit || doc.description || ''),
    image: String(doc.image || ''),
    affiliateUrl:
      String(doc.affiliateUrl || '') ||
      `https://www.amazon.com/dp/${asin}/?tag=salonblowouta-20`,
    status: doc.status === 'Draft' ? 'Draft' : 'Published',
    featured: Boolean(doc.featured),
    benefit: doc.benefit ? String(doc.benefit) : undefined,
    whoFits: doc.whoFits ? String(doc.whoFits) : undefined,
    whoSkip: doc.whoSkip ? String(doc.whoSkip) : undefined,
    howToUse: doc.howToUse ? String(doc.howToUse) : undefined,
  }
}

/** Products from MongoDB when configured, otherwise the static fallback data. */
export async function getProducts(): Promise<DbProduct[]> {
  const db = await getMongoDb()
  if (!db) return staticProducts
  try {
    const docs = await db.collection('products').find({}).toArray()
    if (!docs.length) return staticProducts
    return docs.map((d) => mapDoc(d as Record<string, unknown>))
  } catch {
    return staticProducts
  }
}
