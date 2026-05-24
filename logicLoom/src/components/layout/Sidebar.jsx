import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  LayoutDashboard, Code2, BookOpen, Trophy, Award, Cpu,
  MessageSquare, Building2, Flame, ChevronLeft,
  ChevronRight, Swords, Settings, User, LogOut, Grid3x3, Lightbulb, Map, Brain
} from "lucide-react";
import { api } from "@/api/client";
import { useAuth } from "@/lib/AuthContext";
import { useTheme } from "../theme/ThemeContext";
import ThemeToggle from "../theme/ThemeToggle";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, page: "Dashboard" },
  { name: "Roadmap", icon: Map, page: "Roadmap" },
  { name: "Topics", icon: Grid3x3, page: "Topics" },
  { name: "Logic Building", icon: Brain, page: "LogicBuilding" },
  { name: "Practice Arena", icon: Swords, page: "PracticeArena" },
  { name: "Problems", icon: Code2, page: "Problems" },
  { name: "Daily Challenge", icon: Flame, page: "DailyChallenge" },
  { name: "Courses", icon: BookOpen, page: "Courses" },
  { name: "AI Interview", icon: Cpu, page: "AllInterview" },
  { name: "Contests", icon: Swords, page: "Contests" },
  { name: "Leaderboard", icon: Trophy, page: "Leaderboard" },
  { name: "Badges", icon: Award, page: "Badges" },
  { name: "Companies", icon: Building2, page: "Companies" },
  { name: "Discussions", icon: MessageSquare, page: "Discussions" },
];

const bottomItems = [
  { name: "Profile", icon: User, page: "Profile" },
  { name: "Settings", icon: Settings, page: "SettingsPage" },
];

export default function Sidebar({ currentPageName }) {
  const [collapsed, setCollapsed] = useState(false);
  const { theme } = useTheme();
  const { isAuthenticated } = useAuth();
  const isDark = theme === "dark";

  const sidebarStyle = isDark
    ? {
        background: "rgba(15, 23, 42, 0.9)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderRight: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "4px 0 24px rgba(0,0,0,0.4)"
      }
    : {
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderRight: "1px solid rgba(0,0,0,0.08)",
        boxShadow: "4px 0 24px rgba(0,0,0,0.08)"
      };

  return (
    <aside
      className={`fixed left-0 top-0 h-screen z-50 flex flex-col transition-all duration-300 ${collapsed ? "w-[72px]" : "w-[240px]"}`}
      style={sidebarStyle}
    >
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 h-16 border-b ${isDark ? "border-white/10" : "border-gray-100"}`}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-yellow-500/30">
          <Lightbulb className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <span className="text-lg font-bold bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
            LogicLoom
          </span>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto scrollbar-thin">
        {navItems.map((item) => {
          const isActive = currentPageName === item.page;
          return (
            <Link
              key={item.page}
              to={createPageUrl(item.page)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                ${isActive
                  ? "text-white shadow-lg"
                  : isDark
                    ? "text-white/60 hover:text-white hover:bg-white/10"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                }`}
              style={isActive ? {
                background: "linear-gradient(135deg, rgba(99,102,241,0.8), rgba(59,130,246,0.8))",
                boxShadow: "0 4px 15px rgba(99,102,241,0.35)",
              } : {}}
              title={collapsed ? item.name : ""}
            >
              <item.icon className={`w-[18px] h-[18px] flex-shrink-0 ${isActive ? "text-white" : isDark ? "text-white/50 group-hover:text-white" : "text-gray-400 group-hover:text-gray-700"}`} />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      {!collapsed && (
        <div className={`px-4 py-3 border-t ${isDark ? "border-white/10" : "border-gray-100"}`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-medium ${isDark ? "text-white/40" : "text-gray-400"}`}>
              {isDark ? "Dark Mode" : "Light Mode"}
            </span>
            <ThemeToggle />
          </div>
        </div>
      )}

      {/* Bottom Items */}
      <div className={`border-t py-3 px-2 space-y-0.5 ${isDark ? "border-white/10" : "border-gray-100"}`}>
        {bottomItems.map((item) => {
          const isActive = currentPageName === item.page;
          return (
            <Link
              key={item.page}
              to={createPageUrl(item.page)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive
                  ? "text-white"
                  : isDark ? "text-white/60 hover:text-white hover:bg-white/10" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                }`}
              style={isActive ? { background: "linear-gradient(135deg, rgba(99,102,241,0.8), rgba(59,130,246,0.8))" } : {}}
              title={collapsed ? item.name : ""}
            >
              <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
        {isAuthenticated ? (
          <button
            type="button"
            onClick={() => api.auth.logout()}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium w-full transition-all ${
              isDark ? "text-white/60 hover:bg-red-500/20 hover:text-red-400" : "text-gray-500 hover:bg-red-50 hover:text-red-500"
            }`}
            title={collapsed ? "Logout" : ""}
          >
            <LogOut className="w-[18px] h-[18px] flex-shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        ) : (
          <Link
            to="/login"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              isDark ? "text-white/60 hover:text-white hover:bg-white/10" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
            }`}
            title={collapsed ? "Sign in" : ""}
          >
            <User className="w-[18px] h-[18px] flex-shrink-0" />
            {!collapsed && <span>Sign in</span>}
          </Link>
        )}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full border shadow-lg flex items-center justify-center transition-all hover:scale-110"
        style={{
          background: isDark ? "rgba(99,102,241,0.8)" : "white",
          borderColor: isDark ? "rgba(255,255,255,0.2)" : "#e2e8f0",
          backdropFilter: "blur(10px)"
        }}
      >
        {collapsed
          ? <ChevronRight className={`w-3 h-3 ${isDark ? "text-white" : "text-gray-600"}`} />
          : <ChevronLeft className={`w-3 h-3 ${isDark ? "text-white" : "text-gray-600"}`} />
        }
      </button>
    </aside>
  );
}