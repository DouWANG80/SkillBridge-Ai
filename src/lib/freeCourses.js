// Verified free video courses and interactive learning resources matched to student skills & quiz topics.

const COURSE_CATALOG = [
  {
    keywords: ["javascript", "js", "async", "promise", "es6", "dom"],
    courses: [
      {
        title: "JavaScript Full Course for Beginners",
        provider: "freeCodeCamp • YouTube",
        format: "Video Course",
        duration: "3h 26m",
        url: "https://www.youtube.com/results?search_query=freecodecamp+javascript+full+course",
      },
      {
        title: "JavaScript Algorithms & Data Structures",
        provider: "freeCodeCamp",
        format: "Interactive",
        duration: "Self-paced",
        url: "https://www.freecodecamp.org/learn/",
      },
    ],
  },
  {
    keywords: ["typescript", "ts", "generics", "types"],
    courses: [
      {
        title: "TypeScript Full Course for Beginners",
        provider: "freeCodeCamp • YouTube",
        format: "Video Course",
        duration: "5h+",
        url: "https://www.youtube.com/results?search_query=freecodecamp+typescript+tutorial+for+beginners",
      },
      {
        title: "Official TypeScript Handbook",
        provider: "TypeScript Docs",
        format: "Free Guide",
        duration: "Self-paced",
        url: "https://www.typescriptlang.org/docs/handbook/intro.html",
      },
    ],
  },
  {
    keywords: ["next", "nextjs", "app router", "ssr"],
    courses: [
      {
        title: "Next.js Official Interactive Course",
        provider: "Vercel • Next.js Learn",
        format: "Interactive",
        duration: "16 Chapters",
        url: "https://nextjs.org/learn",
      },
      {
        title: "Next.js Full Course Video Tutorial",
        provider: "freeCodeCamp • YouTube",
        format: "Video Course",
        duration: "4h+",
        url: "https://www.youtube.com/results?search_query=freecodecamp+nextjs+full+course",
      },
    ],
  },
  {
    keywords: ["react", "hooks", "jsx", "frontend", "ui"],
    courses: [
      {
        title: "React Official Interactive Tutorial",
        provider: "react.dev",
        format: "Interactive",
        duration: "Self-paced",
        url: "https://react.dev/learn",
      },
      {
        title: "React Full Course for Beginners",
        provider: "freeCodeCamp • YouTube",
        format: "Video Course",
        duration: "11h",
        url: "https://www.youtube.com/results?search_query=freecodecamp+react+full+course",
      },
    ],
  },
  {
    keywords: ["html", "css", "tailwind", "responsive", "web"],
    courses: [
      {
        title: "CS50 Web Programming (Video Lectures)",
        provider: "Harvard CS50",
        format: "Video Course",
        duration: "12 Weeks",
        url: "https://cs50.harvard.edu/web/",
      },
      {
        title: "Learn Web Development",
        provider: "MDN Web Docs",
        format: "Free Guide",
        duration: "Self-paced",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
      },
    ],
  },
  {
    keywords: ["python", "django", "flask", "fastapi"],
    courses: [
      {
        title: "CS50 Programming with Python (Videos)",
        provider: "Harvard CS50",
        format: "Video Course",
        duration: "10 Lectures",
        url: "https://cs50.harvard.edu/python/",
      },
      {
        title: "Python for Everybody Video Course",
        provider: "freeCodeCamp • YouTube",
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
        title: "CS50 Introduction to Databases with SQL",
        provider: "Harvard CS50",
        format: "Video Course",
        duration: "7 Lectures",
        url: "https://cs50.harvard.edu/sql/",
      },
      {
        title: "SQLBolt Interactive SQL Lessons",
        provider: "SQLBolt",
        format: "Interactive",
        duration: "2h",
        url: "https://sqlbolt.com/",
      },
    ],
  },
  {
    keywords: ["node", "express", "backend", "api", "rest", "http", "server", "auth"],
    courses: [
      {
        title: "Node.js & Express API Full Video Course",
        provider: "freeCodeCamp • YouTube",
        format: "Video Course",
        duration: "8h",
        url: "https://www.youtube.com/results?search_query=freecodecamp+nodejs+express+full+course",
      },
      {
        title: "APIs & Backend Roadmap",
        provider: "roadmap.sh",
        format: "Free Guide",
        duration: "Self-paced",
        url: "https://roadmap.sh/",
      },
    ],
  },
  {
    keywords: ["ai", "llm", "gemini", "ml", "machine learning", "rag", "vector", "data", "prompt"],
    courses: [
      {
        title: "CS50 Artificial Intelligence (Video Lectures)",
        provider: "Harvard CS50",
        format: "Video Course",
        duration: "7 Lectures",
        url: "https://cs50.harvard.edu/ai/",
      },
      {
        title: "Kaggle Free AI & Machine Learning Courses",
        provider: "Kaggle Learn",
        format: "Interactive",
        duration: "4h / course",
        url: "https://www.kaggle.com/learn",
      },
      {
        title: "Google Gemini API Developer Docs",
        provider: "Google AI for Developers",
        format: "Free Guide",
        duration: "Self-paced",
        url: "https://ai.google.dev/gemini-api/docs",
      },
    ],
  },
  {
    keywords: ["git", "github", "version control", "branch"],
    courses: [
      {
        title: "Learn Git Branching (Visual Sandbox)",
        provider: "LearnGitBranching",
        format: "Interactive",
        duration: "1h",
        url: "https://learngitbranching.js.org/",
      },
      {
        title: "Git and GitHub Crash Course",
        provider: "freeCodeCamp • YouTube",
        format: "Video Course",
        duration: "1h 08m",
        url: "https://www.youtube.com/results?search_query=freecodecamp+git+and+github+for+beginners",
      },
    ],
  },
  {
    keywords: ["docker", "kubernetes", "cloud", "aws", "devops", "ci/cd", "linux", "deploy"],
    courses: [
      {
        title: "Docker & Containers Full Video Course",
        provider: "freeCodeCamp • YouTube",
        format: "Video Course",
        duration: "2h 10m",
        url: "https://www.youtube.com/results?search_query=freecodecamp+docker+tutorial+for+beginners",
      },
      {
        title: "DevOps & Cloud Skill Roadmap",
        provider: "roadmap.sh",
        format: "Free Guide",
        duration: "Self-paced",
        url: "https://roadmap.sh/",
      },
    ],
  },
];

