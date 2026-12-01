"use client";

import { useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Sparkles,
  Target,
  TrendingUp,
  AlertCircle,
  ShieldCheck,
  LogOut,
  PlayCircle,
  FileText,
  Heart,
} from "lucide-react";
import { getCoursesForSkills } from "@/lib/freeCourses";
import { CourseResourceCard } from "./FreeCourseLinks";
import {
  QuizTrendChart,
  ReadinessRing,
  SkillRadarChart,
  WeeklyRoadmapBars,
} from "./Charts";

export default function DashboardView({
  appState,
  apiHealth,
  session,
  onNavigate,
  onOpenFavorites,
  onStartTargetedQuiz,
  onToggleFavorite,
  onOpenApiModal,
  onLogout,
}) {
  const { profile, analysis, roadmap, quizHistory, favorites = [] } = appState;
  const [resourceFilter, setResourceFilter] = useState("all"); // "all" | "video" | "notes"

  const totalRoadmapDays = roadmap?.days?.length || 30;
  const completedDaysCount = roadmap?.completedDays?.length || 0;
  const roadmapPct = roadmap?.days?.length
    ? Math.round((completedDaysCount / totalRoadmapDays) * 100)
    : 0;

  const avgQuizScore = quizHistory.length
    ? Math.round(
        quizHistory.reduce((acc, q) => acc + (Number(q.percentage) || 0), 0) /
          quizHistory.length
      )
    : null;

  const baseReadiness = Number(analysis?.readinessScore) || 0;
  const progressBonus = Math.min(
    18,
    Math.round(roadmapPct * 0.12 + (avgQuizScore ? avgQuizScore * 0.06 : 0))
  );
  const liveReadiness = analysis
    ? Math.min(100, baseReadiness + progressBonus)
    : 0;

  const completedSet = new Set(roadmap?.completedDays || []);
  const nextRoadmapDay = roadmap?.days?.find((d) => !completedSet.has(d.day));
  const topMissingSkill = analysis?.missingSkills?.[0];

  const favUrls = new Set(favorites.map((f) => f.url));

  const recommendedCourses = getCoursesForSkills(
    [
      ...(analysis?.missingSkills || []),
      ...(analysis?.weaknesses || []),
      ...profile.currentSkills,
    ],
    6
  ).filter((c) => resourceFilter === "all" || c.kind === resourceFilter);

  return (
    <div className="space-y-6">
      {apiHealth && !apiHealth.configured && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 px-5 py-4 animate-fade-in">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-amber-300 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-100">
                Gemini API key not configured yet
              </p>
              <p className="text-xs text-amber-200/80 mt-0.5">
                Add <code className="rounded bg-black/30 px-1 py-0.5">GEMINI_API_KEY</code> to{" "}
                <code className="rounded bg-black/30 px-1 py-0.5">.env.local</code> to unlock live diagnostics, 30-day sprint plans, and AI quizzes.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenApiModal}
            className="shrink-0 rounded-xl border border-amber-300/40 bg-amber-400/20 px-3.5 py-2 text-xs font-semibold text-amber-100 hover:bg-amber-400/30 transition-colors cursor-pointer"
          >
            Setup Guide
          </button>
        </div>
      )}

      {/* Animated SYNAPSE AI Hero Banner */}
      <section className="animated-banner banner-sheen relative overflow-hidden rounded-2xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-mono font-bold uppercase tracking-wider text-emerald-300">
            SYNAPSE LIVE PULSE
          </span>
          <span className="text-zinc-500 hidden sm:inline">•</span>
          <span className="text-zinc-200">
            {analysis
              ? `${analysis.missingSkills?.length || 0} skill gaps mapped with direct free video courses & study notes`
              : "Run Skill Diagnostics to unlock personalized videos, notes & a 30-day sprint"}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenFavorites}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/30 bg-rose-500/10 px-2.5 py-1 text-[11px] font-semibold text-rose-200 hover:bg-rose-500/20 transition-colors cursor-pointer"
          >
            <Heart className="h-3 w-3 fill-rose-400 text-rose-400" />
            Favourites ({favorites.length})
          </button>
          <button
            type="button"
            onClick={() => onNavigate("courses")}
            className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/25 transition-colors cursor-pointer"
          >
            Courses & Notes →
          </button>
        </div>
      </section>

      {/* Bento Hero Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-stagger-1">
        <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-8 flex flex-col justify-between gap-5">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl animate-float-slow" />

          <div className="relative space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                SYNAPSE Telemetry
              </div>
              {session && (
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900/90 px-3 py-1 text-xs font-medium text-zinc-200">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{session.email}</span>
                  <span className="text-zinc-600">•</span>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 underline underline-offset-2 cursor-pointer"
                  >
                    <LogOut className="h-3 w-3" />
                    Switch
                  </button>
                </div>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {profile.name || session?.name
                ? `Welcome back, ${profile.name || session?.name}`
                : "Diagnose skill gaps. Build real momentum."}
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
              {profile.careerGoal ? (
                <>
                  Target Role:{" "}
                  <span className="font-semibold text-emerald-300">
                    {profile.careerGoal}
                  </span>{" "}
                  <span className="text-zinc-500">•</span> {profile.experienceLevel} level{" "}
                  <span className="text-zinc-500">•</span> {profile.dailyHours} hrs/day
                </>
              ) : (
                "Complete your skill profile to run a real-time Gemini audit, build a tailored 30-day sprint, and access direct video courses & study notes."
              )}
            </p>
          </div>

          <div className="relative flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate("profile")}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-4 py-2.5 text-sm font-bold text-zinc-950 shadow-lg shadow-emerald-500/20 hover:opacity-95 transition-opacity cursor-pointer"
            >
              {analysis ? "Update Profile & Re-Audit" : "Run Skill Diagnostics"}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("roadmap")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/90 px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-emerald-400/35 hover:text-white transition-colors cursor-pointer"
            >
              30-Day Sprint
            </button>
            <button
              type="button"
              onClick={() => onNavigate("quiz")}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-2.5 text-sm font-medium text-amber-200 hover:bg-amber-500/20 transition-colors cursor-pointer"
            >
              Quiz Lab
            </button>
          </div>
        </div>

        {/* Readiness Gauge Bento Tile */}
        <div className="glass-card rounded-3xl p-6 lg:col-span-4 flex flex-col items-center justify-center gap-3 relative overflow-hidden">
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-amber-500/10 blur-3xl animate-float-slow" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
            ROLE READINESS INDEX
          </span>
          <ReadinessRing
            score={liveReadiness}
            label={analysis ? "Role Fit" : "Pending"}
          />
          <p className="text-xs text-zinc-400 text-center max-w-[220px]">
            {analysis
              ? "Updates dynamically as you complete sprint days & quizzes."
              : "Run Skill Diagnostics to calculate your baseline score."}
          </p>
        </div>
      </section>

      {/* Bento KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-stagger-2">
        <div className="glass-card glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              SKILL INVENTORY
            </span>
            <Target className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-white">
            {profile.currentSkills.length}
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            {analysis
              ? `${analysis.missingSkills?.length || 0} missing skills detected`
              : "Add skills in Diagnostics"}
          </p>
        </div>

        <div className="glass-card glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              30-DAY SPRINT
            </span>
            <Flame className="h-4 w-4 text-amber-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-white">
            {roadmap ? `${completedDaysCount}/${totalRoadmapDays}` : "0/30"}
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            {roadmap ? `${roadmapPct}% of sprint completed` : "Sprint not generated"}
          </p>
        </div>

        <div className="glass-card glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              QUIZ ACCURACY
            </span>
            <Award className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-white">
            {avgQuizScore !== null ? `${avgQuizScore}%` : "—"}
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            {quizHistory.length
              ? `Across ${quizHistory.length} completed ${
                  quizHistory.length === 1 ? "quiz" : "quizzes"
                }`
              : "No quizzes taken yet"}
          </p>
        </div>

        <div className="glass-card glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              SAVED FAVOURITES
            </span>
            <Heart className="h-4 w-4 text-rose-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-white">
            {favorites.length}
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            <button
              type="button"
              onClick={onOpenFavorites}
              className="text-emerald-300 hover:underline cursor-pointer"
            >
              View saved videos & notes →
            </button>
          </p>
        </div>
      </section>

      {/* Analytics Row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-stagger-3">
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-white">
                Competency Radar
              </h2>
              <p className="text-xs text-zinc-400">
                Current proficiency vs. role target
              </p>
            </div>
            <TrendingUp className="h-4 w-4 text-emerald-400" />
          </div>
          <SkillRadarChart metrics={analysis?.radarMetrics || []} />
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-white">
                Quiz Performance
              </h2>
              <p className="text-xs text-zinc-400">
                Gemini-evaluated quiz accuracy
              </p>
            </div>
            <Sparkles className="h-4 w-4 text-amber-400" />
          </div>
          <QuizTrendChart quizHistory={quizHistory} />
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-white">
                Weekly Execution
              </h2>
              <p className="text-xs text-zinc-400">
                30-day sprint progress by week
              </p>
            </div>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <WeeklyRoadmapBars roadmap={roadmap} />
        </div>
      </section>

      {/* Next Actions & Executive Snapshot */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-emerald-400" />
            Next Best Actions
          </h2>

          <div className="space-y-3">
            {!analysis && (
              <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Step 1: Run Gemini Skill Diagnostics
                  </p>
                  <p className="text-xs text-zinc-300 mt-0.5">
                    Uncover strengths, depth gaps, and missing industry skills.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("profile")}
                  className="shrink-0 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-zinc-950 hover:bg-emerald-400 cursor-pointer"
                >
                  Start Audit
                </button>
              </div>
            )}

            {analysis && !roadmap && (
              <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Step 2: Forge Your 30-Day Sprint
                  </p>
                  <p className="text-xs text-zinc-300 mt-0.5">
                    Turn your skill gaps into daily tasks sized to {profile.dailyHours} hrs/day.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("roadmap")}
                  className="shrink-0 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-bold text-zinc-950 hover:bg-amber-300 cursor-pointer"
                >
                  Build Sprint
                </button>
              </div>
            )}

            {nextRoadmapDay && (
              <div className="rounded-xl border border-white/10 bg-zinc-900/80 p-4 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    Up Next • Day {nextRoadmapDay.day}
                  </span>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    {nextRoadmapDay.title}
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Focus: {nextRoadmapDay.focusSkill} ({nextRoadmapDay.estimatedMinutes} min)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("roadmap")}
                  className="shrink-0 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white hover:bg-white/[0.12] cursor-pointer"
                >
                  Continue
                </button>
              </div>
            )}

            {topMissingSkill && (
              <div className="rounded-xl border border-white/10 bg-zinc-900/80 p-4 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                    High-Priority Gap Practice
                  </span>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    Test yourself on {topMissingSkill.skill}
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {topMissingSkill.reason}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onStartTargetedQuiz(topMissingSkill.skill)}
                  className="shrink-0 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-400 px-3 py-1.5 text-xs font-bold text-zinc-950 hover:opacity-95 cursor-pointer"
                >
                  Quiz Me
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Summary Snapshot */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-white">
            Diagnostic Executive Snapshot
          </h2>
          {analysis ? (
            <div className="space-y-4">
              <p className="text-sm text-zinc-300 leading-relaxed">
                {analysis.summary}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-3.5">
                  <p className="text-xs font-semibold text-emerald-300 mb-2">
                    Top Strengths
                  </p>
                  <ul className="space-y-1 text-xs text-zinc-300">
                    {(analysis.strengths || []).slice(0, 3).map((s, i) => (
                      <li key={i} className="truncate">
                        • {typeof s === "string" ? s : s.skill}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-rose-400/20 bg-rose-500/5 p-3.5">
                  <p className="text-xs font-semibold text-rose-300 mb-2">
                    Priority Missing Skills
                  </p>
                  <ul className="space-y-1 text-xs text-zinc-300">
                    {(analysis.missingSkills || []).slice(0, 3).map((m, i) => (
                      <li key={i} className="truncate">
                        • {typeof m === "string" ? m : m.skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-white/10 p-8 text-center">
              <p className="text-sm text-zinc-300 font-medium">
                No diagnostic audit saved yet
              </p>
              <p className="text-xs text-zinc-400 mt-1">
                Open the Diagnostics tab, enter your skills and career goal, and let Gemini evaluate your readiness.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Direct Free Video Courses & Study Notes */}
      <section className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-white flex items-center gap-2">
              <PlayCircle className="h-4 w-4 text-emerald-400" />
              Free Video Courses & Study Notes
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              {analysis?.missingSkills?.length
                ? "Direct videos & official study notes matched to your Gemini-detected skill gaps"
                : "Curated free video courses & study notes to kickstart your prep"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All", icon: BookOpen },
              { id: "video", label: "Videos", icon: PlayCircle },
              { id: "notes", label: "Notes", icon: FileText },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setResourceFilter(tab.id)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    resourceFilter === tab.id
                      ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40"
                      : "bg-white/[0.04] text-zinc-300 hover:bg-white/[0.09]"
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  {tab.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onNavigate("courses")}
              className="text-xs font-semibold text-amber-300 hover:text-amber-200 ml-1 cursor-pointer"
            >
              Browse Full Hub →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {recommendedCourses.map((course) => (
            <CourseResourceCard
              key={course.url}
              course={course}
              isFavorite={favUrls.has(course.url)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
