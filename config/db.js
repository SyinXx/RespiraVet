// config/db.js
const { MongoClient } = require("mongodb")
const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME || "respiravet";

if (!uri) {
  throw new Error("Missing MONGODB_URI environment variable");
}

let cachedClient = null;
let cachedDb = null;

async function connectDB() {
  if (cachedDb && cachedClient) {
    return { client: cachedClient, db: cachedDb };
  }

  const client = new MongoClient(uri);
  await client.connect();

  const db = client.db(dbName);
  cachedClient = client;
  cachedDb = db;

  return { client, db };
}

module.exports = { connectDB };