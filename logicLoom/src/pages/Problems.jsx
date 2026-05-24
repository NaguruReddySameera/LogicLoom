import React, { useState, useMemo, useEffect } from "react";
import { base44 } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { flattenCatalogProblemsForList, mergeDbAndCatalogProblems } from "@/lib/staticProblems";
import { Search, Filter, CheckCircle2, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import DifficultyBadge from "../components/shared/DifficultyBadge";
import TopicBadge from "../components/shared/TopicBadge";
import GlassCard from "../components/shared/GlassCard";
import LoadingSpinner from "../components/shared/LoadingSpinner";
import EmptyState from "../components/shared/EmptyState";
import { useTheme } from "../components/theme/ThemeContext";

const ALL_TOPICS = [
  "Arrays", "Strings", "Hash Map", "HashMap", "Trees", "Graphs", "Dynamic Programming",
  "Binary Search", "Stack", "Queue", "Linked List", "Sorting", "Two Pointers",
  "Searching", "Math", "Recursion", "Greedy", "Backtracking", "Sliding Window",
  "Loops", "Conditionals", "Characters"
];

export default function Problems() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [topic, setTopic] = useState("all");
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 30;

  useEffect(() => {
    const q = searchParams.get("search");
    if (q != null && q !== "") {
      setSearch(q);
      setPage(0);
    }
  }, [searchParams]);

  const { data: dbProblems, isLoading } = useQuery({
    queryKey: ["problems"],
    queryFn: () => base44.entities.Problem.list("-created_date", 500),
    initialData: [],
  });

  const catalogList = useMemo(() => flattenCatalogProblemsForList(), []);
  const problems = useMemo(
    () => mergeDbAndCatalogProblems(dbProblems, catalogList),
    [dbProblems, catalogList]
  );

  const filtered = problems.filter((p) => {
    const matchSearch = !search || p.title?.toLowerCase().includes(search.toLowerCase());
    const matchDiff = difficulty === "all" || p.difficulty === difficulty;
    const matchTopic =
      topic === "all" ||
      p.topic === topic ||
      (topic === "HashMap" && p.topic === "Hash Map");
    return matchSearch && matchDiff && matchTopic;
  });

  const paged = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div>
        <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Problems</h1>
        <p className={`mt-1 ${isDark ? "text-white/50" : "text-gray-500"}`}>{filtered.length} problems available</p>
      </div>

      {/* Filters */}
      <GlassCard className={`flex flex-col md:flex-row gap-4 ${isDark ? "" : "!bg-white !border-gray-100 shadow-md"}`}>
        <div className="relative flex-1">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? "text-white/40" : "text-gray-400"}`} />
          <Input
            placeholder="Search problems..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            className={`pl-10 ${isDark ? "bg-white/10 border-white/20 text-white placeholder:text-white/40" : "bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400"}`}
          />
        </div>
        <Select value={difficulty} onValueChange={(v) => { setDifficulty(v); setPage(0); }}>
          <SelectTrigger className={`w-full md:w-40 ${isDark ? "bg-white/10 border-white/20 text-white" : "bg-gray-50 border-gray-200 text-gray-700"}`}>
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="Easy">Easy</SelectItem>
            <SelectItem value="Medium">Medium</SelectItem>
            <SelectItem value="Hard">Hard</SelectItem>
          </SelectContent>
        </Select>
        <Select value={topic} onValueChange={(v) => { setTopic(v); setPage(0); }}>
          <SelectTrigger className={`w-full md:w-52 ${isDark ? "bg-white/10 border-white/20 text-white" : "bg-gray-50 border-gray-200 text-gray-700"}`}>
            <SelectValue placeholder="Topic" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Topics</SelectItem>
            {ALL_TOPICS.map((t) => (
              <SelectItem key={t} value={t}>{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </GlassCard>

      {/* Problem List */}
      {isLoading && problems.length === 0 ? (
        <LoadingSpinner />
      ) : paged.length === 0 ? (
        <EmptyState icon={Filter} title="No problems found" description="Try adjusting your filters" />
      ) : (
        <GlassCard className={`p-0 overflow-hidden ${isDark ? "" : "!bg-white !border-gray-100 shadow-md"}`}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${isDark ? "border-white/10" : "border-gray-100"}`}>
                  <th className={`text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider ${isDark ? "text-white/40" : "text-gray-400"}`}>#</th>
                  <th className={`text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider ${isDark ? "text-white/40" : "text-gray-400"}`}>Title</th>
                  <th className={`text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider hidden md:table-cell ${isDark ? "text-white/40" : "text-gray-400"}`}>Topic</th>
                  <th className={`text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider ${isDark ? "text-white/40" : "text-gray-400"}`}>Difficulty</th>
                  <th className={`text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider hidden lg:table-cell ${isDark ? "text-white/40" : "text-gray-400"}`}>Acceptance</th>
                </tr>
              </thead>
              <tbody>
                {paged.map((p, idx) => (
                  <tr key={p.id} className={`border-b transition-colors group ${isDark ? "border-white/5 hover:bg-white/10" : "border-gray-50 hover:bg-gray-50"}`}>
                    <td className="py-3 px-4">
                      <span className={`text-xs font-mono font-semibold ${isDark ? "text-white/30" : "text-gray-400"}`}>
                        {page * PAGE_SIZE + idx + 1}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <Link
                        to={createPageUrl(
                          p._fromCatalog
                            ? `ProblemDetail?id=catalog&topic=${encodeURIComponent(p.topic)}&title=${encodeURIComponent(p.title)}`
                            : `ProblemDetail?id=${p.id}`
                        )}
                        className={`text-sm font-medium group-hover:text-blue-500 transition-colors flex items-center gap-1 ${isDark ? "text-white/80" : "text-gray-700"}`}
                      >
                        {p.title}
                        <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell">
                      <TopicBadge topic={p.topic} />
                    </td>
                    <td className="py-3 px-4">
                      <DifficultyBadge difficulty={p.difficulty} />
                    </td>
                    <td className="py-3 px-4 hidden lg:table-cell">
                      <span className={`text-xs ${isDark ? "text-white/30" : "text-gray-400"}`}>{p.acceptance_rate || Math.floor(Math.random() * 40 + 30)}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className={`flex items-center justify-center gap-2 py-4 border-t ${isDark ? "border-white/10" : "border-gray-100"}`}>
              <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage(page - 1)} className={isDark ? "border-white/20 text-white/70 hover:bg-white/10" : "border-gray-200 text-gray-600"}>Previous</Button>
              <span className={`text-sm ${isDark ? "text-white/50" : "text-gray-500"}`}>Page {page + 1} of {totalPages}</span>
              <Button variant="outline" size="sm" disabled={page >= totalPages - 1} onClick={() => setPage(page + 1)} className={isDark ? "border-white/20 text-white/70 hover:bg-white/10" : "border-gray-200 text-gray-600"}>Next</Button>
            </div>
          )}
        </GlassCard>
      )}
    </div>
  );
}