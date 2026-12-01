"use client";

import { useState } from "react";
import {
  Plus,
  X,
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Target,
  ArrowRight,
  Wand2,
  Brain,
} from "lucide-react";
import { SAMPLE_STUDENT_PROFILE } from "@/lib/storage";
import { ReadinessRing } from "./Charts";
import { FreeCoursePills } from "./FreeCourseLinks";

const QUICK_SKILLS = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "SQL",
  "Git",
  "Docker",
  "REST APIs",
];

const CAREER_PRESETS = [
  "Full-Stack AI Engineer",
  "Frontend React Engineer",
  "Backend & Cloud Engineer",
  "Data Scientist / ML Engineer",
  "Cybersecurity Analyst",
];

export default function ProfileAnalysisView({
  profile,
  analysis,
  favorites = [],
  onUpdateProfile,
  onRunAnalysis,
  isAnalyzing,
  analysisError,
  onGoToRoadmap,
  onStartTargetedQuiz,
  onToggleFavorite,
}) {
  const [skillInput, setSkillInput] = useState("");

  const addSkill = (rawSkill) => {
    const cleaned = rawSkill.trim();
    if (!cleaned) return;
    const exists = profile.currentSkills.some(
      (s) => s.toLowerCase() === cleaned.toLowerCase()
    );
    if (exists) {
      setSkillInput("");
      return;
    }
    onUpdateProfile({
      ...profile,
      currentSkills: [...profile.currentSkills, cleaned],
    });
    setSkillInput("");
  };

  const removeSkill = (skillToRemove) => {
    onUpdateProfile({
      ...profile,
      currentSkills: profile.currentSkills.filter((s) => s !== skillToRemove),
    });
  };

  const handleLoadSample = () => {
    onUpdateProfile(SAMPLE_STUDENT_PROFILE);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onRunAnalysis();
  };

  const canAnalyze =
    profile.careerGoal.trim().length >= 2 &&
    profile.currentSkills.length > 0 &&
    !isAnalyzing;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Student Profile Form */}
        <form
          onSubmit={handleSubmit}
          className="glass-card rounded-3xl p-6 lg:col-span-5 space-y-5 h-fit"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
                STEP 01 • PROFILE INPUT
              </span>
              <h1 className="text-xl font-bold text-white mt-0.5">
                Student Skill Diagnostics
              </h1>
              <p className="text-xs text-zinc-400 mt-0.5">
                Benchmark your current stack against real industry role requirements.
              </p>
            </div>
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 py-1.5 text-xs font-medium text-amber-200 hover:bg-amber-500/20 transition-colors cursor-pointer shrink-0"
            >
              <Wand2 className="h-3.5 w-3.5" />
              Fill Sample
            </button>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="student-name" className="text-xs font-medium text-zinc-300">
              Your Name
            </label>
            <input
              id="student-name"
              type="text"
              value={profile.name}
              onChange={(e) =>
                onUpdateProfile({ ...profile, name: e.target.value })
              }
              placeholder="e.g. Priya Patel"
              className="w-full rounded-xl border border-white/10 bg-[#09090b]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400/60 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="career-goal" className="text-xs font-medium text-zinc-300">
              Target Career Goal <span className="text-rose-400">*</span>
            </label>
            <input
              id="career-goal"
              type="text"
              required
              value={profile.careerGoal}
              onChange={(e) =>
                onUpdateProfile({ ...profile, careerGoal: e.target.value })
              }
              placeholder="e.g. Full-Stack AI Engineer"
              className="w-full rounded-xl border border-white/10 bg-[#09090b]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400/60 focus:outline-none"
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {CAREER_PRESETS.map((goal) => (
                <button
                  key={goal}
                  type="button"
                  onClick={() =>
                    onUpdateProfile({ ...profile, careerGoal: goal })
                  }
                  className={`rounded-full px-2.5 py-1 text-[11px] transition-colors cursor-pointer border ${
                    profile.careerGoal === goal
                      ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                      : "border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white"
                  }`}
                >
                  {goal}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="skill-input" className="text-xs font-medium text-zinc-300">
              Current Skills <span className="text-rose-400">*</span>
            </label>
            <div className="flex gap-2">
              <input
                id="skill-input"
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill(skillInput);
                  }
                }}
                placeholder="Type a skill & press Enter (e.g. Python)"
                className="flex-1 rounded-xl border border-white/10 bg-[#09090b]/90 px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => addSkill(skillInput)}
                className="rounded-xl border border-white/15 bg-white/[0.08] px-3 py-2 text-white hover:bg-white/[0.14] transition-colors cursor-pointer"
                aria-label="Add skill"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {profile.currentSkills.length > 0 ? (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {profile.currentSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-100"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      aria-label={`Remove ${skill}`}
                      className="text-emerald-300 hover:text-white cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-amber-300/80">
                Add at least 1 skill or click quick-add chips below.
              </p>
            )}

            <div className="pt-1">
              <p className="text-[11px] text-zinc-400 mb-1.5">Quick add:</p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_SKILLS.filter(
                  (qs) =>
                    !profile.currentSkills.some(
                      (cs) => cs.toLowerCase() === qs.toLowerCase()
                    )
                )
                  .slice(0, 8)
                  .map((qs) => (
                    <button
                      key={qs}
                      type="button"
                      onClick={() => addSkill(qs)}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-zinc-300 hover:border-emerald-400/40 hover:text-emerald-200 transition-colors cursor-pointer"
                    >
                      + {qs}
                    </button>
                  ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="exp-level" className="text-xs font-medium text-zinc-300">
                Experience Level
              </label>
              <select
                id="exp-level"
                value={profile.experienceLevel}
                onChange={(e) =>
                  onUpdateProfile({ ...profile, experienceLevel: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#09090b]/95 px-3 py-2.5 text-sm text-white focus:border-emerald-400/60 focus:outline-none"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="daily-hours" className="text-xs font-medium text-zinc-300">
                  Daily Study Hours
                </label>
                <span className="font-mono text-xs font-bold text-emerald-300">
                  {profile.dailyHours} hrs/day
                </span>
              </div>
              <input
                id="daily-hours"
                type="range"
                min="0.5"
                max="8"
                step="0.5"
                value={profile.dailyHours}
                onChange={(e) =>
                  onUpdateProfile({
                    ...profile,
                    dailyHours: parseFloat(e.target.value),
                  })
                }
                className="w-full accent-emerald-400 mt-2 cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="student-notes" className="text-xs font-medium text-zinc-300">
              Background / Learning Context (Optional)
            </label>
            <textarea
              id="student-notes"
              rows={2}
              value={profile.notes || ""}
              onChange={(e) =>
                onUpdateProfile({ ...profile, notes: e.target.value })
              }
              placeholder="e.g. Preparing for campus placements in 6 weeks..."
              className="w-full rounded-xl border border-white/10 bg-[#09090b]/90 px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400/60 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={!canAnalyze}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-5 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-emerald-500/20 hover:opacity-95 disabled:opacity-45 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing Skills with Gemini AI...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Run Real Gemini Skill-Gap Audit
              </>
            )}
          </button>
        </form>

        {/* Right: Gemini Skill-Gap Output */}
        <div className="lg:col-span-7 space-y-5">
          {analysisError && (
            <div className="rounded-2xl border border-rose-400/40 bg-rose-500/10 p-5 text-sm text-rose-100">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 shrink-0 text-rose-400 mt-0.5" />
                <div>
                  <p className="font-semibold">Gemini Diagnostics Error</p>
                  <p className="mt-1 text-xs text-rose-200/90 leading-relaxed">
                    {analysisError}
                  </p>
                </div>
              </div>
            </div>
          )}

          {isAnalyzing && (
            <div className="glass-card rounded-3xl p-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                  <Brain className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    SYNAPSE AI is benchmarking your profile...
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Comparing your {profile.currentSkills.length} skills against{" "}
                    {profile.careerGoal || "target role"} requirements.
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-4 w-3/4 rounded-lg animate-shimmer" />
                <div className="h-24 w-full rounded-xl animate-shimmer" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-28 rounded-xl animate-shimmer" />
                  <div className="h-28 rounded-xl animate-shimmer" />
                </div>
              </div>
            </div>
          )}

          {!isAnalyzing && !analysis && !analysisError && (
            <div className="glass-card rounded-3xl p-10 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                <Target className="h-7 w-7" />
              </div>
              <h2 className="text-lg font-bold text-white">
                Ready for Your AI Skill Audit
              </h2>
              <p className="mx-auto max-w-md text-sm text-zinc-400 leading-relaxed">
                Complete your profile on the left (or click{" "}
                <span className="text-amber-300 font-medium">Fill Sample</span>) and run
                Gemini Skill-Gap Audit to get strengths, gaps, and free video course matches.
              </p>
            </div>
          )}

          {!isAnalyzing && analysis && (
            <div className="space-y-5">
              <div className="glass-card rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6">
                <div className="shrink-0">
                  <ReadinessRing score={analysis.readinessScore} label="Match" />
                </div>
                <div className="flex-1 space-y-3 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
                    <h2 className="text-lg font-bold text-white">
                      Diagnostic Report: {profile.careerGoal}
                    </h2>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                      {analysis.modelUsed || "Gemini AI"}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {analysis.summary}
                  </p>
                  <div className="pt-1 flex flex-wrap justify-center sm:justify-start gap-2.5">
                    <button
                      type="button"
                      onClick={onGoToRoadmap}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-4 py-2 text-xs font-bold text-zinc-950 hover:opacity-95 cursor-pointer"
                    >
                      Generate 30-Day Sprint
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Strengths & Weaknesses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-card rounded-2xl p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    Validated Strengths
                  </h3>
                  <div className="space-y-2.5">
                    {(analysis.strengths || []).map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-3"
                      >
                        <p className="text-xs font-semibold text-white">
                          {item.skill || item}
                        </p>
                        {item.detail && (
                          <p className="mt-1 text-xs text-zinc-300 leading-relaxed">
                            {item.detail}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-amber-300 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    Areas to Strengthen
                  </h3>
                  <div className="space-y-2.5">
                    {(analysis.weaknesses || []).map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-amber-400/20 bg-amber-500/5 p-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-white">
                            {item.skill || item}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              onStartTargetedQuiz(item.skill || String(item))
                            }
                            className="text-[11px] font-medium text-emerald-300 hover:text-emerald-200 cursor-pointer"
                          >
                            Quiz →
                          </button>
                        </div>
                        {item.detail && (
                          <p className="mt-1 text-xs text-zinc-300 leading-relaxed">
                            {item.detail}
                          </p>
                        )}
                        <div className="mt-2.5 space-y-1">
                          <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">
                            Free Video & Study Notes
                          </p>
                          <FreeCoursePills
                            topic={item.skill || String(item)}
                            limit={2}
                            favorites={favorites}
                            onToggleFavorite={onToggleFavorite}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Missing Skills */}
              <div className="glass-card rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-semibold text-emerald-300">
                  Missing Skills • Direct Free Videos & Study Notes
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(analysis.missingSkills || []).map((gap, idx) => {
                    const priority = (gap.priority || "High").toLowerCase();
                    const badgeClass =
                      priority === "high"
                        ? "border-rose-400/40 bg-rose-500/15 text-rose-200"
                        : priority === "medium"
                          ? "border-amber-400/40 bg-amber-500/15 text-amber-200"
                          : "border-emerald-400/40 bg-emerald-500/15 text-emerald-200";
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-white/10 bg-zinc-900/75 p-4 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-white">
                              {gap.skill}
                            </p>
                            <span
                              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${badgeClass}`}
                            >
                              {gap.priority || "High"}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-zinc-300 leading-relaxed">
                            {gap.reason}
                          </p>
                        </div>
                        <div className="space-y-2">
                          <div className="space-y-1">
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                              Free Video & Study Notes
                            </p>
                            <FreeCoursePills
                              topic={gap.skill}
                              limit={2}
                              favorites={favorites}
                              onToggleFavorite={onToggleFavorite}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => onStartTargetedQuiz(gap.skill)}
                            className="self-start rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                          >
                            Practice with AI Quiz →
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
