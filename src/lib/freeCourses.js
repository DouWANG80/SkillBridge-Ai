// Verified free video courses, study notes, and interactive guides matched to student skills & quiz topics.

const COURSE_CATALOG = [
  {
    keywords: ["javascript", "js", "async", "promise", "es6", "dom"],
    courses: [
      {
        title: "JavaScript Full Video Course",
        provider: "freeCodeCamp • YouTube",
        kind: "video",
        format: "Video Course",
        duration: "3h 26m",
        url: "https://www.youtube.com/results?search_query=freecodecamp+javascript+full+course",
      },
      {
        title: "JavaScript Study Guide & Notes",
        provider: "MDN Web Docs",
        kind: "notes",
        format: "Study Notes",
        duration: "Cheat Sheet",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
      },
      {
        title: "JavaScript Algorithms Track",
        provider: "freeCodeCamp",
        kind: "notes",
        format: "Interactive Notes",
        duration: "Self-paced",
        url: "https://www.freecodecamp.org/learn/",
      },
    ],
  },
  {
    keywords: ["typescript", "ts", "generics", "types"],
    courses: [
      {
        title: "TypeScript Full Video Course",
        provider: "freeCodeCamp • YouTube",
        kind: "video",
        format: "Video Course",
        duration: "5h+",
        url: "https://www.youtube.com/results?search_query=freecodecamp+typescript+tutorial+for+beginners",
      },
      {
        title: "Official TypeScript Handbook Notes",
        provider: "TypeScript Docs",
        kind: "notes",
        format: "Study Notes",
        duration: "Reference",
        url: "https://www.typescriptlang.org/docs/handbook/intro.html",
      },
    ],
  },
  {
    keywords: ["next", "nextjs", "app router", "ssr"],
    courses: [
      {
        title: "Next.js Full Course Video Tutorial",
        provider: "freeCodeCamp • YouTube",
        kind: "video",
        format: "Video Course",
        duration: "4h+",
        url: "https://www.youtube.com/results?search_query=freecodecamp+nextjs+full+course",
      },
      {
        title: "Next.js Official Learn Notes",
        provider: "Vercel • Next.js Learn",
        kind: "notes",
        format: "Interactive Notes",
        duration: "16 Chapters",
        url: "https://nextjs.org/learn",
      },
    ],
  },
  {
    keywords: ["react", "hooks", "jsx", "frontend", "ui"],
    courses: [
      {
        title: "React Full Video Course",
        provider: "freeCodeCamp • YouTube",
        kind: "video",
        format: "Video Course",
        duration: "11h",
        url: "https://www.youtube.com/results?search_query=freecodecamp+react+full+course",
      },
      {
        title: "React Official Study Guide",
        provider: "react.dev",
        kind: "notes",
        format: "Study Notes",
        duration: "Self-paced",
        url: "https://react.dev/learn",
      },
    ],
  },
  {
    keywords: ["html", "css", "tailwind", "responsive", "web"],
    courses: [
      {
        title: "CS50 Web Video Lectures",
        provider: "Harvard CS50",
        kind: "video",
        format: "Video Course",
        duration: "12 Weeks",
        url: "https://cs50.harvard.edu/web/",
      },
      {
        title: "Web Development Study Notes",
        provider: "MDN Web Docs",
        kind: "notes",
        format: "Study Notes",
        duration: "Self-paced",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
      },
    ],
  },
  {
    keywords: ["python", "django", "flask", "fastapi"],
    courses: [
      {
        title: "CS50 Python Video Lectures",
        provider: "Harvard CS50",
        kind: "video",
        format: "Video Course",
        duration: "10 Lectures",
        url: "https://cs50.harvard.edu/python/",
      },
      {
        title: "Python Official Tutorial Notes",
        provider: "Python.org",
        kind: "notes",
        format: "Study Notes",
        duration: "Official Guide",
        url: "https://docs.python.org/3/tutorial/",
      },
      {
        title: "Python for Everybody Full Video",
        provider: "freeCodeCamp • YouTube",
        kind: "video",
        format: "Video Course",
        duration: "13h",
        url: "https://www.youtube.com/results?search_query=freecodecamp+python+for+everybody+full+course",
      },
    ],
  },
  {
    keywords: ["sql", "database", "postgres", "mysql", "mongodb", "query", "join"],
    courses: [
      {
        title: "CS50 SQL Video Lectures",
        provider: "Harvard CS50",
        kind: "video",
        format: "Video Course",
        duration: "7 Lectures",
        url: "https://cs50.harvard.edu/sql/",
      },
      {
        title: "SQLBolt Interactive Notes",
        provider: "SQLBolt",
        kind: "notes",
        format: "Interactive Notes",
        duration: "2h",
        url: "https://sqlbolt.com/",
      },
      {
        title: "PostgreSQL SQL Tutorial Notes",
        provider: "PostgreSQL Docs",
        kind: "notes",
        format: "Study Notes",
        duration: "Reference",
        url: "https://www.postgresql.org/docs/current/tutorial.html",
      },
    ],
  },
  {
    keywords: ["node", "express", "backend", "api", "rest", "http", "server", "auth"],
    courses: [
      {
        title: "Node.js & Express Video Course",
        provider: "freeCodeCamp • YouTube",
        kind: "video",
        format: "Video Course",
        duration: "8h",
        url: "https://www.youtube.com/results?search_query=freecodecamp+nodejs+express+full+course",
      },
      {
        title: "Node.js Official Learning Notes",
        provider: "Node.js Docs",
        kind: "notes",
        format: "Study Notes",
        duration: "Guide",
        url: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
      },
      {
        title: "Backend Architecture Roadmap",
        provider: "roadmap.sh",
        kind: "notes",
        format: "Visual Notes",
        duration: "Self-paced",
        url: "https://roadmap.sh/",
      },
    ],
  },
  {
    keywords: ["ai", "llm", "gemini", "ml", "machine learning", "rag", "vector", "data", "prompt"],
    courses: [
      {
        title: "CS50 AI Video Lectures",
        provider: "Harvard CS50",
        kind: "video",
        format: "Video Course",
        duration: "7 Lectures",
        url: "https://cs50.harvard.edu/ai/",
      },
      {
        title: "Google Gemini API Notes & Guides",
        provider: "Google AI for Developers",
        kind: "notes",
        format: "Study Notes",
        duration: "Docs",
        url: "https://ai.google.dev/gemini-api/docs",
      },
      {
        title: "Kaggle AI & ML Micro-Courses",
        provider: "Kaggle Learn",
        kind: "notes",
        format: "Interactive Notes",
        duration: "4h / course",
        url: "https://www.kaggle.com/learn",
      },
    ],
  },
  {
    keywords: ["git", "github", "version control", "branch"],
    courses: [
      {
        title: "Git & GitHub Crash Course Video",
        provider: "freeCodeCamp • YouTube",
        kind: "video",
        format: "Video Course",
        duration: "1h 08m",
        url: "https://www.youtube.com/results?search_query=freecodecamp+git+and+github+for+beginners",
      },
      {
        title: "Pro Git Book (Free Study Notes)",
        provider: "Git SCM",
        kind: "notes",
        format: "Study Notes",
        duration: "Reference",
        url: "https://git-scm.com/book/en/v2",
      },
      {
        title: "Learn Git Branching Sandbox",
        provider: "LearnGitBranching",
        kind: "notes",
        format: "Interactive Notes",
        duration: "1h",
        url: "https://learngitbranching.js.org/",
      },
    ],
  },
  {
    keywords: ["docker", "kubernetes", "cloud", "aws", "devops", "ci/cd", "linux", "deploy"],
    courses: [
      {
        title: "Docker & Containers Video Course",
        provider: "freeCodeCamp • YouTube",
        kind: "video",
        format: "Video Course",
        duration: "2h 10m",
        url: "https://www.youtube.com/results?search_query=freecodecamp+docker+tutorial+for+beginners",
      },
      {
        title: "Docker Official Get-Started Notes",
        provider: "Docker Docs",
        kind: "notes",
        format: "Study Notes",
        duration: "Guide",
        url: "https://docs.docker.com/get-started/",
      },
    ],
  },
];

