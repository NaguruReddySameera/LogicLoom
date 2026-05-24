import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Code2, Grid3x3, Type, Database, Link as LinkIcon, Layers, List,
  Search, TreePine, Network, Zap, Lightbulb, Puzzle, ArrowLeftRight,
  PanelRight, ArrowUpDown, ScanSearch, RefreshCw, Map, CheckCircle2, Lock
} from "lucide-react";
import { useTheme } from "../components/theme/ThemeContext";

const ROADMAP = [
  {
    step: 1,
    title: "Programming Basics",
    icon: Code2,
    gradient: "from-slate-500 to-gray-600",
    color: "#64748b",
    level: "Foundation",
    levelColor: "bg-blue-100 text-blue-700",
    description: "Variables, loops, conditionals, functions",
    problems: ["FizzBuzz", "Reverse a Number", "Check Prime Number", "Factorial", "Fibonacci Series"],
  },
  {
    step: 2,
    title: "Arrays",
    icon: Grid3x3,
    gradient: "from-blue-500 to-cyan-500",
    color: "#3b82f6",
    level: "Beginner",
    levelColor: "bg-cyan-100 text-cyan-700",
    description: "Fundamental data structure for ordered collections",
    problems: ["Two Sum", "Maximum Subarray", "Best Time to Buy and Sell Stock", "Contains Duplicate", "Rotate Array"],
  },
  {
    step: 3,
    title: "Strings",
    icon: Type,
    gradient: "from-purple-500 to-pink-500",
    color: "#a855f7",
    level: "Beginner",
    levelColor: "bg-cyan-100 text-cyan-700",
    description: "Text manipulation and pattern matching",
    problems: ["Valid Palindrome", "Reverse String", "Longest Substring Without Repeating", "Valid Anagram", "Group Anagrams"],
  },
  {
    step: 4,
    title: "Hash Map",
    icon: Database,
    gradient: "from-green-500 to-emerald-500",
    color: "#22c55e",
    level: "Beginner",
    levelColor: "bg-cyan-100 text-cyan-700",
    description: "Key-value lookups and frequency counting",
    problems: ["Two Sum (HashMap)", "Top K Frequent Elements", "Longest Consecutive Sequence", "Subarray Sum Equals K", "Word Pattern"],
  },
  {
    step: 5,
    title: "Linked List",
    icon: LinkIcon,
    gradient: "from-violet-500 to-indigo-500",
    color: "#7c3aed",
    level: "Intermediate",
    levelColor: "bg-yellow-100 text-yellow-700",
    description: "Node-based linear structures and pointer manipulation",
    problems: ["Reverse Linked List", "Merge Two Sorted Lists", "Linked List Cycle", "Remove Nth Node From End", "Palindrome Linked List"],
  },
  {
    step: 6,
    title: "Stack & Queue",
    icon: Layers,
    gradient: "from-rose-500 to-orange-500",
    color: "#f43f5e",
    level: "Intermediate",
    levelColor: "bg-yellow-100 text-yellow-700",
    description: "LIFO/FIFO structures for parsing and traversal",
    problems: ["Valid Parentheses", "Min Stack", "Evaluate Reverse Polish Notation", "Daily Temperatures", "Sliding Window Maximum"],
  },
  {
    step: 7,
    title: "Binary Search",
    icon: Search,
    gradient: "from-cyan-500 to-blue-500",
    color: "#06b6d4",
    level: "Intermediate",
    levelColor: "bg-yellow-100 text-yellow-700",
    description: "Efficient searching in sorted structures",
    problems: ["Binary Search", "Search Insert Position", "Find First and Last Position", "Koko Eating Bananas", "Split Array Largest Sum"],
  },
  {
    step: 8,
    title: "Trees",
    icon: TreePine,
    gradient: "from-teal-500 to-green-500",
    color: "#14b8a6",
    level: "Intermediate",
    levelColor: "bg-yellow-100 text-yellow-700",
    description: "Hierarchical structures, BST, and traversals",
    problems: ["Binary Tree Inorder Traversal", "Maximum Depth of Binary Tree", "Lowest Common Ancestor", "Validate BST", "Level Order Traversal"],
  },
  {
    step: 9,
    title: "Graphs",
    icon: Network,
    gradient: "from-indigo-500 to-purple-500",
    color: "#6366f1",
    level: "Advanced",
    levelColor: "bg-orange-100 text-orange-700",
    description: "Graph traversal, shortest paths, and connectivity",
    problems: ["Number of Islands", "Course Schedule", "Clone Graph", "Pacific Atlantic Water Flow", "Word Ladder"],
  },
  {
    step: 10,
    title: "Dynamic Programming",
    icon: Zap,
    gradient: "from-amber-500 to-orange-500",
    color: "#f59e0b",
    level: "Advanced",
    levelColor: "bg-orange-100 text-orange-700",
    description: "Optimal substructure and overlapping subproblems",
    problems: ["Climbing Stairs", "Coin Change", "Longest Increasing Subsequence", "House Robber", "0/1 Knapsack"],
  },
  {
    step: 11,
    title: "Greedy Algorithms",
    icon: Lightbulb,
    gradient: "from-lime-500 to-green-500",
    color: "#84cc16",
    level: "Advanced",
    levelColor: "bg-orange-100 text-orange-700",
    description: "Locally optimal choices for globally optimal solutions",
    problems: ["Jump Game", "Gas Station", "Assign Cookies", "Non-overlapping Intervals", "Task Scheduler"],
  },
  {
    step: 12,
    title: "Backtracking",
    icon: Puzzle,
    gradient: "from-red-500 to-pink-500",
    color: "#ef4444",
    level: "Advanced",
    levelColor: "bg-orange-100 text-orange-700",
    description: "Constraint-based exhaustive search with pruning",
    problems: ["N-Queens", "Sudoku Solver", "Generate Parentheses", "Permutations", "Combination Sum"],
  },
  {
    step: 13,
    title: "Two Pointers",
    icon: ArrowLeftRight,
    gradient: "from-emerald-500 to-teal-500",
    color: "#10b981",
    level: "Intermediate",
    levelColor: "bg-yellow-100 text-yellow-700",
    description: "Efficient two-pointer techniques for arrays",
    problems: ["3Sum", "Container With Most Water", "Trapping Rain Water", "Valid Palindrome II", "Boats to Save People"],
  },
  {
    step: 14,
    title: "Sliding Window",
    icon: PanelRight,
    gradient: "from-sky-500 to-blue-500",
    color: "#0ea5e9",
    level: "Intermediate",
    levelColor: "bg-yellow-100 text-yellow-700",
    description: "Window-based techniques for subarray problems",
    problems: ["Minimum Window Substring", "Longest Repeating Character Replacement", "Max Consecutive Ones III", "Fruit Into Baskets", "Find All Anagrams"],
  },
  {
    step: 15,
    title: "Sorting",
    icon: ArrowUpDown,
    gradient: "from-pink-500 to-rose-500",
    color: "#ec4899",
    level: "Intermediate",
    levelColor: "bg-yellow-100 text-yellow-700",
    description: "Sorting algorithms and order-based problems",
    problems: ["Sort Colors", "Merge Intervals", "Meeting Rooms II", "Largest Number", "Kth Largest Element"],
  },
  {
    step: 16,
    title: "Searching",
    icon: ScanSearch,
    gradient: "from-blue-500 to-indigo-500",
    color: "#3b82f6",
    level: "Beginner",
    levelColor: "bg-cyan-100 text-cyan-700",
    description: "Linear and binary search strategies",
    problems: ["Linear Search", "Search in Rotated Array", "Find Peak Element", "Allocate Minimum Pages", "Median of Two Sorted Arrays"],
  },
  {
    step: 17,
    title: "Recursion",
    icon: RefreshCw,
    gradient: "from-fuchsia-500 to-purple-500",
    color: "#d946ef",
    level: "Intermediate",
    levelColor: "bg-yellow-100 text-yellow-700",
    description: "Recursive problem solving and divide & conquer",
    problems: ["Merge Sort", "Quick Sort", "Tower of Hanoi", "Power of a Number", "Flatten Nested List"],
  },
];

