import React from "react";
import { Link } from "react-router-dom";
import { Building2 } from "lucide-react";
import GlassCard from "../components/shared/GlassCard";
import { useTheme } from "../components/theme/ThemeContext";

const COMPANIES = [
  { name: "Amazon", color: "from-orange-400 to-orange-600", letter: "A", count: "150+" },
  { name: "Google", color: "from-blue-400 to-blue-600", letter: "G", count: "200+" },
  { name: "Microsoft", color: "from-blue-500 to-indigo-600", letter: "M", count: "120+" },
  { name: "Meta", color: "from-blue-600 to-blue-800", letter: "M", count: "100+" },
  { name: "Apple", color: "from-slate-600 to-slate-800", letter: "A", count: "80+" },
  { name: "Netflix", color: "from-red-500 to-red-700", letter: "N", count: "60+" },
  { name: "Adobe", color: "from-red-400 to-red-600", letter: "A", count: "70+" },
  { name: "Uber", color: "from-slate-700 to-black", letter: "U", count: "90+" },
  { name: "Oracle", color: "from-red-600 to-red-800", letter: "O", count: "50+" },
  { name: "IBM", color: "from-blue-700 to-blue-900", letter: "I", count: "40+" },
];

export default function Companies() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="space-y-6">
      <div>
        <h1 className={`text-3xl font-bold flex items-center gap-3 ${isDark ? "text-white" : "text-slate-800"}`}>
          <Building2 className="w-8 h-8 text-indigo-500" /> Company Interview Questions
        </h1>
        <p className={`mt-1 ${isDark ? "text-white/50" : "text-slate-500"}`}>Practice problems asked in real interviews at top tech companies</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {COMPANIES.map((company) => (
          <Link
            key={company.name}
            to={`/companies/${encodeURIComponent(company.name)}`}
            className="block"
          >
            <GlassCard className="text-center group hover:shadow-xl transition-all hover:-translate-y-1 duration-200">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${company.color} flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                <span className="text-2xl font-bold text-white">{company.letter}</span>
              </div>
              <h3 className={`font-semibold text-sm ${isDark ? "text-white/80" : "text-slate-700"}`}>{company.name}</h3>
              <p className={`text-xs mt-1 ${isDark ? "text-white/40" : "text-slate-400"}`}>{company.count} problems</p>
            </GlassCard>
          </Link>
        ))}
      </div>
    </div>
  );
}