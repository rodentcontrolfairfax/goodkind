import { MongoClient, type Db } from 'mongodb'

let cached: Promise<MongoClient> | null = null

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI)
}

export async function getMongoDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI
  if (!uri) return null
  try {
    if (!cached) {
      const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 })
      cached = client.connect()
    }
    const client = await cached
    return client.db(process.env.MONGODB_DB || 'goodkind')
  } catch {
    cached = null
    return null
  }
}