/**
 * Returns up to `limit` free video/interactive course links matched to a skill or quiz topic.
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
    return matched.slice(0, limit);
  }

  // Fallback: real YouTube course search for the exact topic + freeCodeCamp channel
  const encodedQuery = encodeURIComponent(
    `${cleanTopic || "software engineering"} full course tutorial`
  );
  return [
    {
      title: `${cleanTopic || "Programming"} Free Video Tutorials`,
      provider: "YouTube • Free Courses",
      format: "Video Course",
      duration: "Free Videos",
      url: `https://www.youtube.com/results?search_query=${encodedQuery}`,
    },
    {
      title: "freeCodeCamp Video Library",
      provider: "freeCodeCamp • YouTube",
      format: "Video Channel",
      duration: "Free",
      url: "https://www.youtube.com/@freecodecamp",
    },
  ].slice(0, limit);
}

/**
 * Collects unique recommended free courses across multiple skills/topics.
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
      ...getFreeCoursesForTopic("React", 1).map((c) => ({
        ...c,
        matchedSkill: "Frontend",
      })),
      ...getFreeCoursesForTopic("Python", 1).map((c) => ({
        ...c,
        matchedSkill: "Python",
      })),
      ...getFreeCoursesForTopic("AI LLM", 1).map((c) => ({
        ...c,
        matchedSkill: "AI & LLMs",
      })),
    ].slice(0, limit);
  }

  return results;
}
