import React from "react";
import Sidebar from "./components/layout/Sidebar";
import MobileNav from "./components/layout/MobileNav";
import { ThemeProvider, useTheme } from "./components/theme/ThemeContext";

function AppLayout({ children, currentPageName }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const bgStyle = isDark
    ? {
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #020617 100%)",
        backgroundAttachment: "fixed",
      }
    : {
        background: "linear-gradient(135deg, #f8fafc 0%, #eef2ff 50%, #e0f2fe 100%)",
        backgroundAttachment: "fixed",
      };

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={bgStyle}
    >
      <style>{`
        html { scroll-behavior: smooth; }
        * { transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease; }
        [data-theme="light"] body { color: #1e293b; }
      `}</style>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar currentPageName={currentPageName} />
      </div>

      {/* Mobile Nav */}
      <MobileNav currentPageName={currentPageName} />

      {/* Main Content */}
      <main className="lg:ml-[240px] pt-14 lg:pt-0 min-h-screen">
        <div className={`p-4 md:p-6 lg:p-8 max-w-[1400px] mx-auto ${isDark ? "text-white" : "text-gray-900"}`}>
          {children}
        </div>
      </main>
    </div>
  );
}

export default function Layout({ children, currentPageName }) {
  return (
    <ThemeProvider>
      <AppLayout currentPageName={currentPageName}>{children}</AppLayout>
    </ThemeProvider>
  );
}