"use client";

import {
  BrainCircuit,
  LayoutDashboard,
  UserCheck,
  Map,
  Sparkles,
  KeyRound,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "profile", label: "Skill Gap AI", icon: UserCheck },
  { id: "roadmap", label: "30-Day Roadmap", icon: Map },
  { id: "quiz", label: "AI Quiz Lab", icon: Sparkles },
];

export default function Navbar({
  activeTab,
  onSelectTab,
  apiHealth,
  onOpenApiModal,
  onResetAll,
}) {
  const isConnected = apiHealth?.configured === true;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060918]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onSelectTab("dashboard")}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 via-indigo-600 to-cyan-500 shadow-lg shadow-purple-500/25 transition-transform group-hover:scale-105">
              <BrainCircuit className="h-5 w-5 text-white" />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-cyan-400 ring-2 ring-[#060918]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold tracking-tight text-white">
                  SkillBridge
                </span>
                <span className="rounded-md bg-cyan-500/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300 border border-cyan-400/30">
                  AI
                </span>
              </div>
              <p className="hidden sm:block text-xs text-slate-400">
                Career Gap & Learning Mentor
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-xl bg-white/[0.04] p-1 border border-white/10"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-purple-600/90 to-cyan-500/80 text-white shadow-md shadow-purple-500/20"
                      : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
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
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition-all cursor-pointer ${
                apiHealth === null
                  ? "border-slate-700 bg-slate-800/70 text-slate-300"
                  : isConnected
                    ? "border-cyan-400/30 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20"
                    : "border-amber-400/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
              }`}
            >
              {apiHealth === null ? (
                <KeyRound className="h-3.5 w-3.5 animate-pulse" />
              ) : isConnected ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
              ) : (
                <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
              )}
              <span className="hidden sm:inline">
                {apiHealth === null
                  ? "Checking AI..."
                  : isConnected
                    ? "Gemini Ready"
                    : "API Key Needed"}
              </span>
            </button>

            <button
              type="button"
              onClick={onResetAll}
              title="Reset saved local progress"
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/[0.09] hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">Reset</span>
            </button>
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
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-purple-600/90 to-cyan-500/80 text-white"
                    : "bg-white/[0.04] text-slate-300 hover:text-white"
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
