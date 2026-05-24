import React, { useState } from "react";
import { base44 } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import { Trophy, Medal, Crown, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GlassCard from "../components/shared/GlassCard";
import LoadingSpinner from "../components/shared/LoadingSpinner";

export default function Leaderboard() {
  const { data: progressList, isLoading } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: () => base44.entities.UserProgress.list("-total_points", 50),
    initialData: [],
  });

  const getRankIcon = (i) => {
    if (i === 0) return <Crown className="w-5 h-5 text-amber-500" />;
    if (i === 1) return <Medal className="w-5 h-5 text-slate-400" />;
    if (i === 2) return <Medal className="w-5 h-5 text-amber-700" />;
    return <span className="text-sm font-bold text-slate-400 w-5 text-center">{i + 1}</span>;
  };

  const podiumColors = ["from-amber-400 to-amber-500", "from-slate-300 to-slate-400", "from-amber-600 to-amber-700"];

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <Trophy className="w-8 h-8 text-amber-500" /> Leaderboard
        </h1>
        <p className="text-slate-500 mt-1">Top coders on LogicLoom</p>
      </div>

      {/* Top 3 Podium */}
      {progressList.length >= 3 && (
        <div className="flex items-end justify-center gap-4 h-56">
          {[1, 0, 2].map((rank) => {
            const p = progressList[rank];
            if (!p) return null;
            const heights = ["h-40", "h-32", "h-24"];
            return (
              <div key={rank} className="flex flex-col items-center">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${podiumColors[rank]} flex items-center justify-center text-white font-bold text-lg shadow-lg mb-2`}>
                  {p.user_email?.[0]?.toUpperCase() || "?"}
                </div>
                <p className="text-xs font-medium text-slate-700 mb-1 truncate max-w-[100px]">{p.user_email?.split("@")[0]}</p>
                <p className="text-xs text-slate-400 mb-2">{p.total_points || 0} pts</p>
                <div className={`w-24 ${heights[rank]} rounded-t-xl bg-gradient-to-b ${podiumColors[rank]} flex items-center justify-center`}>
                  <span className="text-white font-bold text-xl">#{rank + 1}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Tabs defaultValue="global">
        <TabsList className="bg-white/60">
          <TabsTrigger value="global">Global</TabsTrigger>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
        </TabsList>

        {["global", "weekly", "monthly"].map((period) => (
          <TabsContent key={period} value={period}>
            <GlassCard className="p-0 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase w-16">Rank</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">User</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase hidden md:table-cell">Solved</th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {progressList.map((p, i) => (
                    <tr key={p.id} className={`border-b border-slate-50 hover:bg-blue-50/30 transition-colors ${i < 3 ? "bg-amber-50/20" : ""}`}>
                      <td className="py-3 px-4">{getRankIcon(i)}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                            {p.user_email?.[0]?.toUpperCase()}
                          </div>
                          <span className="text-sm font-medium text-slate-700">{p.user_email?.split("@")[0] || "User"}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <span className="text-sm text-slate-500">{p.problems_solved || 0}</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="text-sm font-semibold text-slate-700">{p.total_points || 0}</span>
                      </td>
                    </tr>
                  ))}
                  {progressList.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-12 text-center text-slate-400 text-sm">No data yet. Start solving problems!</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </GlassCard>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}