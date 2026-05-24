import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { useTheme } from "../components/theme/ThemeContext";
import { Search, Brain, CheckCircle2, Circle, Play, Sun, Moon, Filter } from "lucide-react";
import { LOGIC_PROBLEMS, CATEGORIES, CATEGORY_COLORS } from "../components/logic/LOGIC_PROBLEMS";
import LogicEditor from "../components/logic/LogicEditor";

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  const timer = useRef(null);
  useEffect(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer.current);
  }, [value, delay]);
  return debouncedValue;
}

export default function LogicBuilding() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [solvedIds, setSolvedIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("lb_solved") || "[]"); } catch { return []; }
  });

  const debouncedSearch = useDebounce(search, 250);

  const markSolved = useCallback((id) => {
    setSolvedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      localStorage.setItem("lb_solved", JSON.stringify(next));
      return next;
    });
  }, []);

  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    return LOGIC_PROBLEMS.filter((p) => {
      const matchSearch = !q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      const matchCat = category === "All" || p.category === category;
      return matchSearch && matchCat;
    });
  }, [debouncedSearch, category]);

  const progressPct = (solvedIds.length / LOGIC_PROBLEMS.length) * 100;

  // Styles
  const bg = isDark
    ? { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 4px 32px rgba(0,0,0,0.25)" }
    : { background: "rgba(255,255,255,0.95)", border: "1px solid rgba(0,0,0,0.07)", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" };
  const text = isDark ? "text-white" : "text-gray-900";
  const subtext = isDark ? "text-white/50" : "text-gray-500";
  const rowHover = isDark ? "hover:bg-white/05" : "hover:bg-emerald-50/60";
  const rowBorder = isDark ? "border-white/05" : "border-gray-50";
  const headerColor = isDark ? "text-white/30" : "text-gray-400";
  const inputStyle = isDark
    ? "bg-white/10 border border-white/10 text-white placeholder-white/30 focus:border-emerald-400/50"
    : "bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-emerald-400";

  if (selectedProblem) {
    return (
      <LogicEditor
        problem={selectedProblem}
        isDark={isDark}
        onBack={() => setSelectedProblem(null)}
        onSolved={markSolved}
      />
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-md">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className={`text-2xl font-bold ${text}`}>Logic Building</h1>
              <p className={`text-sm ${subtext}`}>{LOGIC_PROBLEMS.length} problems · Programming Fundamentals</p>
            </div>
          </div>
          <p className={`mt-2 text-sm ${subtext}`}>
            Master core programming logic before advancing to DSA. Each problem has real test cases and execution.
          </p>
          {/* Progress */}
          <div className="mt-3 flex items-center gap-3 max-w-md">
            <div className={`flex-1 h-2 rounded-full overflow-hidden ${isDark ? "bg-white/10" : "bg-gray-100"}`}>
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-green-500 transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className={`text-sm font-semibold whitespace-nowrap ${isDark ? "text-white/60" : "text-gray-600"}`}>
              {solvedIds.length}/{LOGIC_PROBLEMS.length}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-3">
          {[
            { label: "Easy", count: LOGIC_PROBLEMS.length, color: "text-emerald-500" },
            { label: "Solved", count: solvedIds.length, color: "text-blue-500" },
          ].map((s) => (
            <div key={s.label} className={`rounded-xl px-4 py-3 text-center ${isDark ? "bg-white/05" : "bg-white/80"}`} style={{ border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}` }}>
              <div className={`text-xl font-bold ${s.color}`}>{s.count}</div>
              <div className={`text-xs ${subtext}`}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Search + Filters */}
      <div
        className="rounded-2xl p-4 flex flex-col sm:flex-row gap-3"
        style={{ ...bg }}
      >
        <div className="relative flex-1">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? "text-white/40" : "text-gray-400"}`} />
          <input
            type="text"
            placeholder="Search problems..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all ${inputStyle}`}
          />
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <Filter className={`w-3.5 h-3.5 ${subtext}`} />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                category === cat
                  ? "bg-emerald-500 text-white shadow-sm"
                  : isDark
                  ? "bg-white/10 text-white/60 hover:text-white hover:bg-white/15"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Problems Table */}
      <div className="rounded-2xl overflow-hidden" style={bg}>
        {/* Header Row */}
        <div className={`grid grid-cols-12 px-5 py-3 text-xs font-semibold uppercase tracking-wider border-b ${headerColor} ${isDark ? "border-white/08" : "border-gray-100"}`}>
          <span className="col-span-1">#</span>
          <span className="col-span-1 text-center">✓</span>
          <span className="col-span-5 pl-3">Title</span>
          <span className="col-span-2">Category</span>
          <span className="col-span-2 text-center">Difficulty</span>
          <span className="col-span-1"></span>
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div className={`py-16 text-center text-sm ${subtext}`}>No problems match your search.</div>
        ) : (
          filtered.map((problem) => {
            const solved = solvedIds.includes(problem.id);
            const catColors = CATEGORY_COLORS[problem.category];
            return (
              <div
                key={problem.id}
                onClick={() => setSelectedProblem(problem)}
                className={`grid grid-cols-12 px-5 py-3.5 items-center transition-all cursor-pointer group border-b ${rowBorder} ${rowHover}`}
              >
                <span className={`col-span-1 text-sm font-mono font-semibold ${isDark ? "text-white/25" : "text-gray-400"}`}>
                  {problem.id}
                </span>
                <span className="col-span-1 flex justify-center">
                  {solved
                    ? <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    : <Circle className={`w-4 h-4 ${isDark ? "text-white/20" : "text-gray-300"}`} />
                  }
                </span>
                <span className={`col-span-5 pl-3 text-sm font-medium transition-colors ${isDark ? "text-white/75 group-hover:text-white" : "text-gray-800 group-hover:text-emerald-700"}`}>
                  {problem.title}
                </span>
                <span className="col-span-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${catColors?.bg || "bg-gray-100 text-gray-600"}`}>
                    {problem.category}
                  </span>
                </span>
                <span className="col-span-2 flex justify-center">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">Easy</span>
                </span>
                <span className="col-span-1 flex justify-end">
                  <Play className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-60 transition-opacity ${isDark ? "text-white" : "text-emerald-600"}`} />
                </span>
              </div>
            );
          })
        )}

        {/* Footer */}
        <div className={`px-5 py-3 text-xs border-t flex items-center justify-between ${isDark ? "border-white/08 text-white/25" : "border-gray-100 text-gray-400"}`}>
          <span>Showing {filtered.length} of {LOGIC_PROBLEMS.length} problems</span>
          <span className="text-emerald-500 font-semibold">{solvedIds.length} solved</span>
        </div>
      </div>
    </div>
  );
}