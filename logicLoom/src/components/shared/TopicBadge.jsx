import React from "react";

const topicColors = {
  "Arrays": "bg-blue-100 text-blue-700",
  "Strings": "bg-purple-100 text-purple-700",
  "HashMap": "bg-teal-100 text-teal-700",
  "Trees": "bg-green-100 text-green-700",
  "Graphs": "bg-cyan-100 text-cyan-700",
  "Dynamic Programming": "bg-orange-100 text-orange-700",
  "Binary Search": "bg-indigo-100 text-indigo-700",
  "Stack": "bg-red-100 text-red-700",
  "Queue": "bg-pink-100 text-pink-700",
  "Linked List": "bg-violet-100 text-violet-700",
  "Sorting": "bg-yellow-100 text-yellow-700",
  "Two Pointers": "bg-lime-100 text-lime-700",
  "Searching": "bg-sky-100 text-sky-700",
  "Math": "bg-fuchsia-100 text-fuchsia-700",
  "Recursion": "bg-emerald-100 text-emerald-700",
  "Greedy": "bg-amber-100 text-amber-700",
  "Backtracking": "bg-rose-100 text-rose-700",
  "Sliding Window": "bg-cyan-100 text-cyan-700",
  "Loops": "bg-blue-100 text-blue-700",
  "Conditionals": "bg-slate-100 text-slate-700",
  "Characters": "bg-purple-100 text-purple-700",
};

export default function TopicBadge({ topic }) {
  const color = topicColors[topic] || "bg-slate-100 text-slate-700";
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${color}`}>
      {topic}
    </span>
  );
}