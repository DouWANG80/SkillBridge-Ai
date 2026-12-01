"use client";

import { useState } from "react";
import {
  Activity,
  LayoutGrid,
  ScanSearch,
  CalendarRange,
  Sparkles,
  BookOpen,
  KeyRound,
  CheckCircle2,
  AlertTriangle,
  LogOut,
  Heart,
  Settings,
  ChevronDown,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Overview", icon: LayoutGrid },
  { id: "profile", label: "Diagnostics", icon: ScanSearch },
  { id: "roadmap", label: "30-Day Sprint", icon: CalendarRange },
  { id: "quiz", label: "Quiz Lab", icon: Sparkles },
  { id: "courses", label: "Courses & Notes", icon: BookOpen },
];

export default function Navbar({
  activeTab,
  onSelectTab,
  apiHealth,
  onOpenApiModal,
  onOpenSettings,
  onOpenFavorites,
  favoritesCount = 0,
  readinessScore = null,
  session,
  onLogout,
}) {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const isConnected = apiHealth?.configured === true;
  const initials = (session?.name || "S")
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onSelectTab("dashboard")}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/20 transition-transform group-hover:scale-105">
              <Activity className="h-5 w-5 text-zinc-950 stroke-[2.5]" />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-[#09090b]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold tracking-tight text-white">
                  SYNAPSE
                </span>
                <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300 border border-amber-400/30">
                  AI
                </span>
              </div>
              <p className="hidden sm:block text-[11px] text-zinc-400">
                Skill Diagnostics & Mastery
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-xl bg-zinc-900/90 p-1 border border-white/10"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 shadow-sm"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.05] border border-transparent"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Status & Profile Hover Index */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenApiModal}
              title="Inspect Gemini API setup status"
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold border transition-all cursor-pointer ${
                apiHealth === null
                  ? "border-zinc-700 bg-zinc-800/70 text-zinc-300"
                  : isConnected
                    ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                    : "border-amber-400/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
              }`}
            >
              {apiHealth === null ? (
                <KeyRound className="h-3.5 w-3.5 animate-pulse" />
              ) : isConnected ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
              )}
              <span className="hidden sm:inline">
                {apiHealth === null
                  ? "CHECKING"
                  : isConnected
                    ? "GEMINI LIVE"
                    : "KEY NEEDED"}
              </span>
            </button>

            {session && (
              <div
                className="relative"
                onMouseEnter={() => setProfileMenuOpen(true)}
                onMouseLeave={() => setProfileMenuOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
                  aria-expanded={profileMenuOpen}
                  aria-haspopup="menu"
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-zinc-900/95 px-2.5 py-1.5 text-xs hover:border-emerald-400/45 transition-all cursor-pointer"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-amber-400 text-[10px] font-bold text-zinc-950">
                    {initials}
                  </span>
                  <div className="hidden sm:flex flex-col items-start leading-tight">
                    <span className="max-w-[96px] truncate font-semibold text-white">
                      {session.name.split(" ")[0]}
                    </span>
                    <span className="font-mono text-[9px] text-zinc-400">
                      {session.isDemo ? "DEMO" : "PROFILE"}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 ${
                      profileMenuOpen ? "rotate-180 text-emerald-300" : ""
                    }`}
                  />
                </button>

                {/* Hover & Click Profile Index Dropdown */}
                {profileMenuOpen && (
                  <div className="absolute right-0 top-full pt-2 w-64 z-50">
                    <div
                      role="menu"
                      className="glass-card animate-dropdown rounded-2xl p-2 shadow-2xl border border-white/15"
                    >
                      {/* Profile Summary Header */}
                      <div className="rounded-xl bg-[#09090b]/80 p-3 mb-1.5 border border-white/10">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold text-white truncate">
                            {session.name}
                          </p>
                          {readinessScore !== null && (
                            <span className="rounded bg-emerald-500/15 border border-emerald-400/30 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                              {readinessScore}% FIT
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                          {session.email}
                        </p>
                        <p className="font-mono text-[10px] text-amber-300/90 mt-1">
                          {session.role || "Student"}
                        </p>
                      </div>

                      {/* Profile Index Options */}
                      <div className="space-y-0.5 text-xs">
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            onOpenFavorites();
                          }}
                          className="w-full flex items-center justify-between rounded-xl px-3 py-2 text-zinc-200 hover:bg-emerald-500/15 hover:text-emerald-200 transition-colors cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <Heart className="h-4 w-4 text-rose-400" />
                            <span>My Favourites</span>
                          </span>
                          <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-200">
                            {favoritesCount}
                          </span>
                        </button>

                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            onSelectTab("courses");
                          }}
                          className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-zinc-200 hover:bg-emerald-500/15 hover:text-emerald-200 transition-colors cursor-pointer"
                        >
                          <BookOpen className="h-4 w-4 text-emerald-400" />
                          <span>Free Courses & Notes</span>
                        </button>

                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            onSelectTab("profile");
                          }}
                          className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-zinc-200 hover:bg-emerald-500/15 hover:text-emerald-200 transition-colors cursor-pointer"
                        >
                          <ScanSearch className="h-4 w-4 text-amber-300" />
                          <span>Skill Diagnostics</span>
                        </button>

                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            onOpenSettings();
                          }}
                          className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-zinc-200 hover:bg-emerald-500/15 hover:text-emerald-200 transition-colors cursor-pointer"
                        >
                          <Settings className="h-4 w-4 text-zinc-300" />
                          <span>Settings & Preferences</span>
                        </button>

                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            onOpenApiModal();
                          }}
                          className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-zinc-200 hover:bg-emerald-500/15 hover:text-emerald-200 transition-colors cursor-pointer"
                        >
                          <KeyRound className="h-4 w-4 text-emerald-300" />
                          <span>Gemini API Status</span>
                        </button>
                      </div>

                      <div className="mt-1.5 pt-1.5 border-t border-white/10">
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            onLogout();
                          }}
                          className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/15 transition-colors cursor-pointer"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Mobile / Tablet Navigation Bar */}
        <nav
          aria-label="Mobile navigation"
          className="flex lg:hidden items-center gap-1 overflow-x-auto pb-2.5 pt-1"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40"
                    : "bg-white/[0.04] text-zinc-300 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
