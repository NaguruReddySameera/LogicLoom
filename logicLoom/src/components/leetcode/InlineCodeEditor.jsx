import React, { useState, useEffect } from "react";
import { Play, Send, RotateCcw, Loader2, CheckCircle2, XCircle, Terminal, Clock } from "lucide-react";
import { base44 } from "@/api/client";

const LANG_LABELS = { python: "Python 3", javascript: "JavaScript", java: "Java", cpp: "C++" };

const DEFAULT_TEMPLATES = {
  python: `# Write your solution here\ndef solve():\n    pass\n\nsolve()`,
  javascript: `// Write your solution here\nfunction solve() {\n    \n}\n\nsolve();`,
  java: `class Solution {\n    public static void main(String[] args) {\n        // Write your solution here\n    }\n}`,
  cpp: `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Write your solution here\n    return 0;\n}`,
};

export default function InlineCodeEditor({ problem, isDark }) {
  const [lang, setLang] = useState("python");
  const [code, setCode] = useState("");
  const [activeTab, setActiveTab] = useState("testcase");
  const [customInput, setCustomInput] = useState("");
  const [runResult, setRunResult] = useState(null);
  const [submitResult, setSubmitResult] = useState(null);
  const [runLoading, setRunLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    if (!problem) return;
    const starter = problem.starterCode?.[lang] || DEFAULT_TEMPLATES[lang];
    setCode(starter);
    setCustomInput(problem.sampleTestCases?.[0]?.input || "");
    setRunResult(null);
    setSubmitResult(null);
    setActiveTab("testcase");
  }, [problem?.id, lang]);

  const handleRun = async () => {
    if (runLoading || submitLoading) return;
    setRunLoading(true);
    setActiveTab("result");
    setRunResult(null);
    try {
      const sampleCases = problem?.sampleTestCases || [];
      const res = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a precise code execution engine. Execute this ${LANG_LABELS[lang]} code on ONLY the sample test cases and return results.

Problem: ${problem?.title}
Language: ${LANG_LABELS[lang]}

Code:
\`\`\`${lang}
${code}
\`\`\`

Sample test cases (RUN ONLY THESE - these are visible to user):
${JSON.stringify(sampleCases)}

Custom input (if user provided): ${customInput}

For each sample test case, simulate execution. Compare output with expected (trim whitespace). Return ONLY JSON:
{
  "results": [{"input":"...","expected":"...","actual":"...","passed":true/false,"error":""}],
  "runtime_ms": 50,
  "all_passed": true/false
}`,
        response_json_schema: {
          type: "object",
          properties: {
            results: { type: "array", items: { type: "object", properties: { input: { type: "string" }, expected: { type: "string" }, actual: { type: "string" }, passed: { type: "boolean" }, error: { type: "string" } } } },
            runtime_ms: { type: "number" },
            all_passed: { type: "boolean" }
          }
        }
      });
      setRunResult(res);
    } catch (e) {
      setRunResult({ results: [], all_passed: false, runtime_ms: 0, error: String(e) });
    } finally {
      setRunLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (runLoading || submitLoading) return;
    setSubmitLoading(true);
    setActiveTab("submit");
    setSubmitResult(null);
    try {
      const allCases = [...(problem?.sampleTestCases || []), ...(problem?.hiddenTestCases || [])];
      const res = await base44.integrations.Core.InvokeLLM({
        prompt: `You are an automated judge. Evaluate this ${LANG_LABELS[lang]} solution against ALL test cases (including hidden ones).

Problem: ${problem?.title}
Description: ${problem?.description?.substring(0, 300)}
Language: ${LANG_LABELS[lang]}

Code:
\`\`\`${lang}
${code}
\`\`\`

ALL test cases (${allCases.length} total - some are hidden from user):
${JSON.stringify(allCases)}

Simulate execution for EACH test case. Compare output trimmed. Return ONLY JSON:
{
  "verdict": "Accepted" | "Wrong Answer" | "Runtime Error" | "Time Limit Exceeded" | "Compilation Error",
  "passed": <number>,
  "total": <number>,
  "runtime_ms": <integer>,
  "memory_kb": <integer>,
  "testCases": [{"input":"...","expected":"...","output":"...","passed":true/false,"hidden":false,"error":""}]
}
For hidden test cases, mark "hidden": true and mask input/expected as "hidden".`,
        response_json_schema: {
          type: "object",
          properties: {
            verdict: { type: "string" },
            passed: { type: "number" },
            total: { type: "number" },
            runtime_ms: { type: "number" },
            memory_kb: { type: "number" },
            testCases: { type: "array", items: { type: "object", properties: { input: { type: "string" }, expected: { type: "string" }, output: { type: "string" }, passed: { type: "boolean" }, hidden: { type: "boolean" }, error: { type: "string" } } } }
          }
        }
      });
      setSubmitResult(res);
    } catch (e) {
      setSubmitResult({ verdict: "Runtime Error", passed: 0, total: 0, testCases: [] });
    } finally {
      setSubmitLoading(false);
    }
  };

  const editorBg = isDark ? "bg-[#0d0d1a]" : "bg-[#1e1e2e]";
  const toolbarBg = isDark ? "bg-[#12122a] border-[#2a2a3e]" : "bg-[#181825] border-[#313244]";
  const consoleBg = isDark ? "bg-[#0a0a1a] border-[#2a2a3e]" : "bg-[#181825] border-[#313244]";
  const isAccepted = submitResult?.verdict === "Accepted";

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className={`flex items-center justify-between px-3 py-2 border-b ${toolbarBg} flex-shrink-0`}>
        <div className="flex gap-1">
          {Object.entries(LANG_LABELS).map(([val, label]) => (
            <button
              key={val}
              onClick={() => setLang(val)}
              className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
                lang === val ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCode(problem?.starterCode?.[lang] || DEFAULT_TEMPLATES[lang])}
            className="p-1.5 rounded text-slate-500 hover:text-slate-300 hover:bg-white/10 transition-colors"
            title="Reset code"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleRun}
            disabled={runLoading || submitLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-50 transition-colors"
          >
            {runLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3" />}
            Run
          </button>
          <button
            onClick={handleSubmit}
            disabled={runLoading || submitLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 transition-colors"
          >
            {submitLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Send className="w-3 h-3" />}
            Submit
          </button>
        </div>
      </div>

      {/* Code Editor */}
      <div className="flex-1 relative overflow-hidden">
        <textarea
          value={code}
          onChange={e => setCode(e.target.value)}
          className={`absolute inset-0 w-full h-full p-4 text-[#cdd6f4] font-mono text-sm resize-none focus:outline-none leading-6 ${editorBg}`}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          style={{ fontFamily: "'Fira Code', 'JetBrains Mono', 'Consolas', monospace" }}
        />
      </div>

      {/* Console Panel */}
      <div className={`border-t flex flex-col ${consoleBg}`} style={{ height: "220px", flexShrink: 0 }}>
        {/* Tab Bar */}
        <div className="flex items-center border-b border-[#313244] flex-shrink-0">
          <Terminal className="w-3.5 h-3.5 text-slate-500 ml-3 mr-2" />
          {[
            { id: "testcase", label: "Test Case" },
            { id: "result", label: "Run Result" },
            { id: "submit", label: "Submission" },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 text-xs font-semibold border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-400"
                  : "border-transparent text-slate-500 hover:text-slate-300"
              }`}
            >
              {tab.label}
              {tab.id === "result" && runLoading && <Loader2 className="inline w-2.5 h-2.5 ml-1 animate-spin" />}
              {tab.id === "submit" && submitLoading && <Loader2 className="inline w-2.5 h-2.5 ml-1 animate-spin" />}
            </button>
          ))}
        </div>

        {/* Panel Content */}
        <div className="flex-1 overflow-y-auto p-3">
          {/* Test Case Tab */}
          {activeTab === "testcase" && (
            <div className="space-y-2">
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Custom Input</p>
              <textarea
                value={customInput}
                onChange={e => setCustomInput(e.target.value)}
                placeholder="Enter test input..."
                rows={4}
                className="w-full p-2 bg-[#11111b] border border-[#313244] text-slate-300 font-mono text-xs rounded-lg resize-none focus:outline-none focus:border-slate-500"
              />
            </div>
          )}

          {/* Run Result Tab */}
          {activeTab === "result" && (
            <div>
              {runLoading && (
                <div className="flex items-center gap-2 justify-center py-6 text-slate-400">
                  <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
                  <span className="text-xs">Running on sample test cases...</span>
                </div>
              )}
              {!runLoading && !runResult && (
                <p className="text-xs text-slate-600 text-center py-6">Press <span className="text-emerald-400 font-semibold">Run</span> to test with sample cases</p>
              )}
              {!runLoading && runResult && (
                <div className="space-y-2">
                  <div className={`flex items-center justify-between text-xs font-semibold ${runResult.all_passed ? "text-emerald-400" : "text-amber-400"}`}>
                    <span>{runResult.all_passed ? "✓ All sample tests passed!" : "Some tests failed"}</span>
                    {runResult.runtime_ms && <span className="flex items-center gap-1 text-slate-400"><Clock className="w-3 h-3" />{runResult.runtime_ms}ms</span>}
                  </div>
                  {runResult.results?.map((r, i) => (
                    <div key={i} className={`rounded-lg p-2.5 border text-xs ${r.passed ? "bg-emerald-950/30 border-emerald-800/40" : "bg-red-950/30 border-red-800/40"}`}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-semibold text-slate-400">Test {i + 1}</span>
                        <span className={r.passed ? "text-emerald-400 font-bold" : "text-red-400 font-bold"}>{r.passed ? "✓ Passed" : "✗ Failed"}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 font-mono">
                        <div><p className="text-slate-500 mb-0.5">Input</p><p className="text-slate-300 truncate">{r.input}</p></div>
                        <div><p className="text-slate-500 mb-0.5">Expected</p><p className="text-emerald-400 truncate">{r.expected}</p></div>
                        <div><p className="text-slate-500 mb-0.5">Output</p><p className={`truncate ${r.passed ? "text-emerald-400" : "text-red-400"}`}>{r.actual || r.error || "-"}</p></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Submit Tab */}
          {activeTab === "submit" && (
            <div className="space-y-2">
              {submitLoading && (
                <div className="flex items-center gap-2 justify-center py-6 text-slate-400">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                  <span className="text-xs">Judging against all test cases (including hidden)...</span>
                </div>
              )}
              {!submitLoading && !submitResult && (
                <p className="text-xs text-slate-600 text-center py-6">Press <span className="text-blue-400 font-semibold">Submit</span> to evaluate your solution</p>
              )}
              {!submitLoading && submitResult && (
                <div className="space-y-2">
                  <div className={`flex items-center justify-between px-3 py-2 rounded-xl border ${
                    isAccepted ? "bg-emerald-900/30 border-emerald-700/40" : "bg-red-900/30 border-red-700/40"
                  }`}>
                    <div className="flex items-center gap-2">
                      {isAccepted ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-red-400" />}
                      <span className={`text-sm font-bold ${isAccepted ? "text-emerald-300" : "text-red-300"}`}>{submitResult.verdict}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span>{submitResult.passed}/{submitResult.total} passed</span>
                      {submitResult.runtime_ms && <span>{submitResult.runtime_ms}ms</span>}
                    </div>
                  </div>

                  {submitResult.testCases?.length > 0 && (
                    <div className="rounded-lg border border-[#313244] overflow-hidden">
                      <table className="w-full text-xs">
                        <thead className="bg-[#11111b]">
                          <tr>
                            {["#", "Input", "Expected", "Got", "Status"].map(h => (
                              <th key={h} className="text-left px-2 py-1.5 text-slate-500 font-semibold">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {submitResult.testCases.map((tc, i) => (
                            <tr key={i} className={`border-t border-[#1e1e2e] ${tc.passed ? "bg-emerald-950/20" : "bg-red-950/20"}`}>
                              <td className="px-2 py-1.5 font-mono text-slate-500">{i + 1}</td>
                              <td className="px-2 py-1.5 font-mono text-slate-400 max-w-[80px] truncate">{tc.hidden ? "🔒 hidden" : tc.input}</td>
                              <td className="px-2 py-1.5 font-mono text-emerald-400 max-w-[60px] truncate">{tc.hidden ? "🔒 hidden" : tc.expected}</td>
                              <td className="px-2 py-1.5 font-mono text-slate-300 max-w-[60px] truncate">{tc.output || tc.error || "-"}</td>
                              <td className="px-2 py-1.5">
                                <span className={`font-bold ${tc.passed ? "text-emerald-400" : "text-red-400"}`}>{tc.passed ? "✓" : "✗"}</span>
                              </td>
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
  );
}