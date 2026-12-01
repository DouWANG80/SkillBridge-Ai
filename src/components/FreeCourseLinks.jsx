"use client";

import { PlayCircle, FileText, ExternalLink, Heart } from "lucide-react";
import { getFreeCoursesForTopic } from "@/lib/freeCourses";

/**
 * Compact, reusable free video & study notes pills matched to a skill or quiz topic.
 */
export function FreeCoursePills({
  topic,
  limit = 2,
  favorites = [],
  onToggleFavorite,
}) {
  const courses = getFreeCoursesForTopic(topic, limit);
  if (!courses.length) return null;

  const favUrls = new Set(favorites.map((f) => f.url));

  return (
    <div className="flex flex-wrap gap-1.5">
      {courses.map((course) => {
        const isNotes = course.kind === "notes";
        const isFav = favUrls.has(course.url);

        return (
          <div
            key={course.url}
            className={`inline-flex items-center rounded-lg border transition-colors ${
              isNotes
                ? "border-amber-400/25 bg-amber-500/10 text-amber-100 hover:border-amber-400/50"
                : "border-emerald-400/25 bg-emerald-500/10 text-emerald-100 hover:border-emerald-400/50"
            }`}
          >
            <a
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium hover:text-white transition-colors"
            >
              {isNotes ? (
                <FileText className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              ) : (
                <PlayCircle className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
              )}
              <span className="truncate max-w-[180px]">{course.title}</span>
              <ExternalLink className="h-3 w-3 shrink-0 opacity-70" />
            </a>

            {onToggleFavorite && (
              <button
                type="button"
                onClick={() =>
                  onToggleFavorite({ ...course, matchedSkill: topic || "General" })
                }
                aria-label={isFav ? "Remove from favourites" : "Save to favourites"}
                title={isFav ? "Saved in Favourites" : "Save to Favourites"}
                className="pr-2 pl-1 py-1 border-l border-white/10 text-zinc-400 hover:text-rose-400 transition-colors cursor-pointer"
              >
                <Heart
                  className={`h-3 w-3 ${
                    isFav ? "fill-rose-400 text-rose-400" : ""
                  }`}
                />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Rich card for Free Video Courses & Study Notes used in Dashboard and Courses Hub.
 */
export function CourseResourceCard({
  course,
  isFavorite = false,
  onToggleFavorite,
}) {
  const isNotes = course.kind === "notes";

  return (
    <div className="group glass-card glass-card-hover rounded-2xl p-4 flex flex-col justify-between gap-3">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${
              isNotes
                ? "border-amber-400/30 bg-amber-500/15 text-amber-200"
                : "border-emerald-400/30 bg-emerald-500/15 text-emerald-200"
            }`}
          >
            {isNotes ? (
              <FileText className="h-3 w-3" />
            ) : (
              <PlayCircle className="h-3 w-3" />
            )}
            {course.format}
          </span>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] text-zinc-400">
              {course.duration}
            </span>
            {onToggleFavorite && (
              <button
                type="button"
                onClick={() => onToggleFavorite(course)}
                aria-label={
                  isFavorite ? "Remove from favourites" : "Save to favourites"
                }
                title={isFavorite ? "Remove from Favourites" : "Save to Favourites"}
                className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-rose-400 transition-colors cursor-pointer"
              >
                <Heart
                  className={`h-3.5 w-3.5 ${
                    isFavorite ? "fill-rose-400 text-rose-400" : ""
                  }`}
                />
              </button>
            )}
          </div>
        </div>

        <a
          href={course.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block space-y-1"
        >
          <p className="text-sm font-semibold text-white group-hover:text-emerald-200 transition-colors leading-snug">
            {course.title}
          </p>
          <p className="text-xs text-zinc-400">{course.provider}</p>
        </a>
      </div>

      <div className="flex items-center justify-between text-[11px] pt-2 border-t border-white/10">
        <span className="text-zinc-400 truncate max-w-[155px]">
          {course.matchedSkill ? `Skill: ${course.matchedSkill}` : "Free Resource"}
        </span>
        <a
          href={course.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 font-semibold ${
            isNotes
              ? "text-amber-300 hover:text-amber-200"
              : "text-emerald-300 hover:text-emerald-200"
          }`}
        >
          {isNotes ? "Read Notes" : "Watch Video"}
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
