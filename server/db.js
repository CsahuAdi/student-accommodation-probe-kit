import { MongoClient } from 'mongodb';

let cachedClient = null;
let cachedDb = null;

export async function getResponsesCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return null;
  }

  if (!cachedClient || !cachedDb) {
    const client = new MongoClient(uri);
    try {
      await client.connect();
      const dbName = process.env.MONGODB_DB || 'room_hunt_probe';
      cachedClient = client;
      cachedDb = client.db(dbName);
    } catch (err) {
      cachedClient = null;
      cachedDb = null;
      await client.close().catch(() => {});
      throw err;
    }
  }

  return cachedDb.collection('responses');
}
