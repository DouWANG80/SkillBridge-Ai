// Client-side localStorage persistence & initial state helpers for SkillBridge AI.
// Note: We NEVER store fake AI responses here — only user profile inputs,
// real Gemini-generated results saved from API calls, and user progress.

export const STORAGE_KEY = "skillbridge_ai_state_v1";

export const DEFAULT_PROFILE = {
  name: "",
  currentSkills: [],
  careerGoal: "",
  experienceLevel: "Beginner",
  dailyHours: 2,
  notes: "",
};

export const SAMPLE_STUDENT_PROFILE = {
  name: "Aarav Sharma",
  currentSkills: ["HTML", "CSS", "JavaScript", "Git", "Basic React"],
  careerGoal: "Full-Stack AI Engineer",
  experienceLevel: "Beginner",
  dailyHours: 2.5,
  notes:
    "2nd-year CS student aiming for summer internships. Comfortable building static pages, want to master backend APIs, databases, TypeScript, and LLM integration.",
};

export const INITIAL_STATE = {
  profile: DEFAULT_PROFILE,
  analysis: null, // Populated only by /api/analyze-skills
  roadmap: null, // Populated only by /api/generate-roadmap
  quizHistory: [], // Populated only by /api/quiz/generate + /api/quiz/evaluate
  lastUpdated: null,
};

export function loadAppState() {
  if (typeof window === "undefined") return INITIAL_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...INITIAL_STATE,
      ...parsed,
      profile: {
        ...DEFAULT_PROFILE,
        ...(parsed.profile || {}),
        currentSkills: Array.isArray(parsed?.profile?.currentSkills)
          ? parsed.profile.currentSkills
          : [],
      },
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function saveAppState(nextState) {
  if (typeof window === "undefined") return;
  try {
    const payload = {
      ...nextState,
      lastUpdated: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.error("Failed to save SkillBridge state to localStorage:", err);
  }
}

export function clearAppState() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error("Failed to clear SkillBridge state:", err);
  }
}
