import React from "react";
import GlassCard from "./GlassCard";
import { useTheme } from "../theme/ThemeContext";

export default function StatCard({ icon: Icon, label, value, sublabel, color = "blue" }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const colorMap = {
    blue: "from-blue-500 to-blue-600 shadow-blue-500/30",
    green: "from-emerald-500 to-emerald-600 shadow-emerald-500/30",
    amber: "from-amber-500 to-amber-600 shadow-amber-500/30",
    rose: "from-rose-500 to-rose-600 shadow-rose-500/30",
    purple: "from-purple-500 to-purple-600 shadow-purple-500/30",
    indigo: "from-indigo-500 to-indigo-600 shadow-indigo-500/30",
  };

  return (
    <GlassCard className={`flex items-center gap-4 ${isDark ? "" : "!bg-white !border-gray-100 shadow-md"}`}>
      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${colorMap[color]} shadow-lg flex items-center justify-center flex-shrink-0`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        <p className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{value}</p>
        <p className={`text-sm ${isDark ? "text-white/50" : "text-gray-500"}`}>{label}</p>
        {sublabel && <p className={`text-xs mt-0.5 ${isDark ? "text-white/40" : "text-gray-400"}`}>{sublabel}</p>}
      </div>
    </GlassCard>
  );
}