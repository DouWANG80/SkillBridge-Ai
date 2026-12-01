"use client";

import { useState } from "react";
import {
  PlayCircle,
  FileText,
  Heart,
  Search,
  Sparkles,
  BookOpen,
} from "lucide-react";
import {
  ALL_CURATED_RESOURCES,
  getCoursesForSkills,
} from "@/lib/freeCourses";
import { CourseResourceCard } from "./FreeCourseLinks";

export default function CoursesHubView({
  profile,
  analysis,
  favorites = [],
  initialMode = "all", // "all" | "favorites"
  onToggleFavorite,
  onNavigateDiagnostics,
}) {
  const [viewMode, setViewMode] = useState(initialMode);
  const [kindFilter, setKindFilter] = useState("all"); // "all" | "video" | "notes"
  const [query, setQuery] = useState("");

  const favUrls = new Set(favorites.map((f) => f.url));

  const personalized = getCoursesForSkills(
    [
      ...(analysis?.missingSkills || []),
      ...(analysis?.weaknesses || []),
      ...profile.currentSkills,
    ],
    6
  );

  const sourceList =
    viewMode === "favorites" ? favorites : ALL_CURATED_RESOURCES;

  const filtered = sourceList.filter((item) => {
    if (kindFilter !== "all" && item.kind !== kindFilter) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      const match =
        (item.title || "").toLowerCase().includes(q) ||
        (item.provider || "").toLowerCase().includes(q) ||
        (item.matchedSkill || "").toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Animated Header Banner */}
      <section className="animated-banner banner-sheen relative overflow-hidden rounded-3xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-200">
            <BookOpen className="h-3.5 w-3.5" />
            Curated Video Courses & Study Notes
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {viewMode === "favorites"
              ? "My Saved Favourites"
              : "Free Courses, Videos & Notes Hub"}
          </h1>
          <p className="text-sm text-zinc-300 leading-relaxed">
            Direct, verified links to full video lectures, official study notes, and
            interactive cheat sheets. Bookmark any resource to keep it in your Favourites.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-[#09090b]/80 p-1.5 border border-white/10 shrink-0">
          <button
            type="button"
            onClick={() => setViewMode("all")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "all"
                ? "bg-emerald-500 text-zinc-950 shadow-sm"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            All Library ({ALL_CURATED_RESOURCES.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode("favorites")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "favorites"
                ? "bg-amber-400 text-zinc-950 shadow-sm"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            <Heart className="h-3.5 w-3.5" />
            Favourites ({favorites.length})
          </button>
        </div>
      </section>

      {/* Personalized Skill-Gap Matches */}
      {viewMode === "all" && (
        <section className="glass-card rounded-3xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                Recommended for Your Skill Gaps
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                {analysis?.missingSkills?.length
                  ? "Direct video courses & study notes matched to your Gemini diagnostic report"
                  : "Run Skill Diagnostics to personalize these recommendations even further"}
              </p>
            </div>
            {!analysis && (
              <button
                type="button"
                onClick={onNavigateDiagnostics}
                className="self-start sm:self-auto text-xs font-semibold text-emerald-300 hover:text-emerald-200 cursor-pointer"
              >
                Run Diagnostics →
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {personalized.map((course) => (
              <CourseResourceCard
                key={`rec-${course.url}`}
                course={course}
                isFavorite={favUrls.has(course.url)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </section>
      )}

      {/* Search & Filter Toolbar */}
      <section className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: "all", label: "All Formats", icon: BookOpen },
            { id: "video", label: "Video Courses", icon: PlayCircle },
            { id: "notes", label: "Study Notes & Guides", icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setKindFilter(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  kindFilter === tab.id
                    ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40"
                    : "bg-white/[0.04] text-zinc-300 hover:bg-white/[0.09] border border-transparent"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search className="h-3.5 w-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Python, SQL, React, Notes..."
            className="w-full sm:w-64 rounded-xl border border-white/10 bg-[#09090b]/90 pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:border-emerald-400/60 focus:outline-none"
          />
        </div>
      </section>

      {/* Grid Results */}
      {filtered.length === 0 ? (
        <div className="glass-card rounded-3xl p-10 text-center space-y-3">
          <Heart className="h-8 w-8 text-zinc-500 mx-auto" />
          <h3 className="text-base font-bold text-white">
            {viewMode === "favorites"
              ? "No Favourites Saved Yet"
              : "No matching resources found"}
          </h3>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            {viewMode === "favorites"
              ? "Click the heart icon on any free video course or study note card to save it here for quick revision."
              : "Try clearing your search filter or switching between Video Courses and Study Notes."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((course) => (
            <CourseResourceCard
              key={course.url}
              course={course}
              isFavorite={favUrls.has(course.url)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