export const ALL_CURATED_RESOURCES = Array.from(
  new Map(
    COURSE_CATALOG.flatMap((entry) =>
      entry.courses.map((c) => [
        c.url,
        { ...c, matchedSkill: entry.keywords[0].toUpperCase() },
      ])
    )
  ).values()
);

/**
 * Returns balanced free video + study notes links matched to a skill or quiz topic.
 */
export function getFreeCoursesForTopic(topic, limit = 2) {
  const cleanTopic = String(topic || "").trim();
  const lower = cleanTopic.toLowerCase();

  const matched = [];
  for (const entry of COURSE_CATALOG) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      for (const course of entry.courses) {
        if (!matched.some((m) => m.url === course.url)) {
          matched.push(course);
        }
      }
    }
  }

  if (matched.length > 0) {
    // Ensure at least 1 video and 1 notes link appear first when limit >= 2
    const videos = matched.filter((c) => c.kind === "video");
    const notes = matched.filter((c) => c.kind === "notes");
    const ordered = [];
    const maxLen = Math.max(videos.length, notes.length);
    for (let i = 0; i < maxLen; i++) {
      if (videos[i]) ordered.push(videos[i]);
      if (notes[i]) ordered.push(notes[i]);
    }
    return ordered.slice(0, limit);
  }

  const encodedVideoQuery = encodeURIComponent(
    `${cleanTopic || "software engineering"} full course tutorial`
  );
  const encodedNotesQuery = encodeURIComponent(
    `${cleanTopic || "programming"} cheat sheet notes`
  );

  return [
    {
      title: `${cleanTopic || "Skill"} Free Video Course`,
      provider: "YouTube • Free Videos",
      kind: "video",
      format: "Video Course",
      duration: "Free Videos",
      url: `https://www.youtube.com/results?search_query=${encodedVideoQuery}`,
    },
    {
      title: `${cleanTopic || "Skill"} Study Notes & Roadmap`,
      provider: "roadmap.sh & Guides",
      kind: "notes",
      format: "Study Notes",
      duration: "Free Notes",
      url: cleanTopic
        ? `https://www.freecodecamp.org/news/search/?query=${encodedNotesQuery}`
        : "https://roadmap.sh/",
    },
  ].slice(0, limit);
}

/**
 * Collects unique recommended free video courses and study notes across multiple skills/topics.
 */
export function getCoursesForSkills(skills = [], limit = 6) {
  const seen = new Set();
  const results = [];

  for (const skill of skills) {
    const label = typeof skill === "string" ? skill : skill?.skill;
    if (!label) continue;
    for (const course of getFreeCoursesForTopic(label, 2)) {
      if (!seen.has(course.url)) {
        seen.add(course.url);
        results.push({ ...course, matchedSkill: label });
      }
      if (results.length >= limit) return results;
    }
  }

  if (results.length === 0) {
    return [
      ...getFreeCoursesForTopic("React", 2).map((c) => ({
        ...c,
        matchedSkill: "Frontend",
      })),
      ...getFreeCoursesForTopic("Python", 2).map((c) => ({
        ...c,
        matchedSkill: "Python",
      })),
      ...getFreeCoursesForTopic("AI LLM", 2).map((c) => ({
        ...c,
        matchedSkill: "AI & LLMs",
      })),
    ].slice(0, limit);
  }

  return results;
}
