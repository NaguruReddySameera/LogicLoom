import React, { useState, useMemo, useRef, useEffect } from "react";
import { CheckCircle2, Circle, Search, ChevronUp, ChevronDown } from "lucide-react";

function useDebounce(val, ms) {
  const [d, setD] = useState(val);
  const t = useRef(null);
  useEffect(() => {
    clearTimeout(t.current);
    t.current = setTimeout(() => setD(val), ms);
    return () => clearTimeout(t.current);
  }, [val, ms]);
  return d;
}

const DIFF_COLORS = {
  Easy: "text-emerald-500",
  Medium: "text-amber-500",
  Hard: "text-rose-500",
};

const PAGE_SIZE = 30;

export default function ProblemListPanel({ problems, selectedId, onSelect, isDark }) {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [topic, setTopic] = useState("All");
  const [page, setPage] = useState(0);
  const debouncedSearch = useDebounce(search, 200);

  const topics = useMemo(() => ["All", ...new Set(problems.map(p => p.topic))], [problems]);

  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    return problems.filter(p => {
      const matchSearch = !q || p.title.toLowerCase().includes(q);
      const matchDiff = difficulty === "All" || p.difficulty === difficulty;
      const matchTopic = topic === "All" || p.topic === topic;
      return matchSearch && matchDiff && matchTopic;
    });
  }, [problems, debouncedSearch, difficulty, topic]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const bg = isDark ? "bg-[#1a1a2e]" : "bg-white";
  const border = isDark ? "border-[#2a2a3e]" : "border-gray-200";
  const textMain = isDark ? "text-white" : "text-gray-900";
  const textSub = isDark ? "text-white/40" : "text-gray-400";
  const inputBg = isDark ? "bg-[#252535] border-[#3a3a4a] text-white placeholder-white/30" : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400";
  const rowHover = isDark ? "hover:bg-white/05" : "hover:bg-blue-50";
  const selectedRow = isDark ? "bg-blue-900/30 border-l-2 border-blue-500" : "bg-blue-50 border-l-2 border-blue-500";

  return (
    <div className={`flex flex-col h-full ${bg}`}>
      {/* Search & Filters */}
      <div className={`p-3 border-b ${border} flex-shrink-0 space-y-2`}>
        <div className="relative">
          <Search className={`absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 ${textSub}`} />
          <input
            type="text"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(0); }}
            placeholder="Search problems..."
            className={`w-full pl-8 pr-3 py-1.5 rounded-lg text-xs border outline-none ${inputBg}`}
          />
        </div>
        <div className="flex gap-1.5">
          {["All", "Easy", "Medium", "Hard"].map(d => (
            <button
              key={d}
              onClick={() => { setDifficulty(d); setPage(0); }}
              className={`px-2 py-0.5 rounded text-xs font-semibold transition-all ${
                difficulty === d
                  ? d === "All" ? "bg-blue-600 text-white" : d === "Easy" ? "bg-emerald-500 text-white" : d === "Medium" ? "bg-amber-500 text-white" : "bg-rose-500 text-white"
                  : isDark ? "bg-white/10 text-white/60 hover:bg-white/15" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <select
          value={topic}
          onChange={e => { setTopic(e.target.value); setPage(0); }}
          className={`w-full text-xs px-2 py-1.5 rounded-lg border outline-none ${inputBg}`}
        >
          {topics.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {/* Stats row */}
      <div className={`flex items-center justify-between px-3 py-1.5 text-xs border-b flex-shrink-0 ${border} ${textSub}`}>
        <span>{filtered.length} problems</span>
        <span>{problems.filter(p => p.status === "solved").length} solved</span>
      </div>

      {/* Table Header */}
      <div className={`grid grid-cols-12 px-3 py-2 text-xs font-semibold uppercase tracking-wider border-b flex-shrink-0 ${border} ${textSub}`}>
        <span className="col-span-1 text-center">✓</span>
        <span className="col-span-7 pl-1">Title</span>
        <span className="col-span-4 text-right pr-1">Difficulty</span>
      </div>

      {/* Problem Rows */}
      <div className="flex-1 overflow-y-auto">
        {paged.length === 0 ? (
          <div className={`py-10 text-center text-xs ${textSub}`}>No problems found</div>
        ) : (
          paged.map((p) => (
            <div
              key={p.id}
              onClick={() => onSelect(p)}
              className={`grid grid-cols-12 px-3 py-2.5 items-center cursor-pointer transition-all border-b ${
                isDark ? "border-white/04" : "border-gray-50"
              } ${selectedId === p.id ? selectedRow : rowHover}`}
            >
              <span className="col-span-1 flex justify-center">
                {p.status === "solved"
                  ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  : <Circle className={`w-3.5 h-3.5 ${isDark ? "text-white/20" : "text-gray-300"}`} />}
              </span>
              <span className={`col-span-7 pl-1 text-xs font-medium leading-snug ${selectedId === p.id ? "text-blue-400" : textMain}`}>
                {p.id}. {p.title}
              </span>
              <span className={`col-span-4 text-right pr-1 text-xs font-semibold ${DIFF_COLORS[p.difficulty]}`}>
                {p.difficulty}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className={`flex items-center justify-between px-3 py-2 border-t flex-shrink-0 ${border}`}>
          <button
            disabled={page === 0}
            onClick={() => setPage(p => p - 1)}
            className={`p-1 rounded transition-colors disabled:opacity-30 ${isDark ? "hover:bg-white/10 text-white/70" : "hover:bg-gray-100 text-gray-600"}`}
          >
            <ChevronUp className="w-4 h-4" />
          </button>
          <span className={`text-xs ${textSub}`}>{page + 1} / {totalPages}</span>
          <button
            disabled={page >= totalPages - 1}
            onClick={() => setPage(p => p + 1)}
            className={`p-1 rounded transition-colors disabled:opacity-30 ${isDark ? "hover:bg-white/10 text-white/70" : "hover:bg-gray-100 text-gray-600"}`}
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}