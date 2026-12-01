"use client";

import { useState } from "react";
import {
  BrainCircuit,
  Sparkles,
  Target,
  Map,
  Award,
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
    title: "Real Gemini Skill-Gap Audit",
    desc: "Benchmark your current skills against live industry roles with 6-axis competency radar scoring.",
  },
  {
    icon: Map,
    title: "Adaptive 30-Day Roadmap",
    desc: "Day-by-day hands-on tasks tailored to your daily study hours and priority missing skills.",
  },
  {
    icon: Award,
    title: "AI Quiz & Mistake Mentor",
    desc: "Generate topic quizzes, get graded by Gemini, and understand why misconceptions happen.",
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
      {/* Minimal Top Bar */}
      <header className="border-b border-white/10 bg-[#060918]/75 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 via-indigo-600 to-cyan-500 shadow-lg shadow-purple-500/25">
              <BrainCircuit className="h-5 w-5 text-white" />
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
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Student Login & Career Mentorship Portal
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenApiModal}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
              isConnected
                ? "border-cyan-400/30 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20"
                : "border-amber-400/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
            }`}
          >
            {isConnected ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
            ) : (
              <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
            )}
            <span>{isConnected ? "Gemini Ready" : "API Setup"}</span>
          </button>
        </div>
      </header>

      {/* Main Split Login Dashboard */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-center animate-fade-in">
          {/* Left Hero / Product Preview Panel */}
          <section className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              Education & Skill Development Portal
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Sign in to your{" "}
                <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
                  AI Career Mentor
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                Access your personalized skill-gap dashboard, track your 30-day learning
                roadmap, and save quiz performance across sessions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5 pt-1">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="glass-card glass-card-hover rounded-2xl p-4 flex items-start gap-3.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-white/10 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-white">
                        {item.title}
                      </h2>
                      <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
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
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-purple-600/20 blur-3xl" />

              {/* Mode Switcher Tabs */}
              <div className="relative grid grid-cols-2 rounded-xl bg-[#060918]/80 p-1 border border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setError("");
                  }}
                  className={`rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${
                    mode === "login"
                      ? "bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-md"
                      : "text-slate-400 hover:text-white"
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
                      ? "bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Create Account
                </button>
              </div>

              <div className="relative space-y-1">
                <h2 className="text-xl font-bold text-white">
                  {mode === "login" ? "Welcome back" : "Create student account"}
                </h2>
                <p className="text-xs text-slate-400">
                  {mode === "login"
                    ? "Sign in to load your saved roadmap, skill gaps, and quiz scores."
                    : "Each student account stores isolated progress and AI roadmaps."}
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
                        className="text-xs font-medium text-slate-300"
                      >
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="auth-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Priya Patel"
                          className="w-full rounded-xl border border-white/10 bg-[#060918]/85 pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="auth-role"
                        className="text-xs font-medium text-slate-300"
                      >
                        Current Track
                      </label>
                      <select
                        id="auth-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#060918]/90 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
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
                    className="text-xs font-medium text-slate-300"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@university.edu"
                      className="w-full rounded-xl border border-white/10 bg-[#060918]/85 pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="auth-password"
                    className="text-xs font-medium text-slate-300"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full rounded-xl border border-white/10 bg-[#060918]/85 pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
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
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <span>
                    {mode === "login" ? "Sign In to Dashboard" : "Create Account & Enter"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="relative flex items-center gap-3">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-[11px] uppercase tracking-wider text-slate-500">
                  Instant Hackathon Demo
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <button
                type="button"
                onClick={handleDemoLogin}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 transition-colors cursor-pointer"
              >
                <Zap className="h-4 w-4 text-cyan-300" />
                1-Click Demo Student Login (Aarav Sharma)
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Gemini API keys remain secured on the server.
              </p>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-white/10 bg-[#060918]/70 py-4 text-center text-xs text-slate-400">
        SkillBridge AI • Education & Skill Development Hackathon • Next.js + Google Gemini
      </footer>
    </div>
  );
}
