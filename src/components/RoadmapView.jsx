"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Loader2,
  Map,
  Sparkles,
  AlertTriangle,
  BookOpen,
  Search,
} from "lucide-react";
import { FreeCoursePills } from "./FreeCourseLinks";

const WEEK_FILTERS = [
  { id: "all", label: "All 30 Days" },
  { id: 1, label: "Week 1" },
  { id: 2, label: "Week 2" },
  { id: 3, label: "Week 3" },
  { id: 4, label: "Week 4" },
];

export default function RoadmapView({
  profile,
  analysis,
  roadmap,
  favorites = [],
  isGenerating,
  roadmapError,
  onGenerateRoadmap,
  onToggleDayComplete,
  onToggleTaskComplete,
  onStartTargetedQuiz,
  onToggleFavorite,
  onGoToProfile,
}) {
  const [weekFilter, setWeekFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const completedDaysSet = new Set(roadmap?.completedDays || []);
  const days = roadmap?.days || [];
  const totalDays = days.length || 30;
  const completedCount = completedDaysSet.size;
  const progressPct = days.length
    ? Math.round((completedCount / totalDays) * 100)
    : 0;

  const filteredDays = days.filter((d) => {
    if (weekFilter !== "all" && d.week !== weekFilter) return false;
    const isDone = completedDaysSet.has(d.day);
    if (statusFilter === "completed" && !isDone) return false;
    if (statusFilter === "pending" && isDone) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = (d.title || "").toLowerCase().includes(q);
      const matchSkill = (d.focusSkill || "").toLowerCase().includes(q);
      if (!matchTitle && !matchSkill) return false;
    }
    return true;
  });

  const canGenerate = profile.careerGoal.trim().length >= 2 && !isGenerating;

  return (
    <div className="space-y-6 animate-fade-in">
      <section className="glass-card rounded-3xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-200">
            <Calendar className="h-3.5 w-3.5" />
            30-Day Adaptive Sprint
          </div>
          <h1 className="text-2xl font-bold text-white">
            {roadmap?.title || "Your 30-Day Learning Sprint"}
          </h1>
          <p className="text-sm text-zinc-300 max-w-2xl">
            {profile.careerGoal
              ? `Tailored for ${profile.careerGoal} (${profile.experienceLevel}) at ${profile.dailyHours} hrs/day.`
              : "Set your career goal in Diagnostics first to generate a tailored 30-day schedule."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!profile.careerGoal && (
            <button
              type="button"
              onClick={onGoToProfile}
              className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/[0.12] cursor-pointer"
            >
              Configure Profile First
            </button>
          )}
          <button
            type="button"
            onClick={onGenerateRoadmap}
            disabled={!canGenerate}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-5 py-2.5 text-sm font-bold text-zinc-950 shadow-lg shadow-emerald-500/20 hover:opacity-95 disabled:opacity-45 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Building 30-Day Sprint...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                {roadmap ? "Regenerate with Gemini" : "Generate 30-Day Sprint"}
              </>
            )}
          </button>
        </div>
      </section>

      {roadmapError && (
        <div className="rounded-2xl border border-rose-400/40 bg-rose-500/10 p-5 text-sm text-rose-100 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 shrink-0 text-rose-400 mt-0.5" />
          <div>
            <p className="font-semibold">Could not generate sprint roadmap</p>
            <p className="mt-1 text-xs text-rose-200/90 leading-relaxed">
              {roadmapError}
            </p>
          </div>
        </div>
      )}

      {isGenerating && (
        <div className="glass-card rounded-3xl p-8 space-y-4">
          <p className="text-sm font-semibold text-emerald-200 flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            SYNAPSE AI is structuring 30 daily milestones around your{" "}
            {analysis?.missingSkills?.length
              ? `${analysis.missingSkills.length} identified skill gaps`
              : "target career goal"}
            ...
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-44 rounded-2xl animate-shimmer" />
            ))}
          </div>
        </div>
      )}

      {!isGenerating && !roadmap && !roadmapError && (
        <div className="glass-card rounded-3xl p-12 text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
            <Map className="h-7 w-7" />
          </div>
          <h2 className="text-lg font-bold text-white">
            No 30-Day Sprint Generated Yet
          </h2>
          <p className="mx-auto max-w-lg text-sm text-zinc-400 leading-relaxed">
            Once your student profile is ready, click{" "}
            <span className="text-emerald-300 font-medium">Generate 30-Day Sprint</span>{" "}
            above. Gemini will design 4 structured weeks of daily hands-on tasks sized to{" "}
            {profile.dailyHours} hrs/day.
          </p>
        </div>
      )}

      {!isGenerating && roadmap && (
        <>
          <div className="glass-card rounded-2xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-sm font-semibold text-white">
                Sprint Completion:{" "}
                <span className="font-mono text-emerald-300">
                  {completedCount}/{totalDays} days ({progressPct}%)
                </span>
              </span>
              <span className="text-xs text-zinc-400">
                Check off tasks or mark days complete to update your Readiness Index
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-white/[0.06] overflow-hidden border border-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {WEEK_FILTERS.map((wf) => (
                  <button
                    key={wf.id}
                    type="button"
                    onClick={() => setWeekFilter(wf.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      weekFilter === wf.id
                        ? "bg-emerald-500 text-zinc-950"
                        : "bg-white/[0.05] text-zinc-300 hover:bg-white/[0.1]"
                    }`}
                  >
                    {wf.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter skill or day..."
                    className="rounded-lg border border-white/10 bg-[#09090b]/90 pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:border-emerald-400/60 focus:outline-none"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  aria-label="Filter by completion status"
                  className="rounded-lg border border-white/10 bg-[#09090b]/95 px-3 py-1.5 text-xs text-zinc-200 focus:border-emerald-400/60 focus:outline-none"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
          </div>

          {filteredDays.length === 0 ? (
            <div className="glass-card rounded-2xl p-8 text-center text-sm text-zinc-400">
              No sprint days match the selected filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredDays.map((dayItem) => {
                const isDayDone = completedDaysSet.has(dayItem.day);
                return (
                  <article
                    key={dayItem.day}
                    className={`glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4 border ${
                      isDayDone
                        ? "border-emerald-400/40 bg-emerald-500/[0.05]"
                        : "border-white/10"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-amber-500/15 border border-amber-400/30 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-200">
                          DAY {dayItem.day} • WK {dayItem.week}
                        </span>
                        <span className="flex items-center gap-1 font-mono text-[11px] text-zinc-400">
                          <Clock className="h-3 w-3 text-emerald-400" />
                          {dayItem.estimatedMinutes || 90}m
                        </span>
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-white leading-snug">
                          {dayItem.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-emerald-300">
                          Focus: {dayItem.focusSkill}
                        </p>
                      </div>

                      <ul className="space-y-2">
                        {(dayItem.tasks || []).map((task, idx) => {
                          const taskId = task.id || `${dayItem.day}-${idx}`;
                          const taskText =
                            typeof task === "string" ? task : task.text;
                          const taskDone =
                            typeof task === "object" ? Boolean(task.done) : false;

                          return (
                            <li key={taskId}>
                              <button
                                type="button"
                                onClick={() =>
                                  onToggleTaskComplete(dayItem.day, idx)
                                }
                                className="flex items-start gap-2 text-left text-xs text-zinc-300 hover:text-white transition-colors w-full cursor-pointer"
                              >
                                {taskDone ? (
                                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                                ) : (
                                  <Circle className="h-4 w-4 shrink-0 text-zinc-500 mt-0.5" />
                                )}
                                <span
                                  className={
                                    taskDone ? "line-through text-zinc-500" : ""
                                  }
                                >
                                  {taskText}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>

                      {dayItem.resourceHint && (
                        <div className="rounded-xl border border-white/10 bg-[#09090b]/80 p-2.5 text-[11px] text-zinc-300 flex items-start gap-2">
                          <BookOpen className="h-3.5 w-3.5 shrink-0 text-amber-300 mt-0.5" />
                          <span>{dayItem.resourceHint}</span>
                        </div>
                      )}

                      <div className="space-y-1">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                          Free Video & Study Notes
                        </p>
                        <FreeCoursePills
                          topic={dayItem.focusSkill || dayItem.title}
                          limit={2}
                          favorites={favorites}
                          onToggleFavorite={onToggleFavorite}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => onToggleDayComplete(dayItem.day)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          isDayDone
                            ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/35"
                            : "bg-white/[0.06] text-zinc-200 hover:bg-white/[0.12]"
                        }`}
                      >
                        {isDayDone ? "Completed ✓" : "Mark Day Done"}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onStartTargetedQuiz(dayItem.focusSkill || dayItem.title)
                        }
                        className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                      >
                        Quiz Topic →
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