export default function Roadmap() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [expandedStep, setExpandedStep] = useState(null);

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-12">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-xl shadow-indigo-500/30 mb-4">
          <Map className="w-7 h-7 text-white" />
        </div>
        <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>DSA Roadmap</h1>
        <p className={`mt-2 text-sm ${isDark ? "text-white/50" : "text-gray-500"}`}>
          Follow this structured path from basics to advanced — step by step
        </p>
        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          {[
            { label: "Foundation", color: "bg-blue-100 text-blue-700" },
            { label: "Beginner", color: "bg-cyan-100 text-cyan-700" },
            { label: "Intermediate", color: "bg-yellow-100 text-yellow-700" },
            { label: "Advanced", color: "bg-orange-100 text-orange-700" },
          ].map((l) => (
            <span key={l.label} className={`px-3 py-1 rounded-full text-xs font-semibold ${l.color}`}>{l.label}</span>
          ))}
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="relative">
        {ROADMAP.map((step, index) => {
          const Icon = step.icon;
          const isExpanded = expandedStep === step.step;
          const isLast = index === ROADMAP.length - 1;

          return (
            <div key={step.step} className="relative flex gap-4 mb-2">
              {/* Left timeline */}
              <div className="flex flex-col items-center w-10 flex-shrink-0">
                {/* Step circle */}
                <button
                  onClick={() => setExpandedStep(isExpanded ? null : step.step)}
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center flex-shrink-0 shadow-lg z-10 transition-transform duration-200 hover:scale-110`}
                  style={{ boxShadow: `0 4px 15px ${step.color}40` }}
                >
                  <Icon className="w-5 h-5 text-white" />
                </button>
                {/* Connecting line */}
                {!isLast && (
                  <div
                    className="w-0.5 flex-1 mt-1 mb-1 rounded-full"
                    style={{
                      minHeight: isExpanded ? "8px" : "28px",
                      background: isDark
                        ? "linear-gradient(180deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05))"
                        : "linear-gradient(180deg, #e2e8f0, #f1f5f9)",
                    }}
                  />
                )}
              </div>

              {/* Card */}
              <div className="flex-1 mb-3">
                <button
                  onClick={() => setExpandedStep(isExpanded ? null : step.step)}
                  className="w-full text-left"
                >
                  <div
                    className={`rounded-2xl px-5 py-4 transition-all duration-200 border ${
                      isExpanded
                        ? isDark
                          ? "border-white/20 bg-white/10 shadow-xl"
                          : "border-gray-200 bg-white shadow-xl"
                        : isDark
                          ? "border-white/8 bg-white/5 hover:bg-white/10 hover:border-white/15"
                          : "border-gray-100 bg-white hover:shadow-lg hover:border-gray-200 shadow-sm"
                    }`}
                    style={isExpanded ? { borderLeftWidth: 3, borderLeftColor: step.color } : {}}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <span
                              className="text-xs font-bold"
                              style={{ color: step.color }}
                            >
                              Step {step.step}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${step.levelColor}`}>
                              {step.level}
                            </span>
                          </div>
                          <h3 className={`text-base font-bold mt-0.5 ${isDark ? "text-white" : "text-gray-900"}`}>
                            {step.title}
                          </h3>
                          <p className={`text-xs mt-0.5 ${isDark ? "text-white/40" : "text-gray-400"}`}>
                            {step.description}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                        style={{ background: `${step.color}20` }}
                      >
                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                          <path d="M1 1L5 5L9 1" stroke={step.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </div>

                    {/* Expanded: problem list */}
                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t" style={{ borderColor: `${step.color}25` }}>
                        <p className={`text-xs font-semibold mb-2 uppercase tracking-wider ${isDark ? "text-white/40" : "text-gray-400"}`}>
                          Example Problems
                        </p>
                        <div className="space-y-1.5">
                          {step.problems.map((prob, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <div
                                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                style={{ background: step.color }}
                              />
                              <span className={`text-sm ${isDark ? "text-white/70" : "text-gray-700"}`}>{prob}</span>
                            </div>
                          ))}
                        </div>
                        <Link
                          to={createPageUrl("Topics")}
                          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white transition-opacity hover:opacity-90"
                          style={{ background: `linear-gradient(135deg, ${step.color}, ${step.color}cc)` }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          Practice {step.title}
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6H10M7 3L10 6L7 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      </div>
                    )}
                  </div>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer CTA */}
      <div
        className={`rounded-2xl p-6 text-center mt-4 ${isDark ? "bg-white/5 border border-white/10" : "bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100"}`}
      >
        <h3 className={`text-lg font-bold mb-1 ${isDark ? "text-white" : "text-gray-900"}`}>Ready to start?</h3>
        <p className={`text-sm mb-4 ${isDark ? "text-white/50" : "text-gray-500"}`}>
          Start from Step 1 and work your way through the roadmap!
        </p>
        <Link
          to={createPageUrl("Topics")}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white text-sm bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/30"
        >
          Browse All Topics
        </Link>
      </div>
    </div>
  );
}