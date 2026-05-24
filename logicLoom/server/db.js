import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI?.trim();
const dbName = process.env.MONGODB_DB || "logicloom";

if (!uri) {
  console.warn("[logicloom] MONGODB_URI is not set. Entity APIs will return empty data until configured.");
}

let client;
let db;
let connectError;

export function isDbConfigured() {
  return Boolean(uri);
}

export function getLastDbError() {
  return connectError;
}

export async function getDb() {
  if (!uri) {
    const err = new Error("MONGODB_URI missing");
    err.code = "NO_URI";
    err.name = "ConfigError";
    throw err;
  }
  if (!client) {
    connectError = null;
    client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 15_000,
      connectTimeoutMS: 15_000,
    });
    try {
      await client.connect();
      db = client.db(dbName);
      console.log(`[logicloom] MongoDB connected: ${dbName}`);
    } catch (e) {
      connectError = e;
      client = undefined;
      db = undefined;
      console.error("[logicloom] MongoDB connection failed:", e.message);
      throw e;
    }
  }
  return db;
}

/** Reset client after a failed connection so the next call can retry. */
export async function resetDbClient() {
  if (client) {
    try {
      await client.close();
    } catch {
      /* ignore */
    }
  }
  client = undefined;
  db = undefined;
}

export async function closeDb() {
  if (client) await client.close();
  client = undefined;
  db = undefined;
}

export function isTransientMongoError(err) {
  if (!err) return false;
  const name = err.name || "";
  const code = err.code;
  return (
    name === "MongoServerSelectionError" ||
    name === "MongoNetworkError" ||
    name === "MongoTimeoutError" ||
    code === "NO_URI" ||
    code === "ENOTFOUND" ||
    code === "ECONNREFUSED" ||
    /MONGODB_URI|authentication failed|bad auth/i.test(String(err.message))
  );
}
