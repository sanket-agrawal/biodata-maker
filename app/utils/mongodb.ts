import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || '';

function isConfiguredUri(value: string): boolean {
  if (!value) return false;
  if (value.includes('cluster0.xxx.mongodb.net') || value.includes('<username>')) {
    return false;
  }
  return true;
}

const globalWithMongo = global as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient | null>;
};

export async function getMongoClient(): Promise<MongoClient | null> {
  if (!isConfiguredUri(uri)) {
    return null;
  }

  try {
    if (process.env.NODE_ENV === 'development') {
      if (!globalWithMongo._mongoClientPromise) {
        const client = new MongoClient(uri);
        globalWithMongo._mongoClientPromise = client.connect().catch((err) => {
          console.error('[MongoDB] Connection failed:', err);
          globalWithMongo._mongoClientPromise = undefined;
          return null;
        });
      }
      return await globalWithMongo._mongoClientPromise;
    }

    if (!globalWithMongo._mongoClientPromise) {
      const client = new MongoClient(uri);
      globalWithMongo._mongoClientPromise = client.connect().catch((err) => {
        console.error('[MongoDB] Connection failed:', err);
        globalWithMongo._mongoClientPromise = undefined;
        return null;
      });
    }
    return await globalWithMongo._mongoClientPromise;
  } catch (err) {
    console.error('[MongoDB] Unexpected error:', err);
    return null;
  }
}
