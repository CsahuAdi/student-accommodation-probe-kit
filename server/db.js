import { MongoClient } from 'mongodb';

let cachedClient = null;
let cachedDb = null;

export async function getResponsesCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return null;
  }

  if (!cachedClient) {
    cachedClient = new MongoClient(uri);
    await cachedClient.connect();
    const dbName = process.env.MONGODB_DB || 'room_hunt_probe';
    cachedDb = cachedClient.db(dbName);
  }

  return cachedDb.collection('responses');
}
