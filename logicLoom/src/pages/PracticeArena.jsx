import React, { useState, useEffect, useMemo } from "react";
import { Sun, Moon, Code2, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { MOCK_PROBLEMS, TOPICS } from "../components/leetcode/mockProblems";
import ProblemListPanel from "../components/leetcode/ProblemListPanel";
import ProblemDetailPanel from "../components/leetcode/ProblemDetailPanel";
import InlineCodeEditor from "../components/leetcode/InlineCodeEditor";
import { useTheme } from "../components/theme/ThemeContext";

const DETAIL_TABS = [
  { id: "description", label: "Description", icon: BookOpen },
  { id: "editor", label: "Code Editor", icon: Code2 },
];

export default function PracticeArena() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const [selectedTopic, setSelectedTopic] = useState("All");
  const [selectedProblem, setSelectedProblem] = useState(MOCK_PROBLEMS[0]);
  const [rightTab, setRightTab] = useState("description");
  const [listCollapsed, setListCollapsed] = useState(false);

  // Filter problems by selected topic
  const topicProblems = useMemo(() =>
    selectedTopic === "All"
      ? MOCK_PROBLEMS
      : MOCK_PROBLEMS.filter(p => p.topic === selectedTopic),
    [selectedTopic]
  );

  // Auto-select first problem when topic changes
  useEffect(() => {
    if (topicProblems.length > 0) {
      setSelectedProblem(topicProblems[0]);
    }
  }, [selectedTopic]);

  const bg = isDark ? "bg-[#0d0d1a]" : "bg-gray-100";
  const headerBg = isDark ? "bg-[#12122a] border-[#2a2a3e]" : "bg-white border-gray-200";
  const textMain = isDark ? "text-white" : "text-gray-900";
  const textSub = isDark ? "text-white/50" : "text-gray-500";
  const panelBorder = isDark ? "border-[#2a2a3e]" : "border-gray-200";

  return (
    <div className={`flex flex-col ${bg}`} style={{ height: "calc(100vh - 56px)" }}>
      {/* Top Header Bar */}
      <div className={`flex items-center justify-between px-4 py-2 border-b ${headerBg} flex-shrink-0`}>
        {/* Topic Selector */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className={`text-xs font-semibold whitespace-nowrap ${textSub}`}>Topic:</span>
          <div className="flex gap-1.5">
            {TOPICS.slice(0, 12).map(t => (
              <button
                key={t}
                onClick={() => setSelectedTopic(t)}
                className={`px-2.5 py-1 rounded text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedTopic === t
                    ? "bg-blue-600 text-white shadow-sm"
                    : isDark ? "text-white/50 hover:text-white hover:bg-white/10" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {t}
              </button>
            ))}
            {TOPICS.length > 12 && (
              <select
                onChange={e => e.target.value && setSelectedTopic(e.target.value)}
                className={`text-xs px-2 py-1 rounded border outline-none ${isDark ? "bg-[#252535] border-[#3a3a4a] text-white" : "bg-gray-50 border-gray-200 text-gray-700"}`}
              >
                <option value="">More...</option>
                {TOPICS.slice(12).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            )}
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={`text-xs ${textSub}`}>{topicProblems.length} problems</span>
          <button
            onClick={toggleTheme}
            className={`p-1.5 rounded-lg transition-colors ${isDark ? "hover:bg-white/10 text-white/70" : "hover:bg-gray-100 text-gray-600"}`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT PANEL — Problem List (40%) */}
        <div
          className={`flex-shrink-0 border-r overflow-hidden transition-all duration-300 ${panelBorder}`}
          style={{ width: listCollapsed ? "0" : "38%", minWidth: listCollapsed ? 0 : "280px" }}
        >
          <ProblemListPanel
            problems={topicProblems}
            selectedId={selectedProblem?.id}
            onSelect={p => { setSelectedProblem(p); setRightTab("description"); }}
            isDark={isDark}
          />
        </div>

        {/* Collapse Toggle */}
        <button
          onClick={() => setListCollapsed(c => !c)}
          className={`flex-shrink-0 w-5 flex items-center justify-center border-r transition-colors ${
            isDark ? "bg-[#12122a] border-[#2a2a3e] hover:bg-[#1a1a3a] text-white/30 hover:text-white/60" : "bg-gray-50 border-gray-200 hover:bg-gray-100 text-gray-400"
          }`}
          title={listCollapsed ? "Expand problem list" : "Collapse problem list"}
        >
          {listCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
        </button>

        {/* RIGHT PANEL — Detail + Editor */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Tab Bar */}
          <div className={`flex items-center border-b flex-shrink-0 ${headerBg}`}>
            {DETAIL_TABS.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setRightTab(tab.id)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors ${
                    rightTab === tab.id
                      ? "border-blue-500 text-blue-400"
                      : `border-transparent ${textSub} hover:text-${isDark ? "white" : "gray-800"}`
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
            {/* Problem nav */}
            <div className="ml-auto flex items-center gap-1 pr-3">
              {selectedProblem && (
                <span className={`text-xs ${textSub}`}>{selectedProblem.id}. {selectedProblem.title.substring(0, 20)}{selectedProblem.title.length > 20 ? "..." : ""}</span>
              )}
              <button
                onClick={() => {
                  const idx = topicProblems.findIndex(p => p.id === selectedProblem?.id);
                  if (idx > 0) setSelectedProblem(topicProblems[idx - 1]);
                }}
                disabled={topicProblems.findIndex(p => p.id === selectedProblem?.id) === 0}
                className={`p-1 rounded transition-colors disabled:opacity-30 ${isDark ? "hover:bg-white/10 text-white/50" : "hover:bg-gray-100 text-gray-500"}`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  const idx = topicProblems.findIndex(p => p.id === selectedProblem?.id);
                  if (idx < topicProblems.length - 1) setSelectedProblem(topicProblems[idx + 1]);
                }}
                disabled={topicProblems.findIndex(p => p.id === selectedProblem?.id) === topicProblems.length - 1}
                className={`p-1 rounded transition-colors disabled:opacity-30 ${isDark ? "hover:bg-white/10 text-white/50" : "hover:bg-gray-100 text-gray-500"}`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-hidden">
            {rightTab === "description" && (
              <ProblemDetailPanel problem={selectedProblem} isDark={isDark} />
            )}
            {rightTab === "editor" && (
              <InlineCodeEditor problem={selectedProblem} isDark={isDark} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}