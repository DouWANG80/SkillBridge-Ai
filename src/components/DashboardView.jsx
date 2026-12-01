"use client";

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
  ExternalLink,
} from "lucide-react";
import { getCoursesForSkills } from "@/lib/freeCourses";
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
  onStartTargetedQuiz,
  onOpenApiModal,
  onLogout,
}) {
  const { profile, analysis, roadmap, quizHistory } = appState;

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
  // Boost readiness slightly as student completes roadmap days and passes quizzes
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

  const recommendedCourses = getCoursesForSkills(
    [
      ...(analysis?.missingSkills || []),
      ...(analysis?.weaknesses || []),
      ...profile.currentSkills,
    ],
    6
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* API Key Warning Banner if not configured */}
      {apiHealth && !apiHealth.configured && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 px-5 py-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-amber-300 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-100">
                Gemini API key not configured yet
              </p>
              <p className="text-xs text-amber-200/80 mt-0.5">
                Add <code className="rounded bg-black/30 px-1 py-0.5">GEMINI_API_KEY</code> to{" "}
                <code className="rounded bg-black/30 px-1 py-0.5">.env.local</code> once your hackathon key arrives to unlock live skill analysis, 30-day roadmaps, and AI quizzes.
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

      {/* Hero Welcome Card */}
      <section className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                Powered by Google Gemini AI
              </div>
              {session && (
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{session.email}</span>
                  <span className="text-emerald-400/70">•</span>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="inline-flex items-center gap-1 text-emerald-200 hover:text-white underline underline-offset-2 cursor-pointer"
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
                : "Bridge the gap from student to job-ready."}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {profile.careerGoal ? (
                <>
                  Target Career:{" "}
                  <span className="font-semibold text-cyan-300">
                    {profile.careerGoal}
                  </span>{" "}
                  • {profile.experienceLevel} level • {profile.dailyHours} hrs/day
                </>
              ) : (
                "Set up your student profile to run a real-time Gemini skill-gap audit, generate a tailored 30-day roadmap, and master weak areas with adaptive AI quizzes."
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate("profile")}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 hover:opacity-95 transition-opacity cursor-pointer"
              >
                {analysis ? "Update Profile & Re-Analyze" : "Start Skill-Gap Analysis"}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("roadmap")}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.1] transition-colors cursor-pointer"
              >
                View 30-Day Roadmap
              </button>
              <button
                type="button"
                onClick={() => onNavigate("quiz")}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-4 py-2.5 text-sm font-medium text-cyan-200 hover:bg-cyan-500/20 transition-colors cursor-pointer"
              >
                Take AI Quiz
              </button>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#060918]/65 px-7 py-5">
            <ReadinessRing
              score={liveReadiness}
              label={analysis ? "Role Fit" : "Not Analyzed"}
            />
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              Current Skills Logged
            </span>
            <Target className="h-4 w-4 text-cyan-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">
            {profile.currentSkills.length}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {analysis
              ? `${analysis.missingSkills?.length || 0} missing skills detected`
              : "Add skills in Profile tab"}
          </p>
        </div>

        <div className="glass-card glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              Roadmap Progress
            </span>
            <Flame className="h-4 w-4 text-purple-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">
            {roadmap ? `${completedDaysCount} / ${totalRoadmapDays}` : "0 / 30"}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {roadmap ? `${roadmapPct}% of 30-day plan done` : "Roadmap not generated"}
          </p>
        </div>

        <div className="glass-card glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              AI Quiz Average
            </span>
            <Award className="h-4 w-4 text-cyan-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">
            {avgQuizScore !== null ? `${avgQuizScore}%` : "—"}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {quizHistory.length
              ? `Across ${quizHistory.length} completed ${
                  quizHistory.length === 1 ? "quiz" : "quizzes"
                }`
              : "No quizzes taken yet"}
          </p>
        </div>

        <div className="glass-card glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              Daily Study Pace
            </span>
            <Clock className="h-4 w-4 text-purple-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">
            {profile.dailyHours} hrs
          </p>
          <p className="mt-1 text-xs text-slate-400">
            ~{Math.round(profile.dailyHours * 30)} total hrs in 30 days
          </p>
        </div>
      </section>

      {/* Analytics Row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-white">
                Competency Radar
              </h2>
              <p className="text-xs text-slate-400">
                Current ability vs. target role benchmark
              </p>
            </div>
            <TrendingUp className="h-4 w-4 text-cyan-400" />
          </div>
          <SkillRadarChart metrics={analysis?.radarMetrics || []} />
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-white">
                Quiz Performance
              </h2>
              <p className="text-xs text-slate-400">
                Recent Gemini-evaluated quiz scores
              </p>
            </div>
            <Sparkles className="h-4 w-4 text-purple-400" />
          </div>
          <QuizTrendChart quizHistory={quizHistory} />
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-white">
                Weekly Execution
              </h2>
              <p className="text-xs text-slate-400">
                30-day sprint completion by week
              </p>
            </div>
            <CheckCircle2 className="h-4 w-4 text-cyan-400" />
          </div>
          <WeeklyRoadmapBars roadmap={roadmap} />
        </div>
      </section>

      {/* Next Recommendations & Gap Snapshot */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Next Action Card */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-cyan-400" />
            Next Best Actions
          </h2>

          <div className="space-y-3">
            {!analysis && (
              <div className="rounded-xl border border-purple-400/25 bg-purple-500/10 p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Step 1: Run Gemini Skill-Gap Analysis
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Discover your exact strengths, weaknesses, and missing industry skills.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("profile")}
                  className="shrink-0 rounded-lg bg-purple-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-purple-500 cursor-pointer"
                >
                  Open Profile
                </button>
              </div>
            )}

            {analysis && !roadmap && (
              <div className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Step 2: Generate Your 30-Day Roadmap
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Turn your skill gaps into a day-by-day study plan tailored to {profile.dailyHours} hrs/day.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("roadmap")}
                  className="shrink-0 rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-400 cursor-pointer"
                >
                  Build Roadmap
                </button>
              </div>
            )}

            {nextRoadmapDay && (
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                    Up Next • Day {nextRoadmapDay.day}
                  </span>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    {nextRoadmapDay.title}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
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
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-300">
                    High-Priority Gap Practice
                  </span>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    Test yourself on {topMissingSkill.skill}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {topMissingSkill.reason}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onStartTargetedQuiz(topMissingSkill.skill)}
                  className="shrink-0 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 px-3 py-1.5 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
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
            Skill-Gap Executive Snapshot
          </h2>
          {analysis ? (
            <div className="space-y-4">
              <p className="text-sm text-slate-300 leading-relaxed">
                {analysis.summary}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-3.5">
                  <p className="text-xs font-semibold text-emerald-300 mb-2">
                    Top Strengths
                  </p>
                  <ul className="space-y-1 text-xs text-slate-300">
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
                  <ul className="space-y-1 text-xs text-slate-300">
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
              <p className="text-sm text-slate-300 font-medium">
                No AI analysis saved yet
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Go to the Skill Gap AI tab, enter your skills and target role, and let Gemini evaluate your readiness.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Recommended Free Video Courses */}
      <section className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-white flex items-center gap-2">
              <PlayCircle className="h-4 w-4 text-cyan-400" />
              Free Video Courses & Interactive Tracks
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {analysis?.missingSkills?.length
                ? "Matched directly to your Gemini-detected skill gaps"
                : "Curated free video courses to kickstart your prep"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("quiz")}
            className="self-start sm:self-auto text-xs font-medium text-cyan-300 hover:text-cyan-200 cursor-pointer"
          >
            Test yourself after watching →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {recommendedCourses.map((course) => (
            <a
              key={course.url}
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex flex-col justify-between gap-3 hover:border-cyan-400/40 hover:bg-cyan-500/[0.06] transition-all"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-purple-400/30 bg-purple-500/15 px-2 py-0.5 text-[10px] font-semibold text-purple-200">
                    {course.format}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {course.duration}
                  </span>
                </div>
                <p className="text-sm font-semibold text-white group-hover:text-cyan-200 transition-colors">
                  {course.title}
                </p>
                <p className="text-xs text-slate-400">{course.provider}</p>
              </div>
              <div className="flex items-center justify-between text-[11px] pt-2 border-t border-white/10">
                <span className="text-cyan-300/90 truncate max-w-[160px]">
                  Skill: {course.matchedSkill}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-cyan-300">
                  Watch Free
                  <ExternalLink className="h-3 w-3" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
