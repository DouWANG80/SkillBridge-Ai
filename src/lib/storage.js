// Client-side localStorage persistence, student accounts, and session helpers for SYNAPSE AI.
// Note: We NEVER store fake AI responses here — only user accounts, profile inputs,
// real Gemini-generated results saved from API calls, and user progress.

export const STORAGE_KEY = "synapse_ai_state_v1";
export const ACCOUNTS_KEY = "synapse_accounts_v1";
export const SESSION_KEY = "synapse_session_v1";

export const DEMO_ACCOUNT = {
  name: "Aarav Sharma",
  email: "demo@synapse.ai",
  role: "Computer Science Student",
  isDemo: true,
};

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
  favorites: [], // Saved courses, videos, and study notes
  preferences: {
    learningFormat: "both", // "both" | "video" | "notes"
  },
  lastUpdated: null,
};

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function encodeSecret(password) {
  try {
    return btoa(unescape(encodeURIComponent(`sb::${password}`)));
  } catch {
    return `sb::${password}`;
  }
}

function stateKeyForUser(email) {
  const clean = normalizeEmail(email);
  return clean ? `${STORAGE_KEY}::${clean}` : STORAGE_KEY;
}

function readAccounts() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch (err) {
    console.error("Failed to save accounts:", err);
  }
}

export function getCurrentSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.email ? parsed : null;
  } catch {
    return null;
  }
}

function saveSession(session) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch (err) {
    console.error("Failed to save session:", err);
  }
}

export function logoutSession() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch (err) {
    console.error("Failed to clear session:", err);
  }
}

export function registerAccount({ name, email, password, role = "Student" }) {
  const cleanName = String(name || "").trim();
  const cleanEmail = normalizeEmail(email);
  const cleanPassword = String(password || "");

  if (cleanName.length < 2) {
    throw new Error("Please enter your full name (at least 2 characters).");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error("Please enter a valid email address.");
  }
  if (cleanPassword.length < 6) {
    throw new Error("Password must be at least 6 characters long.");
  }
  if (cleanEmail === DEMO_ACCOUNT.email) {
    throw new Error("That email is reserved for the Demo Student account.");
  }

  const accounts = readAccounts();
  if (accounts.some((acc) => acc.email === cleanEmail)) {
    throw new Error("An account with this email already exists. Please sign in.");
  }

  const now = new Date().toISOString();
  const newAccount = {
    name: cleanName,
    email: cleanEmail,
    role: String(role || "Student").trim() || "Student",
    passwordHash: encodeSecret(cleanPassword),
    createdAt: now,
  };
  writeAccounts([...accounts, newAccount]);

  const session = {
    name: newAccount.name,
    email: newAccount.email,
    role: newAccount.role,
    isDemo: false,
    signedInAt: now,
  };
  saveSession(session);

  // Pre-seed profile name for convenience
  const existingState = loadAppState(cleanEmail);
  if (!existingState.profile.name) {
    saveAppState(
      {
        ...existingState,
        profile: { ...existingState.profile, name: cleanName },
      },
      cleanEmail
    );
  }

  return session;
}

export function loginAccount({ email, password }) {
  const cleanEmail = normalizeEmail(email);
  const cleanPassword = String(password || "");

  if (!cleanEmail || !cleanPassword) {
    throw new Error("Please enter both your email and password.");
  }

  if (cleanEmail === DEMO_ACCOUNT.email && cleanPassword === "demo1234") {
    return loginDemoAccount();
  }

  const accounts = readAccounts();
  const found = accounts.find((acc) => acc.email === cleanEmail);
  if (!found || found.passwordHash !== encodeSecret(cleanPassword)) {
    throw new Error("Invalid email or password. Try again or use Demo Student Login.");
  }

  const session = {
    name: found.name,
    email: found.email,
    role: found.role || "Student",
    isDemo: false,
    signedInAt: new Date().toISOString(),
  };
  saveSession(session);
  return session;
}

export function loginDemoAccount() {
  const session = {
    ...DEMO_ACCOUNT,
    signedInAt: new Date().toISOString(),
  };
  saveSession(session);

  // Pre-fill only profile inputs for demo convenience (never fake AI outputs)
  const existing = loadAppState(DEMO_ACCOUNT.email);
  if (!existing.profile.name && existing.profile.currentSkills.length === 0) {
    saveAppState(
      {
        ...existing,
        profile: SAMPLE_STUDENT_PROFILE,
      },
      DEMO_ACCOUNT.email
    );
  }

  return session;
}

export function updateSessionProfile({ name, role }) {
  const current = getCurrentSession();
  if (!current) return null;
  const updated = {
    ...current,
    name: String(name || current.name).trim() || current.name,
    role: String(role || current.role).trim() || current.role,
  };
  saveSession(updated);

  if (!current.isDemo) {
    const accounts = readAccounts().map((acc) =>
      acc.email === current.email
        ? { ...acc, name: updated.name, role: updated.role }
        : acc
    );
    writeAccounts(accounts);
  }
  return updated;
}

export function loadAppState(userEmail) {
  if (typeof window === "undefined") return INITIAL_STATE;
  try {
    const raw = window.localStorage.getItem(stateKeyForUser(userEmail));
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
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      preferences: {
        ...INITIAL_STATE.preferences,
        ...(parsed.preferences || {}),
      },
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function saveAppState(nextState, userEmail) {
  if (typeof window === "undefined") return;
  try {
    const payload = {
      ...nextState,
      lastUpdated: new Date().toISOString(),
    };
    window.localStorage.setItem(
      stateKeyForUser(userEmail),
      JSON.stringify(payload)
    );
  } catch (err) {
    console.error("Failed to save SYNAPSE AI state to localStorage:", err);
  }
}

export function clearAppState(userEmail) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(stateKeyForUser(userEmail));
  } catch (err) {
    console.error("Failed to clear SYNAPSE AI state:", err);
  }
}
