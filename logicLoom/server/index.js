import "./load-env.js";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";
import express from "express";
import session from "express-session";
import multer from "multer";
import { OAuth2Client } from "google-auth-library";
import { commitUserSession } from "./authSession.js";
import { closeDb, getDb, isDbConfigured, isTransientMongoError, resetDbClient } from "./db.js";
import {
  createLocalUser,
  ensureUserIndexes,
  upsertGoogleUser,
  verifyLocalLogin,
} from "./users.js";
import {
  createEntity,
  filterEntity,
  getEntity,
  listEntity,
  updateEntity,
} from "./entities.js";
import { invokeLLM } from "./llm.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, "..");
const uploadDir = path.join(rootDir, "server", "uploads");

const app = express();
const upload = multer({ dest: uploadDir });

app.disable("x-powered-by");

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(
  session({
    name: "logicloom.sid",
    secret: process.env.SESSION_SECRET || "dev-change-me",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    },
  })
);

app.use("/uploads", express.static(uploadDir));

app.get("/api/health", async (_req, res) => {
  if (!isDbConfigured()) {
    return res.status(503).json({ ok: false, error: "MONGODB_URI not set" });
  }
  try {
    await getDb();
    res.json({ ok: true, db: process.env.MONGODB_DB || "logicloom" });
  } catch (e) {
    res.status(503).json({ ok: false, error: e.message });
  }
});

app.post("/api/auth/register", async (req, res) => {
  if (!isDbConfigured()) {
    return res.status(503).json({ error: "Database not configured", code: "DB_OFFLINE" });
  }
  try {
    const { email, password, full_name, mobile, gender } = req.body || {};
    const user = await createLocalUser({ email, password, full_name, mobile, gender });
    await commitUserSession(req, res, user);
  } catch (e) {
    if (res.headersSent) return;
    if (e.statusCode) {
      return res.status(e.statusCode).json({ error: e.message });
    }
    if (e.code === 11000 || e.errorResponse?.code === 11000) {
      return res.status(409).json({ error: "That email is already registered." });
    }
    if (isTransientMongoError(e)) {
      resetDbClient().catch(() => {});
      return res.status(503).json({ error: "Database unavailable", code: "DB_OFFLINE" });
    }
    console.error("[logicloom] register:", e);
    res.status(500).json({ error: e.message || "Registration failed" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  if (!isDbConfigured()) {
    return res.status(503).json({ error: "Database not configured", code: "DB_OFFLINE" });
  }
  try {
    const { email, password } = req.body || {};
    const user = await verifyLocalLogin(email, password);
    await commitUserSession(req, res, user);
  } catch (e) {
    if (res.headersSent) return;
    if (e.statusCode) {
      return res.status(e.statusCode).json({ error: e.message });
    }
    if (isTransientMongoError(e)) {
      resetDbClient().catch(() => {});
      return res.status(503).json({ error: "Database unavailable", code: "DB_OFFLINE" });
    }
    console.error("[logicloom] login:", e);
    res.status(500).json({ error: e.message });
  }
});

app.post("/api/auth/google", async (req, res) => {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  if (!clientId) {
    return res.status(503).json({ error: "Google sign-in not configured" });
  }
  if (!isDbConfigured()) {
    return res.status(503).json({ error: "Database not configured", code: "DB_OFFLINE" });
  }
  const { credential } = req.body || {};
  if (!credential || typeof credential !== "string") {
    return res.status(400).json({ error: "credential required" });
  }
  try {
    const gclient = new OAuth2Client(clientId);
    const ticket = await gclient.verifyIdToken({
      idToken: credential,
      audience: clientId,
    });
    const p = ticket.getPayload();
    if (!p?.email) {
      return res.status(400).json({ error: "Google token missing email" });
    }
    const user = await upsertGoogleUser({
      googleId: p.sub,
      email: p.email,
      full_name: p.name || "",
      picture: p.picture || "",
    });
    await commitUserSession(req, res, user);
  } catch (e) {
    if (res.headersSent) return;
    console.warn("[logicloom] Google auth:", e.message);
    return res.status(401).json({ error: "Google sign-in failed" });
  }
});

app.post("/api/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("logicloom.sid", { path: "/" });
    res.json({ ok: true });
  });
});

