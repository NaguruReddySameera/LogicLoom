import React, { useState, useMemo } from "react";
import { base44 } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Grid3x3, Code2, ChevronRight, Search, Filter,
  ArrowLeft, CheckCircle2, Circle, BarChart3, Target, TrendingUp
} from "lucide-react";
import GlassCard from "../components/shared/GlassCard";
import DifficultyBadge from "../components/shared/DifficultyBadge";
import LoadingSpinner from "../components/shared/LoadingSpinner";
import { TOPICS, TOPIC_PROBLEMS } from "../components/topics/TOPICS_DATA";
import { useTheme } from "../components/theme/ThemeContext";

export default function Topics() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [selectedTopic, setSelectedTopic] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");

  const { data: userProgress } = useQuery({
    queryKey: ["userProgressTopics"],
    queryFn: async () => {
      const user = await base44.auth.me();
      if (!user?.email) return null;
      const prog = await base44.entities.UserProgress.filter({ user_email: user.email });
      return prog?.[0] || null;
    },
  });

  const { data: dbProblems = [] } = useQuery({
    queryKey: ["allProblems"],
    queryFn: () => base44.entities.Problem.list("-created_date", 500),
    initialData: [],
  });

  // Merge DB problems with local problems
  const allProblems = useMemo(() => {
    const merged = { ...TOPIC_PROBLEMS };
    dbProblems.forEach((p) => {
      const topic = p.topic;
      if (!merged[topic]) merged[topic] = [];
      const exists = merged[topic].some((lp) => lp.title === p.title);
      if (!exists) {
        merged[topic] = [...merged[topic], {
          id: p.id,
          number: merged[topic].length + 1,
          title: p.title,
          difficulty: p.difficulty,
          topic: p.topic,
          isDbProblem: true,
          dbId: p.id,
        }];
      }
    });
    return merged;
  }, [dbProblems]);

  const topicCounts = useMemo(() => {
    const counts = {};
    TOPICS.forEach((t) => {
      counts[t.name] = allProblems[t.name]?.length || 0;
    });
    return counts;
  }, [allProblems]);

  const solvedIds = new Set(userProgress?.solved_problem_ids || []);

  if (selectedTopic) {
    const topicInfo = TOPICS.find((t) => t.name === selectedTopic);
    const problems = allProblems[selectedTopic] || [];

    const filtered = problems.filter((p) => {
      const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchDiff = difficultyFilter === "All" || p.difficulty === difficultyFilter;
      return matchSearch && matchDiff;
    });

    const easyCnt = problems.filter((p) => p.difficulty === "Easy").length;
    const medCnt = problems.filter((p) => p.difficulty === "Medium").length;
    const hardCnt = problems.filter((p) => p.difficulty === "Hard").length;
    const solvedCnt = problems.filter((p) => solvedIds.has(p.id) || solvedIds.has(p.dbId)).length;
    const progressPct = problems.length > 0 ? Math.round((solvedCnt / problems.length) * 100) : 0;

    const recommended = problems.filter((p) => p.difficulty === "Easy").slice(0, 5);

    return (
      <div className="space-y-6">
        {/* Back Button */}
        <button
          onClick={() => { setSelectedTopic(null); setSearchQuery(""); setDifficultyFilter("All"); }}
          className={`flex items-center gap-2 text-sm font-medium transition-colors ${isDark ? "text-white/60 hover:text-white" : "text-gray-500 hover:text-gray-900"}`}
        >
          <ArrowLeft className="w-4 h-4" /> Back to Topics
        </button>

        {/* Topic Header */}
        <div className="flex items-center gap-5">
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${topicInfo?.gradient} flex items-center justify-center text-3xl shadow-2xl`}>
            {topicInfo?.icon}
          </div>
          <div>
            <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{selectedTopic}</h1>
            <p className={`mt-1 text-sm ${isDark ? "text-white/50" : "text-gray-500"}`}>{topicInfo?.description}</p>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { label: "Total", value: problems.length, color: "from-blue-500 to-indigo-500" },
            { label: "Solved", value: solvedCnt, color: "from-emerald-500 to-teal-500" },
            { label: "Easy", value: easyCnt, color: "from-green-500 to-emerald-400" },
            { label: "Medium", value: medCnt, color: "from-amber-500 to-yellow-400" },
            { label: "Hard", value: hardCnt, color: "from-rose-500 to-red-500" },
          ].map((s) => (
            <div key={s.label} className={`rounded-2xl p-4 text-center ${isDark ? "bg-white/5 border border-white/10" : "bg-white border border-gray-100 shadow-md"}`}>
              <div className={`text-2xl font-bold bg-gradient-to-r ${s.color} bg-clip-text text-transparent`}>{s.value}</div>
              <div className={`text-xs mt-1 font-medium ${isDark ? "text-white/50" : "text-gray-500"}`}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <GlassCard className={isDark ? "" : "!bg-white !border-gray-100 shadow-md"}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span className={`font-semibold text-sm ${isDark ? "text-white" : "text-gray-800"}`}>Your Progress</span>
            </div>
            <span className={`text-sm font-bold ${isDark ? "text-white/70" : "text-gray-600"}`}>
              {solvedCnt} / {problems.length} solved ({progressPct}%)
            </span>
          </div>
          <div className={`h-3 rounded-full overflow-hidden ${isDark ? "bg-white/10" : "bg-gray-100"}`}>
            <div
              className={`h-full rounded-full bg-gradient-to-r ${topicInfo?.gradient} transition-all duration-700`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </GlassCard>

        {/* Recommended */}
        {recommended.length > 0 && (
          <GlassCard className={isDark ? "" : "!bg-white !border-gray-100 shadow-md"}>
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-4 h-4 text-amber-400" />
              <h3 className={`font-semibold ${isDark ? "text-white" : "text-gray-800"}`}>Recommended Problems</h3>
            </div>
            <div className="space-y-2">
              {recommended.map((p) => (
                <div key={p.id} className={`flex items-center justify-between p-3 rounded-xl ${isDark ? "bg-white/5 hover:bg-white/10" : "bg-gray-50 hover:bg-gray-100"} transition-colors`}>
                  <div className="flex items-center gap-3">
                    {solvedIds.has(p.id) || solvedIds.has(p.dbId)
                      ? <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      : <Circle className="w-4 h-4 text-gray-400" />
                    }
                    <span className={`text-sm font-medium ${isDark ? "text-white/80" : "text-gray-700"}`}>{p.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DifficultyBadge difficulty={p.difficulty} />
                    {p.isDbProblem ? (
                      <Link
                        to={createPageUrl(`ProblemDetail?id=${p.dbId}`)}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:opacity-90 transition-opacity"
                      >Solve</Link>
                    ) : (
                      <Link
                        to={createPageUrl(`ProblemDetail?id=catalog&topic=${encodeURIComponent(selectedTopic)}&title=${encodeURIComponent(p.title)}`)}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:opacity-90 transition-opacity"
                      >Solve</Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className={`flex items-center gap-2 flex-1 min-w-[200px] rounded-xl px-3 py-2 ${isDark ? "bg-white/10 border border-white/15" : "bg-white border border-gray-200 shadow-sm"}`}>
            <Search className={`w-4 h-4 ${isDark ? "text-white/40" : "text-gray-400"}`} />
            <input
              type="text"
              placeholder="Search problems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`bg-transparent outline-none text-sm w-full ${isDark ? "text-white placeholder:text-white/30" : "text-gray-800 placeholder:text-gray-400"}`}
            />
          </div>
          <div className="flex gap-2">
            {["All", "Easy", "Medium", "Hard"].map((d) => (
              <button
                key={d}
                onClick={() => setDifficultyFilter(d)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  difficultyFilter === d
                    ? "bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-lg"
                    : isDark ? "bg-white/10 text-white/60 hover:bg-white/20" : "bg-white text-gray-500 border border-gray-200 hover:border-gray-300"
                }`}
              >{d}</button>
            ))}
          </div>
        </div>

        {/* Problem List */}
        <GlassCard className={`p-0 overflow-hidden ${isDark ? "" : "!bg-white !border-gray-100 shadow-md"}`}>
          <div className={`px-6 py-3 border-b flex items-center gap-2 ${isDark ? "border-white/10" : "border-gray-100"}`}>
            <BarChart3 className="w-4 h-4 text-indigo-400" />
            <span className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-700"}`}>
              {filtered.length} Problems
            </span>
          </div>
          {filtered.length === 0 ? (
            <div className={`text-center py-12 text-sm ${isDark ? "text-white/40" : "text-gray-400"}`}>No problems match your filters.</div>
          ) : (
            <div className={`divide-y ${isDark ? "divide-white/5" : "divide-gray-50"}`}>
              <div className={`grid grid-cols-12 px-6 py-2 text-xs font-semibold uppercase tracking-wide ${isDark ? "text-white/30" : "text-gray-400"}`}>
                <span className="col-span-1">#</span>
                <span className="col-span-1">Status</span>
                <span className="col-span-7">Title</span>
                <span className="col-span-3 text-right">Difficulty</span>
              </div>
              {filtered.map((p) => {
                const solved = solvedIds.has(p.id) || solvedIds.has(p.dbId);
                return (
                  <div
                    key={p.id}
                    className={`grid grid-cols-12 items-center px-6 py-3 transition-colors ${isDark ? "hover:bg-white/5" : "hover:bg-gray-50"}`}
                  >
                    <span className={`col-span-1 text-xs ${isDark ? "text-white/30" : "text-gray-400"}`}>{p.number}</span>
                    <span className="col-span-1">
                      {solved
                        ? <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        : <Circle className={`w-4 h-4 ${isDark ? "text-white/20" : "text-gray-300"}`} />
                      }
                    </span>
                    <span className="col-span-7">
                     {p.isDbProblem ? (
                       <Link
                         to={createPageUrl(`ProblemDetail?id=${p.dbId}`)}
                         className={`text-sm font-medium hover:text-blue-400 transition-colors ${isDark ? "text-white/80" : "text-gray-700"}`}
                       >{p.title}</Link>
                     ) : (
                       <Link
                         to={createPageUrl(`ProblemDetail?id=catalog&topic=${encodeURIComponent(selectedTopic)}&title=${encodeURIComponent(p.title)}`)}
                         className={`text-sm font-medium hover:text-blue-400 transition-colors ${isDark ? "text-white/70" : "text-gray-600"}`}
                       >{p.title}</Link>
                     )}
                    </span>
                    <div className="col-span-3 flex justify-end">
                      <DifficultyBadge difficulty={p.difficulty} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </GlassCard>
      </div>
    );
  }

  // Topics Grid
  return (
    <div className="space-y-8">
      <div>
        <h1 className={`text-3xl font-bold flex items-center gap-3 ${isDark ? "text-white" : "text-gray-900"}`}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center">
            <Grid3x3 className="w-5 h-5 text-white" />
          </div>
          Topics Dashboard
        </h1>
        <p className={`mt-2 ${isDark ? "text-white/50" : "text-gray-500"}`}>
          Choose a topic to explore problems, track progress, and improve your skills
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {TOPICS.map((topic) => {
          const count = topicCounts[topic.name] || 0;
          return (
            <button
              key={topic.name}
              onClick={() => { setSelectedTopic(topic.name); setSearchQuery(""); setDifficultyFilter("All"); }}
              className="group text-left"
            >
              <div
                className={`rounded-2xl p-5 transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-2xl ${
                  isDark
                    ? "bg-white/5 border border-white/10 hover:border-white/25 hover:bg-white/10"
                    : "bg-white border border-gray-100 shadow-md hover:shadow-xl hover:border-gray-200"
                }`}
                style={{ position: "relative", overflow: "hidden" }}
              >
                {/* Gradient glow bg */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`}
                  style={{ background: `linear-gradient(135deg, ${topic.color}15, ${topic.color}08)` }}
                />
                <div className="relative">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${topic.gradient} flex items-center justify-center text-xl mb-3 shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                    {topic.icon}
                  </div>
                  <p className={`text-sm font-bold leading-tight mb-1 ${isDark ? "text-white" : "text-gray-800"}`}>{topic.name}</p>
                  <p className={`text-xs ${isDark ? "text-white/40" : "text-gray-400"}`}>{count} problems</p>
                  <p className={`text-xs mt-1 leading-snug hidden sm:block ${isDark ? "text-white/30" : "text-gray-400"}`} style={{ fontSize: "10px" }}>
                    {topic.description.substring(0, 45)}...
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}