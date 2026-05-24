import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full transition-all duration-300 flex items-center px-1"
      style={{
        background: theme === "dark"
          ? "linear-gradient(135deg, #6366f1, #3b82f6)"
          : "linear-gradient(135deg, #f59e0b, #fbbf24)",
        boxShadow: theme === "dark"
          ? "0 0 12px rgba(99,102,241,0.5)"
          : "0 0 12px rgba(245,158,11,0.4)"
      }}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <span
        className="w-5 h-5 rounded-full bg-white flex items-center justify-center transition-all duration-300 shadow-md"
        style={{ transform: theme === "dark" ? "translateX(28px)" : "translateX(0)" }}
      >
        {theme === "dark"
          ? <Moon className="w-3 h-3 text-indigo-600" />
          : <Sun className="w-3 h-3 text-amber-500" />
        }
      </span>
    </button>
  );
}