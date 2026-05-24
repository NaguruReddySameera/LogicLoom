import { ObjectId } from "mongodb";
import { getDb } from "./db.js";

/** Collection names match Base44 entity names */
export const ENTITY_NAMES = [
  "AIInterview",
  "Badge",
  "Contest",
  "Course",
  "Discussion",
  "Problem",
  "Submission",
  "UserBadge",
  "UserProgress",
];

function assertEntity(name) {
  if (!ENTITY_NAMES.includes(name)) {
    const err = new Error(`Unknown entity: ${name}`);
    err.statusCode = 400;
    throw err;
  }
}

export function serialize(doc) {
  if (!doc) return doc;
  const o = { ...doc };
  if (o._id) {
    o.id = o._id.toString();
    delete o._id;
  }
  return o;
}

function parseSort(sortStr) {
  if (!sortStr || typeof sortStr !== "string") return { created_at: -1 };
  const desc = sortStr.startsWith("-");
  let field = desc ? sortStr.slice(1) : sortStr;
  if (field === "created_date") field = "created_at";
  return { [field]: desc ? -1 : 1 };
}

export async function listEntity(name, sortStr, limit = 100, skip = 0) {
  assertEntity(name);
  const db = await getDb();
  const col = db.collection(name);
  const sort = parseSort(sortStr);
  const lim = Math.min(Number(limit) || 100, 500);
  const sk = Number(skip) || 0;
  const cursor = col.find({}).sort(sort).skip(sk).limit(lim);
  const docs = await cursor.toArray();
  return docs.map(serialize);
}

export async function filterEntity(name, filter, sortStr, limit = 100, skip = 0) {
  assertEntity(name);
  const db = await getDb();
  const col = db.collection(name);
  const sort = parseSort(sortStr);
  const lim = Math.min(Number(limit) || 100, 500);
  const sk = Number(skip) || 0;
  const docs = await col.find(filter || {}).sort(sort).skip(sk).limit(lim).toArray();
  return docs.map(serialize);
}

export async function createEntity(name, body) {
  assertEntity(name);
  const db = await getDb();
  const col = db.collection(name);
  const now = new Date();
  const doc = {
    ...body,
    created_at: now,
    updated_at: now,
  };
  if (doc.id) delete doc.id;
  const r = await col.insertOne(doc);
  const inserted = await col.findOne({ _id: r.insertedId });
  return serialize(inserted);
}

export async function updateEntity(name, id, patch) {
  assertEntity(name);
  const db = await getDb();
  const col = db.collection(name);
  let oid;
  try {
    oid = new ObjectId(id);
  } catch {
    const err = new Error("Invalid id");
    err.statusCode = 400;
    throw err;
  }
  const { id: _drop, _id: __drop, ...rest } = patch || {};
  const update = { $set: { ...rest, updated_at: new Date() } };
  const doc = await col.findOneAndUpdate({ _id: oid }, update, { returnDocument: "after" });
  if (!doc) {
    const err = new Error("Not found");
    err.statusCode = 404;
    throw err;
  }
  return serialize(doc);
}

export async function getEntity(name, id) {
  assertEntity(name);
  const db = await getDb();
  const col = db.collection(name);
  let oid;
  try {
    oid = new ObjectId(id);
  } catch {
    const err = new Error("Invalid id");
    err.statusCode = 400;
    throw err;
  }
  const doc = await col.findOne({ _id: oid });
  if (!doc) {
    const err = new Error("Not found");
    err.statusCode = 404;
    throw err;
  }
  return serialize(doc);
}
