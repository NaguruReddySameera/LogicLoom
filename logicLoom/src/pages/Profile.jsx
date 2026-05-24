import React, { useState, useEffect } from "react";
import { base44 } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import { User, Code2, Flame, Trophy, Award, Calendar, ExternalLink } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import GlassCard from "../components/shared/GlassCard";
import StatCard from "../components/shared/StatCard";
import LoadingSpinner from "../components/shared/LoadingSpinner";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const { data: progress } = useQuery({
    queryKey: ["profileProgress", user?.email],
    queryFn: () => base44.entities.UserProgress.filter({ user_email: user.email }),
    enabled: !!user?.email,
  });

  const { data: badges } = useQuery({
    queryKey: ["profileBadges", user?.email],
    queryFn: () => base44.entities.UserBadge.filter({ user_email: user.email }),
    enabled: !!user?.email,
    initialData: [],
  });

  const { data: recentSubs } = useQuery({
    queryKey: ["profileSubs", user?.email],
    queryFn: () => base44.entities.Submission.filter({ created_by: user.email }, "-created_date", 10),
    enabled: !!user?.email,
    initialData: [],
  });

  const p = progress?.[0];

  const diffData = [
    { name: "Easy", value: p?.easy_solved || 0, color: "#10b981" },
    { name: "Medium", value: p?.medium_solved || 0, color: "#f59e0b" },
    { name: "Hard", value: p?.hard_solved || 0, color: "#ef4444" },
  ];

  const weeklyData = p?.weekly_activity || [
    { date: "Mon", count: 0 }, { date: "Tue", count: 0 },
    { date: "Wed", count: 0 }, { date: "Thu", count: 0 },
    { date: "Fri", count: 0 }, { date: "Sat", count: 0 },
    { date: "Sun", count: 0 },
  ];

  if (!user) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <GlassCard className="flex flex-col md:flex-row items-center gap-6">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-xl shadow-blue-200 flex-shrink-0">
          {p?.profile_photo ? (
            <img src={p.profile_photo} alt="" className="w-full h-full rounded-3xl object-cover" />
          ) : (
            <span className="text-4xl font-bold text-white">{user.full_name?.[0] || user.email?.[0] || "?"}</span>
          )}
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-2xl font-bold text-slate-800">{user.full_name || "User"}</h1>
          <p className="text-slate-500 text-sm">{user.email}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-3">
            {p?.github_link && (
              <a href={p.github_link} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1">
                <ExternalLink className="w-3 h-3" /> GitHub
              </a>
            )}
            {p?.linkedin_link && (
              <a href={p.linkedin_link} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1">
                <ExternalLink className="w-3 h-3" /> LinkedIn
              </a>
            )}
            {p?.website_link && (
              <a href={p.website_link} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1">
                <ExternalLink className="w-3 h-3" /> Website
              </a>
            )}
          </div>
        </div>
      </GlassCard>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Code2} label="Problems Solved" value={p?.problems_solved || 0} color="blue" />
        <StatCard icon={Flame} label="Current Streak" value={`${p?.current_streak || 0}d`} color="amber" />
        <StatCard icon={Trophy} label="Total Points" value={p?.total_points || 0} color="purple" />
        <StatCard icon={Award} label="Badges Earned" value={badges.length} color="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Difficulty Pie */}
        <GlassCard>
          <h3 className="font-semibold text-slate-800 mb-4">Difficulty Distribution</h3>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={diffData} dataKey="value" innerRadius={45} outerRadius={70} paddingAngle={4}>
                  {diffData.map((d, i) => (
                    <Cell key={i} fill={d.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3">
              {diffData.map((d) => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-sm text-slate-600">{d.name}: <strong>{d.value}</strong></span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Weekly Activity */}
        <GlassCard>
          <h3 className="font-semibold text-slate-800 mb-4">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Badges */}
      {badges.length > 0 && (
        <GlassCard>
          <h3 className="font-semibold text-slate-800 mb-4">Earned Badges</h3>
          <div className="flex flex-wrap gap-3">
            {badges.map((b) => (
              <div key={b.id} className="flex items-center gap-2 px-3 py-2 bg-amber-50 rounded-xl">
                <Award className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-medium text-slate-700">{b.badge_name}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Recent Submissions */}
      {recentSubs.length > 0 && (
        <GlassCard>
          <h3 className="font-semibold text-slate-800 mb-4">Recent Submissions</h3>
          <div className="space-y-2">
            {recentSubs.map((s) => (
              <div key={s.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div>
                  <p className="text-sm font-medium text-slate-700">{s.problem_title}</p>
                  <p className="text-xs text-slate-400">{s.language}</p>
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${s.status === "Accepted" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}