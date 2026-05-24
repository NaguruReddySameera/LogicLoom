import React, { useState, useEffect, useCallback, useRef } from "react";
import { Play, Send, RotateCcw, Loader2, CheckCircle2, XCircle, Terminal, ChevronLeft, Lightbulb, ChevronDown, ChevronUp } from "lucide-react";
import { base44 } from "@/api/client";
import { STARTER_TEMPLATES, CATEGORY_COLORS } from "./LOGIC_PROBLEMS";

const LANG_LABELS = { python: "Python 3", java: "Java", javascript: "JavaScript", cpp: "C++", c: "C" };

function normalize(s) {
  return (s || "").replace(/\r/g, "").trim();
}

export default function LogicEditor({ problem, isDark, onBack, onSolved }) {
  const [language, setLanguage] = useState("python");
  const [codeByLang, setCodeByLang] = useState({});
  const [customInput, setCustomInput] = useState("");
  const [runResult, setRunResult] = useState(null);
  const [submitResult, setSubmitResult] = useState(null);
  const [runLoading, setRunLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("testcase");
  const [showHint, setShowHint] = useState(false);
  const [hintIdx, setHintIdx] = useState(0);
  const [consoleHeight, setConsoleHeight] = useState(220);
  const resizing = useRef(false);

  // Set initial code when problem changes
  useEffect(() => {
    setCustomInput(problem.examples?.[0]?.input || "");
    setRunResult(null);
    setSubmitResult(null);
    setActiveTab("testcase");
    setShowHint(false);
    setHintIdx(0);
  }, [problem.id]);

  const code = codeByLang[`${problem.id}_${language}`] || STARTER_TEMPLATES[language](problem.title);

  const setCode = useCallback((val) => {
    setCodeByLang(prev => ({ ...prev, [`${problem.id}_${language}`]: val }));
  }, [problem.id, language]);

  const resetCode = () => {
    setCodeByLang(prev => {
      const next = { ...prev };
      delete next[`${problem.id}_${language}`];
      return next;
    });
    setRunResult(null);
    setSubmitResult(null);
  };

  const handleRun = async () => {
    if (runLoading || submitLoading) return;
    setRunLoading(true);
    setActiveTab("result");
    setRunResult(null);
    try {
      const res = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a precise code execution engine. Execute this ${LANG_LABELS[language]} code EXACTLY as a real interpreter would.

Problem: ${problem.title}
Code:
\`\`\`${language}
${code}
\`\`\`

stdin: ${customInput || "(empty)"}

RULES:
- Execute step by step
- Return ONLY the exact stdout output
- Include ALL newlines as \\n in the output field
- If runtime/compile error, set error field
- Do NOT add explanations, just the raw output

Return ONLY valid JSON (no markdown fences):
{"output":"<exact stdout>","error":"<error msg or empty>","success":true/false,"time_ms":<integer 1-500>}`,
        response_json_schema: {
          type: "object",
          properties: {
            output: { type: "string" },
            error: { type: "string" },
            success: { type: "boolean" },
            time_ms: { type: "number" }
          }
        }
      });
      setRunResult(res);
    } catch (e) {
      setRunResult({ output: "", error: String(e), success: false, time_ms: 0 });
    } finally {
      setRunLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (runLoading || submitLoading) return;
    setSubmitLoading(true);
    setActiveTab("submit");
    setSubmitResult(null);

    const testCases = problem.test_cases?.length > 0
      ? problem.test_cases
      : (problem.examples || []).map(e => ({ input: e.input, expected_output: e.output }));

    try {
      const res = await base44.integrations.Core.InvokeLLM({
        prompt: `You are an automated judge. Run this ${LANG_LABELS[language]} code on EACH test case.

Problem: "${problem.title}"
Description: ${problem.description}

Code:
\`\`\`${language}
${code}
\`\`\`

Test cases (run EACH independently):
${testCases.map((tc, i) => `Case ${i + 1}:\n  input: ${tc.input}\n  expected: ${tc.expected_output}`).join('\n')}

CRITICAL RULES:
- For each case, simulate running the code with that specific input
- Compare output after trim() — ignore leading/trailing whitespace
- Mark passed=true ONLY if normalize(output) === normalize(expected)
- Count exactly how many pass

Return ONLY valid JSON:
{
  "verdict": "Accepted" or "Wrong Answer" or "Runtime Error" or "Compilation Error",
  "passed": <integer>,
  "total": <integer>,
  "runtime_ms": <integer>,
  "memory_kb": <integer>,
  "testCases": [{"input":"","expected":"","output":"","passed":true/false,"error":""}]
}`,
        response_json_schema: {
          type: "object",
          properties: {
            verdict: { type: "string" },
            passed: { type: "number" },
            total: { type: "number" },
            runtime_ms: { type: "number" },
            memory_kb: { type: "number" },
            testCases: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  input: { type: "string" },
                  expected: { type: "string" },
                  output: { type: "string" },
                  passed: { type: "boolean" },
                  error: { type: "string" }
                }
              }
            }
          }
        }
      });

      // Normalize comparison on client side too
      if (res.testCases) {
        res.testCases = res.testCases.map(tc => ({
          ...tc,
          passed: normalize(tc.output) === normalize(tc.expected)
        }));
        res.passed = res.testCases.filter(tc => tc.passed).length;
        res.total = res.testCases.length;
        res.verdict = res.passed === res.total ? "Accepted" : "Wrong Answer";
      }

      setSubmitResult(res);
      if (res.verdict === "Accepted") onSolved?.(problem.id);

    } catch (e) {
      setSubmitResult({ verdict: "Runtime Error", passed: 0, total: testCases.length, testCases: [] });
    } finally {
      setSubmitLoading(false);
    }
  };

  // Resize console drag
  const startResize = (e) => {
    resizing.current = true;
    const startY = e.clientY;
    const startH = consoleHeight;
    const onMove = (ev) => {
      if (!resizing.current) return;
      const delta = startY - ev.clientY;
      setConsoleHeight(Math.max(120, Math.min(500, startH + delta)));
    };
    const onUp = () => { resizing.current = false; window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const bg = isDark ? "#1e1e2e" : "#ffffff";
  const border = isDark ? "#313244" : "#e2e8f0";
  const text = isDark ? "#cdd6f4" : "#1e293b";
  const subtext = isDark ? "#6c7086" : "#94a3b8";
  const panelBg = isDark ? "#181825" : "#f8fafc";
  const catColor = CATEGORY_COLORS[problem.category]?.bg || "bg-gray-100 text-gray-600";

  const isAccepted = submitResult?.verdict === "Accepted";

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 80px)" }}>
      {/* Top Bar */}
      <div className="flex items-center gap-3 pb-2 flex-shrink-0 flex-wrap">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-sm transition-colors"
          style={{ color: subtext }}
        >
          <ChevronLeft className="w-4 h-4" /> Problems
        </button>
        <span style={{ color: subtext }}>·</span>
        <span className="text-sm font-bold truncate" style={{ color: text }}>{problem.title}</span>
        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${catColor}`}>{problem.category}</span>
        <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">Easy</span>
      </div>

      {/* Main Split */}
      <div className="flex flex-col xl:flex-row gap-3 flex-1 min-h-0">
        {/* LEFT: Problem Panel */}
        <div
          className="xl:w-[42%] flex-shrink-0 rounded-2xl overflow-y-auto scrollbar-thin"
          style={{ background: isDark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.95)", border: `1px solid ${border}`, boxShadow: "0 4px 24px rgba(0,0,0,0.1)" }}
        >
          <div className="p-5 space-y-4">
            {/* Description */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: subtext }}>Description</h3>
              <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: text }}>{problem.description}</p>
            </div>

            {/* Input/Output Format */}
            {problem.input_format && (
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: subtext }}>Input Format</p>
                  <div className="text-sm rounded-lg p-3" style={{ background: isDark ? "rgba(255,255,255,0.06)" : "#f1f5f9", color: text }}>{problem.input_format}</div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: subtext }}>Output Format</p>
                  <div className="text-sm rounded-lg p-3" style={{ background: isDark ? "rgba(255,255,255,0.06)" : "#f1f5f9", color: text }}>{problem.output_format}</div>
                </div>
              </div>
            )}

            {/* Examples */}
            {problem.examples?.map((ex, i) => (
              <div key={i} className="rounded-xl overflow-hidden" style={{ border: `1px solid ${border}` }}>
                <div className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider" style={{ background: isDark ? "rgba(255,255,255,0.06)" : "#f1f5f9", color: subtext }}>
                  Example {i + 1}
                </div>
                <div className="p-3 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs mb-1 font-semibold" style={{ color: subtext }}>Input</p>
                    <pre className="text-xs p-2 rounded-lg font-mono bg-slate-900 text-green-400 whitespace-pre-wrap">{ex.input}</pre>
                  </div>
                  <div>
                    <p className="text-xs mb-1 font-semibold" style={{ color: subtext }}>Output</p>
                    <pre className="text-xs p-2 rounded-lg font-mono bg-slate-900 text-blue-300 whitespace-pre-wrap">{ex.output}</pre>
                  </div>
                </div>
                {ex.explanation && (
                  <div className="px-3 pb-3">
                    <p className="text-xs italic" style={{ color: subtext }}>💡 {ex.explanation}</p>
                  </div>
                )}
              </div>
            ))}

            {/* Constraints */}
            {problem.constraints && (
              <div className="rounded-xl p-3" style={{ background: isDark ? "rgba(251,191,36,0.08)" : "#fefce8", border: `1px solid ${isDark ? "rgba(251,191,36,0.2)" : "#fde68a"}` }}>
                <p className="text-xs font-bold uppercase tracking-wider mb-1 text-amber-500">Constraints</p>
                <p className="text-xs font-mono whitespace-pre-line" style={{ color: isDark ? "#fde68a" : "#92400e" }}>{problem.constraints}</p>
              </div>
            )}

            {/* Hints */}
            {problem.hints?.length > 0 && (
              <div>
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="flex items-center gap-2 text-xs font-semibold text-amber-500 hover:text-amber-400 transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  {showHint ? "Hide Hint" : "Show Hint"}
                  {showHint ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </button>
                {showHint && (
                  <div className="mt-2 space-y-2">
                    {problem.hints.slice(0, hintIdx + 1).map((h, i) => (
                      <div key={i} className="flex gap-2 p-2.5 rounded-lg text-xs" style={{ background: isDark ? "rgba(251,191,36,0.08)" : "#fffbeb", color: isDark ? "#fde68a" : "#92400e" }}>
                        <Lightbulb className="w-3 h-3 mt-0.5 flex-shrink-0 text-amber-400" />
                        {h}
                      </div>
                    ))}
                    {hintIdx < problem.hints.length - 1 && (
                      <button onClick={() => setHintIdx(i => i + 1)} className="text-xs text-amber-400 hover:text-amber-300 underline underline-offset-2">
                        Next Hint
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Editor Panel */}
        <div className="flex-1 flex flex-col rounded-2xl overflow-hidden min-h-[400px]" style={{ background: bg, border: `1px solid ${border}` }}>
          {/* Toolbar */}
          <div className="flex items-center justify-between px-3 py-2 border-b flex-shrink-0" style={{ background: panelBg, borderColor: border }}>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="text-xs rounded-lg px-3 py-1.5 outline-none border cursor-pointer"
              style={{ background: isDark ? "#313244" : "#ffffff", color: text, borderColor: border }}
            >
              {Object.entries(LANG_LABELS).map(([v, l]) => (
                <option key={v} value={v}>{l}</option>
              ))}
            </select>
            <div className="flex gap-2">
              <button
                onClick={resetCode}
                className="flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-lg font-medium transition-colors"
                style={{ color: subtext, background: "transparent" }}
                title="Reset code"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
              <button
                onClick={handleRun}
                disabled={runLoading || submitLoading}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors disabled:opacity-50"
              >
                {runLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3" />}
                Run
              </button>
              <button
                onClick={handleSubmit}
                disabled={runLoading || submitLoading}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors disabled:opacity-50"
              >
                {submitLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Send className="w-3 h-3" />}
                Submit
              </button>
            </div>
          </div>

          {/* Code Area */}
          <div className="flex-1 relative overflow-hidden">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="absolute inset-0 w-full h-full p-4 font-mono text-sm resize-none focus:outline-none leading-6"
              style={{ background: isDark ? "#1e1e2e" : "#ffffff", color: isDark ? "#cdd6f4" : "#1e293b" }}
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
            />
          </div>

          {/* Resize Handle */}
          <div
            className="h-1.5 cursor-ns-resize flex items-center justify-center hover:bg-blue-500/30 transition-colors flex-shrink-0"
            style={{ background: isDark ? "#313244" : "#e2e8f0" }}
            onMouseDown={startResize}
          >
            <div className="w-8 h-0.5 rounded-full" style={{ background: isDark ? "#45475a" : "#cbd5e1" }} />
          </div>

          {/* Console / Bottom Panel */}
          <div className="flex-shrink-0 flex flex-col overflow-hidden" style={{ height: consoleHeight, background: panelBg, borderTop: `1px solid ${border}` }}>
            {/* Tabs */}
            <div className="flex items-center border-b flex-shrink-0" style={{ borderColor: border }}>
              <Terminal className="w-3.5 h-3.5 ml-3 mr-1" style={{ color: subtext }} />
              {[
                { id: "testcase", label: "Test Case" },
                { id: "result", label: "Run Result" },
                { id: "submit", label: "Submission" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="px-4 py-2 text-xs font-semibold transition-colors border-b-2"
                  style={{
                    borderBottomColor: activeTab === tab.id ? "#3b82f6" : "transparent",
                    color: activeTab === tab.id ? "#3b82f6" : subtext,
                  }}
                >
                  {tab.label}
                  {tab.id === "result" && runLoading && <Loader2 className="inline w-2.5 h-2.5 ml-1 animate-spin" />}
                  {tab.id === "submit" && submitLoading && <Loader2 className="inline w-2.5 h-2.5 ml-1 animate-spin" />}
                </button>
              ))}
            </div>

            {/* Panel Content */}
            <div className="flex-1 overflow-y-auto p-3">
              {/* Test Case */}
              {activeTab === "testcase" && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: subtext }}>Custom Input</p>
                  <textarea
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    placeholder="Enter test input..."
                    className="w-full p-2 font-mono text-xs rounded-lg resize-none focus:outline-none"
                    style={{ background: isDark ? "#11111b" : "#f1f5f9", color: text, border: `1px solid ${border}` }}
                    rows={4}
                  />
                  <p className="text-xs" style={{ color: subtext }}>
                    Example: <code className="font-mono text-emerald-400">{problem.examples?.[0]?.input}</code>
                    {" → "}<code className="font-mono text-blue-400">{problem.examples?.[0]?.output}</code>
                  </p>
                </div>
              )}

              {/* Run Result */}
              {activeTab === "result" && (
                <div>
                  {runLoading && <div className="flex items-center gap-2 py-6 justify-center text-xs" style={{ color: subtext }}><Loader2 className="w-4 h-4 animate-spin text-emerald-500" /> Executing code...</div>}
                  {!runLoading && !runResult && <p className="text-xs text-center py-6" style={{ color: subtext }}>Press <span className="text-emerald-400 font-bold">Run</span> to execute your code</p>}
                  {!runLoading && runResult && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        {runResult.success
                          ? <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400"><CheckCircle2 className="w-3.5 h-3.5" /> Executed</span>
                          : <span className="flex items-center gap-1.5 text-xs font-semibold text-red-400"><XCircle className="w-3.5 h-3.5" /> Error</span>
                        }
                        {runResult.time_ms != null && <span className="text-xs ml-auto" style={{ color: subtext }}>{runResult.time_ms}ms</span>}
                      </div>
                      {runResult.output !== undefined && (
                        <div>
                          <p className="text-xs mb-1 font-semibold" style={{ color: subtext }}>Output</p>
                          <pre className="text-xs p-3 rounded-lg font-mono whitespace-pre-wrap bg-slate-900 text-emerald-300 border border-slate-700">{runResult.output || "(no output)"}</pre>
                        </div>
                      )}
                      {runResult.error && (
                        <div>
                          <p className="text-xs mb-1 font-semibold text-red-400">Error</p>
                          <pre className="text-xs p-3 rounded-lg font-mono whitespace-pre-wrap bg-red-950/40 text-red-300 border border-red-900/40">{runResult.error}</pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Submit Result */}
              {activeTab === "submit" && (
                <div className="space-y-3">
                  {submitLoading && <div className="flex items-center gap-2 py-6 justify-center text-xs" style={{ color: subtext }}><Loader2 className="w-4 h-4 animate-spin text-blue-500" /> Evaluating all test cases...</div>}
                  {!submitLoading && !submitResult && <p className="text-xs text-center py-6" style={{ color: subtext }}>Press <span className="text-blue-400 font-bold">Submit</span> to evaluate your solution</p>}
                  {!submitLoading && submitResult && (
                    <div className="space-y-3">
                      <div className={`flex items-center justify-between px-4 py-2.5 rounded-xl border ${isAccepted ? "bg-emerald-900/30 border-emerald-700/40" : "bg-red-900/30 border-red-700/40"}`}>
                        <div className="flex items-center gap-2">
                          {isAccepted ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-red-400" />}
                          <span className={`text-sm font-bold ${isAccepted ? "text-emerald-300" : "text-red-300"}`}>{submitResult.verdict}</span>
                        </div>
                        <div className="flex gap-3 text-xs" style={{ color: subtext }}>
                          <span>{submitResult.passed}/{submitResult.total} tests</span>
                          {submitResult.runtime_ms && <span>{submitResult.runtime_ms}ms</span>}
                        </div>
                      </div>
                      {submitResult.testCases?.length > 0 && (
                        <div className="overflow-x-auto rounded-lg border" style={{ borderColor: border }}>
                          <table className="w-full text-xs">
                            <thead>
                              <tr className="border-b" style={{ background: isDark ? "#11111b" : "#f8fafc", borderColor: border }}>
                                <th className="text-left px-3 py-2 font-semibold" style={{ color: subtext }}>#</th>
                                <th className="text-left px-3 py-2 font-semibold" style={{ color: subtext }}>Input</th>
                                <th className="text-left px-3 py-2 font-semibold" style={{ color: subtext }}>Expected</th>
                                <th className="text-left px-3 py-2 font-semibold" style={{ color: subtext }}>Got</th>
                                <th className="text-left px-3 py-2 font-semibold" style={{ color: subtext }}>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {submitResult.testCases.map((tc, i) => (
                                <tr key={i} className="border-b" style={{ background: tc.passed ? (isDark ? "rgba(16,185,129,0.05)" : "#f0fdf4") : (isDark ? "rgba(239,68,68,0.05)" : "#fef2f2"), borderColor: border }}>
                                  <td className="px-3 py-2 font-mono" style={{ color: subtext }}>{i + 1}</td>
                                  <td className="px-3 py-2 font-mono max-w-[80px] truncate" title={tc.input} style={{ color: text }}>{tc.input || "-"}</td>
                                  <td className="px-3 py-2 font-mono text-emerald-400 max-w-[80px] truncate" title={tc.expected}>{tc.expected || "-"}</td>
                                  <td className="px-3 py-2 font-mono max-w-[80px] truncate" title={tc.output || tc.error} style={{ color: text }}>{tc.output || tc.error || "-"}</td>
                                  <td className="px-3 py-2">{tc.passed ? <span className="text-emerald-400 font-bold">✓</span> : <span className="text-red-400 font-bold">✗</span>}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}