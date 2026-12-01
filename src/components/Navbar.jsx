"use client";

import {
  Activity,
  LayoutGrid,
  ScanSearch,
  CalendarRange,
  Sparkles,
  KeyRound,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  LogOut,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Overview", icon: LayoutGrid },
  { id: "profile", label: "Diagnostics", icon: ScanSearch },
  { id: "roadmap", label: "30-Day Sprint", icon: CalendarRange },
  { id: "quiz", label: "Quiz Lab", icon: Sparkles },
];

export default function Navbar({
  activeTab,
  onSelectTab,
  apiHealth,
  onOpenApiModal,
  onResetAll,
  session,
  onLogout,
}) {
  const isConnected = apiHealth?.configured === true;
  const initials = (session?.name || "L")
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
                  LearnPulse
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
            className="hidden md:flex items-center gap-1 rounded-xl bg-zinc-900/90 p-1 border border-white/10"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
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

          {/* Status & Actions */}
          <div className="flex items-center gap-2">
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

            <button
              type="button"
              onClick={onResetAll}
              title="Reset saved local progress"
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:bg-white/[0.09] hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Reset</span>
            </button>

            {session && (
              <div className="flex items-center gap-1.5 pl-1.5 border-l border-white/10">
                <div
                  title={`${session.name} (${session.email})`}
                  className="hidden sm:flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900/90 px-2.5 py-1 text-xs"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-amber-400 text-[10px] font-bold text-zinc-950">
                    {initials}
                  </span>
                  <span className="max-w-[90px] truncate font-medium text-zinc-200">
                    {session.name.split(" ")[0]}
                  </span>
                  {session.isDemo && (
                    <span className="rounded bg-amber-500/20 px-1 py-0.5 font-mono text-[9px] font-semibold uppercase text-amber-200">
                      Demo
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onLogout}
                  title="Sign out"
                  className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:border-rose-400/40 hover:bg-rose-500/15 hover:text-rose-200 transition-colors cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden lg:inline">Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <nav
          aria-label="Mobile navigation"
          className="flex md:hidden items-center gap-1 overflow-x-auto pb-2.5 pt-1"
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
