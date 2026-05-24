import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  LayoutDashboard, Code2, BookOpen, Trophy, Award, Cpu,
  MessageSquare, Building2, Flame, Swords, Settings, User,
  Menu, X, LogOut, Grid3x3, Lightbulb, Map, Brain
} from "lucide-react";
import { api } from "@/api/client";
import { useTheme } from "../theme/ThemeContext";
import ThemeToggle from "../theme/ThemeToggle";

const allItems = [
  { name: "Dashboard", icon: LayoutDashboard, page: "Dashboard" },
  { name: "Roadmap", icon: Map, page: "Roadmap" },
  { name: "Topics", icon: Grid3x3, page: "Topics" },
  { name: "Logic Building", icon: Brain, page: "LogicBuilding" },
  { name: "Problems", icon: Code2, page: "Problems" },
  { name: "Daily Challenge", icon: Flame, page: "DailyChallenge" },
  { name: "Courses", icon: BookOpen, page: "Courses" },
  { name: "AI Interview", icon: Cpu, page: "AllInterview" },
  { name: "Contests", icon: Swords, page: "Contests" },
  { name: "Leaderboard", icon: Trophy, page: "Leaderboard" },
  { name: "Badges", icon: Award, page: "Badges" },
  { name: "Companies", icon: Building2, page: "Companies" },
  { name: "Discussions", icon: MessageSquare, page: "Discussions" },
  { name: "Profile", icon: User, page: "Profile" },
  { name: "Settings", icon: Settings, page: "SettingsPage" },
];

export default function MobileNav({ currentPageName }) {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const headerStyle = isDark
    ? { background: "rgba(15,23,42,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }
    : { background: "rgba(255,255,255,0.97)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(0,0,0,0.08)" };

  const menuStyle = isDark
    ? { background: "rgba(15,23,42,0.98)", backdropFilter: "blur(20px)" }
    : { background: "rgba(248,250,252,0.98)", backdropFilter: "blur(20px)" };

  return (
    <>
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 z-50 flex items-center justify-between px-4" style={headerStyle}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-md">
            <Lightbulb className="w-4 h-4 text-white" />
          </div>
          <span className={`font-bold bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent`}>
            LogicLoom
          </span>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button onClick={() => setOpen(!open)} className={`p-1 ${isDark ? "text-white" : "text-gray-700"}`}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden fixed inset-0 z-40 pt-14 overflow-y-auto" style={menuStyle}>
          <nav className="p-4 space-y-1">
            {allItems.map((item) => {
              const isActive = currentPageName === item.page;
              return (
                <Link
                  key={item.page}
                  to={createPageUrl(item.page)}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                    ${isActive
                      ? "text-white"
                      : isDark ? "text-white/60 hover:text-white hover:bg-white/10" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                    }`}
                  style={isActive ? { background: "linear-gradient(135deg, rgba(99,102,241,0.8), rgba(59,130,246,0.8))" } : {}}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => api.auth.logout()}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium w-full ${
                isDark ? "text-red-400 hover:bg-red-500/20" : "text-red-500 hover:bg-red-50"
              }`}
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </nav>
        </div>
      )}
    </>
  );
}