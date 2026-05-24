/**
 * Load .env from repo root (parent of server/). Ensures OPENAI_API_KEY and DB
 * vars work even when `node server/index.js` is run with cwd !== project root.
 */
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// override: true — if the shell set OPENAI_API_KEY="" (empty), still take the value from .env
const result = dotenv.config({
  path: path.join(__dirname, "..", ".env"),
  override: true,
});
if (result.error && process.env.NODE_ENV !== "test") {
  console.warn("[logicloom] Could not load .env from project root:", result.error.message);
}
const _k = (process.env.OPENAI_API_KEY || "").replace(/^\uFEFF/, "").trim();
if (!_k) {
  console.warn(
    "[logicloom] OPENAI_API_KEY not set — /api/integrations/core/invoke-llm returns 503 until configured. For offline mocks: ALLOW_LLM_MOCK=true"
  );
}
