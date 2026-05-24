import bcrypt from "bcryptjs";
import { getDb } from "./db.js";

const COL = "app_users";

const GENDER_VALUES = new Set(["", "male", "female", "other", "prefer_not_to_say"]);

function sessionUserFromDoc(doc) {
  if (!doc) return null;
  const googleId = doc.googleId;
  return {
    email: doc.email,
    full_name: doc.full_name || doc.email.split("@")[0],
    mobile: doc.mobile || "",
    gender: doc.gender || "",
    auth_provider: typeof googleId === "string" && googleId ? "google" : "local",
  };
}

export async function ensureUserIndexes() {
  const db = await getDb();
  const c = db.collection(COL);
  await c.updateMany({ googleId: null }, { $unset: { googleId: "" } });
  try {
    await c.createIndex({ email: 1 }, { unique: true });
  } catch (e) {
    console.warn("[logicloom] app_users email index:", e.message);
  }
  try {
    await c.dropIndex("googleId_1");
  } catch {
    /* no prior index */
  }
  try {
    await c.createIndex(
      { googleId: 1 },
      { unique: true, partialFilterExpression: { googleId: { $type: "string" } } }
    );
  } catch (e) {
    console.warn("[logicloom] app_users googleId partial index:", e.message);
    try {
      await c.createIndex({ googleId: 1 }, { unique: true, sparse: true });
    } catch (e2) {
      console.warn("[logicloom] app_users googleId sparse index:", e2.message);
    }
  }
}

export async function findUserByEmail(email) {
  const db = await getDb();
  return db.collection(COL).findOne({ email: email.trim().toLowerCase() });
}

export async function createLocalUser({ email, password, full_name, mobile, gender }) {
  const db = await getDb();
  const normalized = email.trim().toLowerCase();
  if (!normalized.includes("@")) {
    const e = new Error("Invalid email");
    e.statusCode = 400;
    throw e;
  }
  if (typeof password !== "string" || password.length < 8) {
    const e = new Error("Password must be at least 8 characters");
    e.statusCode = 400;
    throw e;
  }
  const name = (full_name || "").trim();
  if (!name) {
    const e = new Error("Full name is required");
    e.statusCode = 400;
    throw e;
  }
  const g = GENDER_VALUES.has(gender || "") ? gender || "" : "";
  const existing = await db.collection(COL).findOne({ email: normalized });
  if (existing) {
    const e = new Error("Email already registered");
    e.statusCode = 409;
    throw e;
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const now = new Date();
  const doc = {
    email: normalized,
    passwordHash,
    full_name: name,
    mobile: (mobile || "").trim(),
    gender: g,
    created_at: now,
    updated_at: now,
  };
  await db.collection(COL).insertOne(doc);
  return sessionUserFromDoc(doc);
}

export async function verifyLocalLogin(email, password) {
  if (!email || typeof password !== "string") {
    const e = new Error("Email and password required");
    e.statusCode = 400;
    throw e;
  }
  const user = await findUserByEmail(email);
  if (!user?.passwordHash) {
    const e = new Error("Invalid email or password");
    e.statusCode = 401;
    throw e;
  }
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    const e = new Error("Invalid email or password");
    e.statusCode = 401;
    throw e;
  }
  return sessionUserFromDoc(user);
}

export async function upsertGoogleUser({ googleId, email, full_name, picture }) {
  const db = await getDb();
  const normalized = (email || "").trim().toLowerCase();
  if (!normalized.includes("@")) {
    const e = new Error("Google account has no email");
    e.statusCode = 400;
    throw e;
  }
  const col = db.collection(COL);
  const now = new Date();
  let user = await col.findOne({ googleId });
  if (!user) {
    user = await col.findOne({ email: normalized });
  }
  const displayName = (full_name || "").trim() || normalized.split("@")[0];
  if (user) {
    await col.updateOne(
      { _id: user._id },
      {
        $set: {
          googleId,
          full_name: displayName || user.full_name,
          updated_at: now,
          ...(picture ? { picture } : {}),
        },
      }
    );
    user = await col.findOne({ _id: user._id });
  } else {
    await col.insertOne({
      email: normalized,
      passwordHash: null,
      full_name: displayName,
      mobile: "",
      gender: "",
      googleId,
      picture: picture || "",
      created_at: now,
      updated_at: now,
    });
    user = await col.findOne({ email: normalized });
  }
  return sessionUserFromDoc(user);
}