app.get("/api/auth/me", (req, res) => {
  res.json({ user: req.session.user || null });
});

function handleEntityReadError(res, e, empty) {
  console.error("[logicloom] entity read error:", e.message);
  if (isTransientMongoError(e)) {
    resetDbClient().catch(() => {});
    res.set("X-LogicLoom-DB", "unavailable");
    return res.json(empty);
  }
  return res.status(500).json({ error: e.message });
}

/** Base44-style entity API */
app.get("/api/entities/:name/list", async (req, res) => {
  try {
    const sort = req.query.sort || "-created_at";
    const limit = req.query.limit;
    const skip = req.query.skip;
    const rows = await listEntity(req.params.name, sort, limit, skip);
    res.json(rows);
  } catch (e) {
    if (e.statusCode) {
      return res.status(e.statusCode).json({ error: e.message });
    }
    return handleEntityReadError(res, e, []);
  }
});

app.post("/api/entities/:name/filter", async (req, res) => {
  try {
    const { filter, sort, limit, skip } = req.body || {};
    const rows = await filterEntity(
      req.params.name,
      filter || {},
      sort || "-created_at",
      limit,
      skip
    );
    res.json(rows);
  } catch (e) {
    if (e.statusCode) {
      return res.status(e.statusCode).json({ error: e.message });
    }
    return handleEntityReadError(res, e, []);
  }
});

app.post("/api/entities/:name", async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.session.user?.email && !body.created_by && !body.user_email) {
      if (req.params.name === "Submission") body.created_by = req.session.user.email;
    }
    const row = await createEntity(req.params.name, body);
    res.status(201).json(row);
  } catch (e) {
    if (e.statusCode) {
      return res.status(e.statusCode).json({ error: e.message });
    }
    if (isTransientMongoError(e)) {
      resetDbClient().catch(() => {});
      return res.status(503).json({ error: "Database unavailable", code: "DB_OFFLINE" });
    }
    console.error("[logicloom] entity create:", e);
    res.status(500).json({ error: e.message });
  }
});

app.patch("/api/entities/:name/:id", async (req, res) => {
  try {
    const row = await updateEntity(req.params.name, req.params.id, req.body || {});
    res.json(row);
  } catch (e) {
    if (e.statusCode) {
      return res.status(e.statusCode).json({ error: e.message });
    }
    if (isTransientMongoError(e)) {
      resetDbClient().catch(() => {});
      return res.status(503).json({ error: "Database unavailable", code: "DB_OFFLINE" });
    }
    res.status(500).json({ error: e.message });
  }
});

app.get("/api/entities/:name/:id", async (req, res) => {
  try {
    const row = await getEntity(req.params.name, req.params.id);
    res.json(row);
  } catch (e) {
    if (e.statusCode) {
      return res.status(e.statusCode).json({ error: e.message });
    }
    res.status(500).json({ error: e.message });
  }
});

app.post("/api/integrations/core/invoke-llm", async (req, res) => {
  try {
    const out = await invokeLLM(req.body || {});
    res.json(out);
  } catch (e) {
    const code = e.statusCode;
    if (typeof code === "number" && code >= 400 && code < 600) {
      return res.status(code).json({
        error: e.message || "OpenAI error",
        ...(e.code ? { code: e.code } : {}),
      });
    }
    console.error("[logicloom] invoke-llm:", e);
    res.status(500).json({ error: e.message || "LLM request failed" });
  }
});

app.post("/api/integrations/core/upload-file", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "file required" });
  const file_url = `/uploads/${req.file.filename}`;
  res.json({ file_url });
});

const port = Number(process.env.PORT) || 3001;
app.listen(port, async () => {
  console.log(`[logicloom] API http://localhost:${port}`);
  if (!isDbConfigured()) {
    console.warn("[logicloom] Set MONGODB_URI in .env (see .env.example). List/filter will return [] until connected.");
  } else {
    try {
      await getDb();
      await ensureUserIndexes();
    } catch (e) {
      console.error("[logicloom] DB init:", e.message);
    }
  }
});

process.on("SIGINT", async () => {
  await closeDb();
  process.exit(0);
});
