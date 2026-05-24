import React, { useState, useEffect } from "react";
import { base44 } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import { Award, Lock, CheckCircle2, Zap, Flame, Code2, GitBranch, Star } from "lucide-react";
import GlassCard from "../components/shared/GlassCard";
import { useTheme } from "../components/theme/ThemeContext";

const ALL_BADGES = [
  { name: "First Solve", description: "Solve your first problem", icon: "zap", color: "from-blue-400 to-blue-600", criteria: 1 },
  { name: "10 Problems", description: "Solve 10 problems", icon: "code", color: "from-green-400 to-green-600", criteria: 10 },
  { name: "50 Problems", description: "Solve 50 problems", icon: "code", color: "from-emerald-400 to-emerald-600", criteria: 50 },
  { name: "100 Problems", description: "Solve 100 problems", icon: "code", color: "from-teal-400 to-teal-600", criteria: 100 },
  { name: "200 Problems", description: "Solve 200 problems", icon: "star", color: "from-amber-400 to-amber-600", criteria: 200 },
  { name: "500 Problems", description: "Solve 500 problems", icon: "star", color: "from-orange-400 to-orange-600", criteria: 500 },
  { name: "7 Day Streak", description: "Code for 7 days straight", icon: "flame", color: "from-red-400 to-red-600", criteria: 7, type: "streak" },
  { name: "30 Day Streak", description: "Code for 30 days straight", icon: "flame", color: "from-rose-400 to-rose-600", criteria: 30, type: "streak" },
  { name: "DP Master", description: "Solve 50 Dynamic Programming problems", icon: "branch", color: "from-purple-400 to-purple-600", criteria: 50, topic: "Dynamic Programming" },
  { name: "Graph Expert", description: "Solve 50 Graph problems", icon: "branch", color: "from-cyan-400 to-cyan-600", criteria: 50, topic: "Graphs" },
  { name: "Array Wizard", description: "Solve 100 Array problems", icon: "code", color: "from-indigo-400 to-indigo-600", criteria: 100, topic: "Arrays" },
  { name: "String Master", description: "Solve 100 String problems", icon: "code", color: "from-violet-400 to-violet-600", criteria: 100, topic: "Strings" },
];

const iconMap = {
  zap: Zap,
  code: Code2,
  flame: Flame,
  branch: GitBranch,
  star: Star,
};

export default function Badges() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const { data: userBadges } = useQuery({
    queryKey: ["userBadges", user?.email],
    queryFn: () => base44.entities.UserBadge.filter({ user_email: user.email }),
    enabled: !!user?.email,
    initialData: [],
  });

  const { data: progress } = useQuery({
    queryKey: ["badgeProgress", user?.email],
    queryFn: () => base44.entities.UserProgress.filter({ user_email: user.email }),
    enabled: !!user?.email,
  });

  const userProgress = progress?.[0];
  const earnedNames = userBadges.map(b => b.badge_name);

  return (
    <div className="space-y-6">
      <div>
        <h1 className={`text-3xl font-bold flex items-center gap-3 ${isDark ? "text-white" : "text-gray-900"}`}>
          <Award className="w-8 h-8 text-amber-500" /> Badges & Achievements
        </h1>
        <p className={`mt-1 ${isDark ? "text-white/50" : "text-gray-500"}`}>Earn badges by solving problems and building streaks</p>
      </div>

      <div className="flex gap-3 text-sm">
        <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full font-medium">
          {earnedNames.length} Earned
        </span>
        <span className={`px-3 py-1 rounded-full font-medium ${isDark ? "bg-white/10 text-white/50" : "bg-gray-100 text-gray-500"}`}>
          {ALL_BADGES.length - earnedNames.length} Locked
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ALL_BADGES.map((badge) => {
          const earned = earnedNames.includes(badge.name);
          const IconComp = iconMap[badge.icon] || Award;
          let progressValue = 0;
          if (userProgress) {
            if (badge.type === "streak") {
              progressValue = userProgress.max_streak || 0;
            } else if (badge.topic) {
              progressValue = userProgress.topic_stats?.[badge.topic] || 0;
            } else {
              progressValue = userProgress.problems_solved || 0;
            }
          }
          const pct = Math.min((progressValue / badge.criteria) * 100, 100);

          return (
            <GlassCard key={badge.name} className={`relative overflow-hidden ${earned ? "" : "opacity-70"} ${isDark ? "" : "!bg-white !border-gray-100 shadow-md"}`}>
              {earned && (
                <div className="absolute top-3 right-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                </div>
              )}
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${badge.color} flex items-center justify-center shadow-lg flex-shrink-0 ${!earned ? "grayscale" : ""}`}>
                  {earned ? <IconComp className="w-7 h-7 text-white" /> : <Lock className="w-6 h-6 text-white/70" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`font-semibold text-sm ${isDark ? "text-white" : "text-gray-800"}`}>{badge.name}</h3>
                  <p className={`text-xs mt-0.5 ${isDark ? "text-white/50" : "text-gray-500"}`}>{badge.description}</p>
                  <div className="mt-2">
                    <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? "bg-white/10" : "bg-gray-100"}`}>
                      <div className={`h-full rounded-full bg-gradient-to-r ${badge.color} transition-all duration-500`} style={{ width: `${pct}%` }} />
                    </div>
                    <p className={`text-[10px] mt-0.5 ${isDark ? "text-white/30" : "text-gray-400"}`}>{progressValue}/{badge.criteria}</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}