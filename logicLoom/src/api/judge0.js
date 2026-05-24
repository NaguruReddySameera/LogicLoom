// Judge0 CE Public API
const JUDGE0_BASE = "https://judge0-ce.p.rapidapi.com";

const RAPIDAPI_KEY = ""; // Leave empty to use fallback LLM execution

export const LANGUAGE_IDS = {
  java: 62,
  python: 71,
  c: 50,
  cpp: 54,
  javascript: 63,
};

export const LANGUAGE_NAMES = {
  java: "Java (OpenJDK 13.0.1)",
  python: "Python (3.8.1)",
  c: "C (GCC 9.2.0)",
  cpp: "C++ (GCC 9.2.0)",
  javascript: "JavaScript (Node.js 12.14.0)",
};

export async function submitCode(source_code, language, stdin = "") {
  const language_id = LANGUAGE_IDS[language];

  // If no RapidAPI key, return null to trigger LLM fallback
  if (!RAPIDAPI_KEY) return null;

  const response = await fetch(`${JUDGE0_BASE}/submissions?base64_encoded=false&wait=false`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-RapidAPI-Key": RAPIDAPI_KEY,
      "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
    },
    body: JSON.stringify({ source_code, language_id, stdin }),
  });

  if (!response.ok) return null;
  const data = await response.json();
  return data.token;
}

export async function getResult(token) {
  if (!RAPIDAPI_KEY) return null;

  const response = await fetch(
    `${JUDGE0_BASE}/submissions/${token}?base64_encoded=false&fields=status,stdout,stderr,compile_output,time,memory`,
    {
      headers: {
        "X-RapidAPI-Key": RAPIDAPI_KEY,
        "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
      },
    }
  );

  if (!response.ok) return null;
  return response.json();
}

export async function pollResult(token, maxAttempts = 10) {
  for (let i = 0; i < maxAttempts; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    const result = await getResult(token);
    if (!result) return null;
    // Status IDs: 1=In Queue, 2=Processing, 3=Accepted, etc.
    if (result.status?.id > 2) return result;
  }
  return null;
}