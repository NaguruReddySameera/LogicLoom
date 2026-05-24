import React from "react";
import ReactMarkdown from "react-markdown";

const DIFF_STYLES = {
  Easy: "bg-emerald-100 text-emerald-700",
  Medium: "bg-amber-100 text-amber-700",
  Hard: "bg-rose-100 text-rose-700",
};

export default function ProblemDetailPanel({ problem, isDark }) {
  if (!problem) return (
    <div className="flex items-center justify-center h-full text-sm text-gray-400">
      Select a problem to get started
    </div>
  );

  const bg = isDark ? "bg-[#1a1a2e]" : "bg-white";
  const textMain = isDark ? "text-white/90" : "text-gray-800";
  const textSub = isDark ? "text-white/50" : "text-gray-500";
  const codeBg = isDark ? "bg-[#0d0d1a] border-[#2a2a3e] text-emerald-300" : "bg-gray-50 border-gray-200 text-gray-800";
  const sectionBg = isDark ? "bg-[#12122a] border-[#2a2a3e]" : "bg-gray-50 border-gray-100";

  return (
    <div className={`h-full overflow-y-auto p-5 ${bg}`}>
      {/* Title + Badges */}
      <div className="flex items-start gap-3 mb-4 flex-wrap">
        <h2 className={`text-xl font-bold ${textMain}`}>{problem.id}. {problem.title}</h2>
        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${DIFF_STYLES[problem.difficulty]}`}>
            {problem.difficulty}
          </span>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${isDark ? "bg-blue-900/40 text-blue-300" : "bg-blue-100 text-blue-700"}`}>
            {problem.topic}
          </span>
          {problem.status === "solved" && (
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">✓ Solved</span>
          )}
        </div>
      </div>

      {/* Description */}
      <div className={`text-sm leading-relaxed mb-5 ${textMain} prose prose-sm max-w-none ${isDark ? "prose-invert" : ""}`}>
        <ReactMarkdown>{problem.description}</ReactMarkdown>
      </div>

      {/* Examples */}
      {problem.examples?.map((ex, i) => (
        <div key={i} className={`mb-4 rounded-xl border p-4 ${sectionBg}`}>
          <p className={`text-xs font-semibold uppercase tracking-wider mb-3 ${textSub}`}>Example {i + 1}</p>
          <div className="space-y-2">
            <div>
              <span className={`text-xs font-semibold ${isDark ? "text-white/60" : "text-gray-600"}`}>Input: </span>
              <code className={`text-xs font-mono px-1.5 py-0.5 rounded ${codeBg} border`}>{ex.input}</code>
            </div>
            <div>
              <span className={`text-xs font-semibold ${isDark ? "text-white/60" : "text-gray-600"}`}>Output: </span>
              <code className={`text-xs font-mono px-1.5 py-0.5 rounded ${codeBg} border`}>{ex.output}</code>
            </div>
            {ex.explanation && (
              <p className={`text-xs mt-1 ${textSub}`}><span className="font-semibold">Explanation: </span>{ex.explanation}</p>
            )}
          </div>
        </div>
      ))}

      {/* Constraints */}
      {problem.constraints && (
        <div className={`mb-4 rounded-xl border p-4 ${sectionBg}`}>
          <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${textSub}`}>Constraints</p>
          <pre className={`text-xs leading-relaxed whitespace-pre-wrap font-mono ${textMain}`}>{problem.constraints}</pre>
        </div>
      )}

      {/* Sample Test Cases */}
      {problem.sampleTestCases?.length > 0 && (
        <div className={`rounded-xl border p-4 ${sectionBg}`}>
          <p className={`text-xs font-semibold uppercase tracking-wider mb-3 ${textSub}`}>Sample Test Cases</p>
          <div className="space-y-3">
            {problem.sampleTestCases.map((tc, i) => (
              <div key={i} className={`rounded-lg p-3 ${isDark ? "bg-[#0d0d1a] border border-[#2a2a3e]" : "bg-white border border-gray-200"}`}>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <p className={`text-xs font-semibold mb-1 ${textSub}`}>Input</p>
                    <pre className={`text-xs font-mono whitespace-pre-wrap ${textMain}`}>{tc.input}</pre>
                  </div>
                  <div className="flex-1">
                    <p className={`text-xs font-semibold mb-1 ${textSub}`}>Expected Output</p>
                    <pre className={`text-xs font-mono whitespace-pre-wrap text-emerald-500`}>{tc.expectedOutput}</pre>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}