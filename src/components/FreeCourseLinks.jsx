"use client";

import { PlayCircle, ExternalLink } from "lucide-react";
import { getFreeCoursesForTopic } from "@/lib/freeCourses";

/**
 * Compact, reusable free video & interactive course links matched to a skill or quiz topic.
 */
export function FreeCoursePills({ topic, limit = 2 }) {
  const courses = getFreeCoursesForTopic(topic, limit);
  if (!courses.length) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {courses.map((course) => (
        <a
          key={course.url}
          href={course.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-100 hover:border-amber-400/45 hover:bg-amber-500/15 hover:text-amber-100 transition-colors"
        >
          <PlayCircle className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
          <span className="truncate max-w-[200px]">{course.title}</span>
          <ExternalLink className="h-3 w-3 shrink-0 opacity-70" />
        </a>
      ))}
    </div>
  );
}
