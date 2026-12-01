"use client";

import { useState } from "react";
import {
  Activity,
  Sparkles,
  Target,
  CalendarRange,
  PlayCircle,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  Zap,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { loginAccount, loginDemoAccount, registerAccount } from "@/lib/storage";

const HIGHLIGHTS = [
  {
    icon: Target,
    tag: "01 • DIAGNOSTICS",
    title: "Real-Time Gemini Skill Audit",
    desc: "Benchmark your profile against industry standards with 6-axis competency radar scoring.",
  },
  {
    icon: CalendarRange,
    tag: "02 • EXECUTION",
    title: "30-Day Adaptive Sprint Plan",
    desc: "Daily milestones sized to your study hours, paired directly with free video tutorials.",
  },
  {
    icon: PlayCircle,
    tag: "03 • MASTERY",
    title: "AI Quiz Lab + Video Coaching",
    desc: "Practice gap skills, get Gemini mistake breakdowns, and watch targeted video lessons.",
  },
];

export default function AuthPortal({ apiHealth, onAuthenticated, onOpenApiModal }) {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Computer Science Student");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const isConnected = apiHealth?.configured === true;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    try {
      const session =
        mode === "signup"
          ? registerAccount({ name, email, password, role })
          : loginAccount({ email, password });
      onAuthenticated(session);
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    }
  };

  const handleDemoLogin = () => {
    setError("");
    const session = loginDemoAccount();
    onAuthenticated(session);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Top Bar */}
      <header className="border-b border-white/10 bg-[#09090b]/85 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/20">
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
              <p className="text-[11px] text-zinc-400 hidden sm:block">
                Student Diagnostics & Career Telemetry
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenApiModal}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold border transition-colors cursor-pointer ${
              isConnected
                ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                : "border-amber-400/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
            }`}
          >
            {isConnected ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
            )}
            <span>{isConnected ? "GEMINI LIVE" : "API SETUP"}</span>
          </button>
        </div>
      </header>

      {/* Main Split Bento Portal */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex flex-col justify-center gap-6">
        {/* Animated Feature Banner */}
        <div className="animated-banner banner-sheen relative overflow-hidden rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-center gap-2.5 text-xs text-zinc-200">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-mono font-semibold uppercase tracking-wider text-emerald-300">
              SYNAPSE AI v2
            </span>
            <span className="text-zinc-400 hidden sm:inline">•</span>
            <span className="text-zinc-300">
              Gemini Skill Diagnostics + 30-Day Sprint + Free Video Courses & Notes
            </span>
          </div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-300">
            LIVE WORKSPACE
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-center animate-stagger-1">
          {/* Left Hero & Bento Preview */}
          <section className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Powered by Google Gemini
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                Accelerate your{" "}
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
                  skill trajectory
                </span>
                . Master what matters.
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
                Sign in to run real-time skill-gap diagnostics, unlock a structured
                30-day sprint roadmap, watch curated free video courses, and fix weak
                concepts with AI quiz feedback.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 pt-1">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="glass-card glass-card-hover rounded-2xl p-4 flex items-start gap-3.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-400/25 text-emerald-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-semibold tracking-widest text-amber-300">
                        {item.tag}
                      </span>
                      <h2 className="text-sm font-semibold text-white mt-0.5">
                        {item.title}
                      </h2>
                      <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Right Auth Card */}
          <section className="lg:col-span-5">
            <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-500/15 blur-3xl" />

              {/* Mode Switcher */}
              <div className="relative grid grid-cols-2 rounded-xl bg-[#09090b]/90 p-1 border border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setError("");
                  }}
                  className={`rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${
                    mode === "login"
                      ? "bg-emerald-500 text-zinc-950 shadow-md"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setError("");
                  }}
                  className={`rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${
                    mode === "signup"
                      ? "bg-emerald-500 text-zinc-950 shadow-md"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Create Account
                </button>
              </div>

              <div className="relative space-y-1">
                <h2 className="text-xl font-bold text-white">
                  {mode === "login" ? "Access Student Portal" : "Create SYNAPSE Account"}
                </h2>
                <p className="text-xs text-zinc-400">
                  {mode === "login"
                    ? "Sign in to load your saved roadmap, diagnostics, and quiz scores."
                    : "Each account keeps isolated progress, roadmaps, and AI quiz history."}
                </p>
              </div>

              {error && (
                <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200 flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="relative space-y-4">
                {mode === "signup" && (
                  <>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="auth-name"
                        className="text-xs font-medium text-zinc-300"
                      >
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="h-4 w-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="auth-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Priya Patel"
                          className="w-full rounded-xl border border-white/10 bg-[#09090b]/90 pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400/60 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="auth-role"
                        className="text-xs font-medium text-zinc-300"
                      >
                        Current Track
                      </label>
                      <select
                        id="auth-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#09090b]/95 px-3.5 py-2.5 text-sm text-white focus:border-emerald-400/60 focus:outline-none"
                      >
                        <option value="Computer Science Student">
                          Computer Science Student
                        </option>
                        <option value="Self-Taught Developer">
                          Self-Taught Developer
                        </option>
                        <option value="Bootcamp Graduate">Bootcamp Graduate</option>
                        <option value="Career Switcher">Career Switcher</option>
                      </select>
                    </div>
                  </>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="auth-email"
                    className="text-xs font-medium text-zinc-300"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="h-4 w-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@university.edu"
                      className="w-full rounded-xl border border-white/10 bg-[#09090b]/90 pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="auth-password"
                    className="text-xs font-medium text-zinc-300"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="h-4 w-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full rounded-xl border border-white/10 bg-[#09090b]/90 pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400/60 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-5 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-emerald-500/20 hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <span>
                    {mode === "login" ? "Sign In to SYNAPSE AI" : "Create Account & Enter"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="relative flex items-center gap-3">
                <div className="h-px flex-1 bg-white/10" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Instant Demo
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <button
                type="button"
                onClick={handleDemoLogin}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/20 transition-colors cursor-pointer"
              >
                <Zap className="h-4 w-4 text-amber-300" />
                1-Click Demo Student Login (Aarav Sharma)
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-400">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Gemini API keys stay secured on the server.
              </p>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-white/10 bg-[#09090b]/80 py-4 text-center text-xs text-zinc-500">
        SYNAPSE AI • Education & Skill Development Hackathon • Next.js + Google Gemini
      </footer>
    </div>
  );
}
