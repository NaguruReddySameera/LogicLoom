import dotenv from "dotenv";
import { OpenAI, APIError } from "openai";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ENV_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", ".env");

function normalizeApiKey(raw) {
  if (raw == null || typeof raw !== "string") return "";
  let k = raw.replace(/^\uFEFF/, "").trim();
  if ((k.startsWith('"') && k.endsWith('"')) || (k.startsWith("'") && k.endsWith("'"))) {
    k = k.slice(1, -1).trim();
  }
  return k;
}

function loadEnvAndGetOpenAIKey() {
  dotenv.config({ path: ENV_FILE, override: true });
  return (
    normalizeApiKey(process.env.OPENAI_API_KEY) ||
    normalizeApiKey(process.env.OPENAI_KEY) ||
    ""
  );
}

function parseModelJsonContent(text) {
  if (!text || typeof text !== "string") return null;
  let s = text.trim();
  s = s.replace(/^```(?:json)?\s*/i, "").replace(/\s*```\s*$/i, "").trim();
  try {
    return JSON.parse(s);
  } catch {
    const start = s.indexOf("{");
    const end = s.lastIndexOf("}");
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(s.slice(start, end + 1));
      } catch {
        /* ignore */
      }
    }
    return null;
  }
}

function mapOpenAIError(err) {
  if (err instanceof APIError) {
    const inner = err.error;
    const msg =
      (typeof inner === "object" &&
        inner !== null &&
        "message" in inner &&
        typeof inner.message === "string" &&
        inner.message) ||
      err.message ||
      "OpenAI request failed";
    const e = new Error(msg);
    e.statusCode = typeof err.status === "number" ? err.status : 502;
    return e;
  }
  return err;
}

/**
 * Calls OpenAI Chat Completions when OPENAI_API_KEY is set.
 * Without a key: throws 503 unless ALLOW_LLM_MOCK=true (offline dev).
 */
export async function invokeLLM({ prompt, response_json_schema }) {
  const key = loadEnvAndGetOpenAIKey();
  const model = (process.env.OPENAI_MODEL || "gpt-4o-mini").trim();
  const maxTokensRaw = Number(process.env.OPENAI_MAX_TOKENS);
  const max_tokens = Number.isFinite(maxTokensRaw)
    ? Math.min(Math.max(maxTokensRaw, 256), 16_384)
    : 4096;

  if (!key) {
    if (process.env.ALLOW_LLM_MOCK === "true") {
      return mockFromSchema(prompt, response_json_schema);
    }
    const err = new Error(
      "OpenAI is not configured. Add OPENAI_API_KEY to the project .env (OpenAI key starting with sk- or sk-proj-), save the file, then restart the API: npm run server or npm run dev."
    );
    err.statusCode = 503;
    err.code = "OPENAI_NOT_CONFIGURED";
    throw err;
  }

  try {
    const openai = new OpenAI({
      apiKey: key,
      baseURL: process.env.OPENAI_BASE_URL?.trim() || undefined,
      organization: process.env.OPENAI_ORG_ID?.trim() || undefined,
      project: process.env.OPENAI_PROJECT_ID?.trim() || undefined,
      maxRetries: 2,
      timeout: 120_000,
    });

    const completion = await openai.chat.completions.create({
      model,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      max_tokens,
      ...(response_json_schema ? { response_format: { type: "json_object" } } : {}),
    });

    const text = completion.choices?.[0]?.message?.content || "{}";
    const parsed = parseModelJsonContent(text);
    if (parsed && typeof parsed === "object") {
      return parsed;
    }
    return { raw: text };
  } catch (err) {
    throw mapOpenAIError(err);
  }
}

function mockFromSchema(prompt, schema) {
  const p = (prompt || "").toLowerCase();
  const props = schema?.properties || {};

  if (props.questions && p.includes("interview")) {
    return {
      questions: [
        { question: "Explain time complexity of binary search.", expected_concepts: "O(log n), divide and conquer" },
        { question: "What is a hash collision and how do you handle it?", expected_concepts: "chaining, open addressing" },
      ],
    };
  }

  if (props.feedback !== undefined && props.score !== undefined) {
    return { feedback: "Solid answer; add more detail on edge cases.", score: 7 };
  }

  if (props.overall_score !== undefined) {
    return {
      overall_score: 7,
      strengths: ["Clear communication", "Good structure"],
      weaknesses: ["Depth on optimizations"],
      recommended_topics: ["System design basics"],
      summary: "Good overall performance with room to deepen technical detail.",
    };
  }

  if (props.success !== undefined && props.output !== undefined) {
    return { output: "(mock run — set OPENAI_API_KEY for real execution)\n", error: "", success: true, time_ms: 0 };
  }

  if (props.verdict !== undefined) {
    return {
      verdict: "Accepted",
      passed: 3,
      total: 3,
      runtime_ms: 42,
      memory_kb: 1024,
      testCases: [],
    };
  }

  if (props.input !== undefined && props.output !== undefined) {
    return { input: "mock", output: "ok", passed: true };
  }

  return { result: "Mock LLM response (set OPENAI_API_KEY on the server for real answers)." };
}
