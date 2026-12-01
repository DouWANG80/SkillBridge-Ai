"use client";

import { useCallback, useEffect, useState } from "react";
import {
  clearAppState,
  getCurrentSession,
  INITIAL_STATE,
  loadAppState,
  logoutSession,
  saveAppState,
} from "@/lib/storage";
import Navbar from "./Navbar";
import AuthPortal from "./AuthPortal";
import ApiSetupModal from "./ApiSetupModal";
import DashboardView from "./DashboardView";
import ProfileAnalysisView from "./ProfileAnalysisView";
import RoadmapView from "./RoadmapView";
import QuizView from "./QuizView";

export default function SkillBridgeApp() {
  const [session, setSession] = useState(null);
  const [appState, setAppState] = useState(INITIAL_STATE);
  const [hydrated, setHydrated] = useState(false);

  const [activeTab, setActiveTab] = useState("dashboard");
  const [targetedQuizTopic, setTargetedQuizTopic] = useState("");

  const [apiHealth, setApiHealth] = useState(null);
  const [isCheckingHealth, setIsCheckingHealth] = useState(false);
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState("");

  const [isGeneratingRoadmap, setIsGeneratingRoadmap] = useState(false);
  const [roadmapError, setRoadmapError] = useState("");

  // Load saved session and per-user progress from localStorage after mount
  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      const savedSession = getCurrentSession();
      setSession(savedSession);
      if (savedSession?.email) {
        setAppState(loadAppState(savedSession.email));
      }
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Save state changes to localStorage scoped to the signed-in student
  useEffect(() => {
    if (!hydrated || !session?.email) return;
    saveAppState(appState, session.email);
  }, [appState, hydrated, session]);

  const checkApiHealth = useCallback(async () => {
    setIsCheckingHealth(true);
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      const data = await res.json();
      setApiHealth(data);
    } catch {
      setApiHealth({ configured: false, error: "Could not reach /api/health" });
    } finally {
      setIsCheckingHealth(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/health", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (active) setApiHealth(data);
      })
      .catch(() => {
        if (active) {
          setApiHealth({
            configured: false,
            error: "Could not reach /api/health",
          });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const handleUpdateProfile = (nextProfile) => {
    setAppState((prev) => ({
      ...prev,
      profile: nextProfile,
    }));
  };

  const handleRunAnalysis = async () => {
    setAnalysisError("");
    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/analyze-skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: appState.profile }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze skills with Gemini.");
      }
      setAppState((prev) => ({
        ...prev,
        analysis: data,
      }));
    } catch (err) {
      setAnalysisError(err.message || "Unexpected error during analysis.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerateRoadmap = async () => {
    setRoadmapError("");
    setIsGeneratingRoadmap(true);
    try {
      const res = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile: appState.profile,
          analysis: appState.analysis,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate 30-day roadmap.");
      }
      setAppState((prev) => ({
        ...prev,
        roadmap: {
          ...data,
          completedDays: [],
        },
      }));
    } catch (err) {
      setRoadmapError(err.message || "Unexpected error generating roadmap.");
    } finally {
      setIsGeneratingRoadmap(false);
    }
  };

  const handleToggleDayComplete = (dayNumber) => {
    setAppState((prev) => {
      if (!prev.roadmap) return prev;
      const existing = new Set(prev.roadmap.completedDays || []);
      if (existing.has(dayNumber)) {
        existing.delete(dayNumber);
      } else {
        existing.add(dayNumber);
      }
      const isNowComplete = existing.has(dayNumber);
      const updatedDays = (prev.roadmap.days || []).map((d) => {
        if (d.day !== dayNumber) return d;
        return {
          ...d,
          tasks: (d.tasks || []).map((t) =>
            typeof t === "object"
              ? { ...t, done: isNowComplete }
              : { id: `${dayNumber}-t`, text: t, done: isNowComplete }
          ),
        };
      });

      return {
        ...prev,
        roadmap: {
          ...prev.roadmap,
          days: updatedDays,
          completedDays: Array.from(existing).sort((a, b) => a - b),
        },
      };
    });
  };

  const handleToggleTaskComplete = (dayNumber, taskIndex) => {
    setAppState((prev) => {
      if (!prev.roadmap) return prev;
      let dayAllDone = false;
      const updatedDays = (prev.roadmap.days || []).map((d) => {
        if (d.day !== dayNumber) return d;
        const nextTasks = (d.tasks || []).map((t, idx) => {
          const obj =
            typeof t === "object"
              ? t
              : { id: `${dayNumber}-${idx}`, text: t, done: false };
          if (idx !== taskIndex) return obj;
          return { ...obj, done: !obj.done };
        });
        dayAllDone = nextTasks.length > 0 && nextTasks.every((t) => t.done);
        return { ...d, tasks: nextTasks };
      });

      const completedSet = new Set(prev.roadmap.completedDays || []);
      if (dayAllDone) {
        completedSet.add(dayNumber);
      } else {
        completedSet.delete(dayNumber);
      }

      return {
        ...prev,
        roadmap: {
          ...prev.roadmap,
          days: updatedDays,
          completedDays: Array.from(completedSet).sort((a, b) => a - b),
        },
      };
    });
  };

  const handleSaveQuizResult = (quizRecord) => {
    setAppState((prev) => ({
      ...prev,
      quizHistory: [quizRecord, ...(prev.quizHistory || [])].slice(0, 20),
    }));
  };

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleStartTargetedQuiz = (topicName) => {
    setTargetedQuizTopic(topicName);
    handleSelectTab("quiz");
  };

  const handleAuthenticated = (nextSession) => {
    setSession(nextSession);
    setAppState(loadAppState(nextSession.email));
    setAnalysisError("");
    setRoadmapError("");
    setTargetedQuizTopic("");
    setActiveTab("dashboard");
  };

  const handleLogout = () => {
    logoutSession();
    setSession(null);
    setAppState(INITIAL_STATE);
    setAnalysisError("");
    setRoadmapError("");
    setTargetedQuizTopic("");
    setActiveTab("dashboard");
  };

  const handleResetAll = () => {
    if (session?.email) {
      clearAppState(session.email);
    }
    setAppState({
      ...INITIAL_STATE,
      profile: {
        ...INITIAL_STATE.profile,
        name: session?.name || "",
      },
    });
    setAnalysisError("");
    setRoadmapError("");
    setTargetedQuizTopic("");
    setActiveTab("dashboard");
  };

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass-card rounded-2xl px-6 py-4 font-mono text-xs text-zinc-300">
          Loading LearnPulse AI...
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <>
        <AuthPortal
          apiHealth={apiHealth}
          onAuthenticated={handleAuthenticated}
          onOpenApiModal={() => setIsApiModalOpen(true)}
        />
        <ApiSetupModal
          isOpen={isApiModalOpen}
          onClose={() => setIsApiModalOpen(false)}
          apiHealth={apiHealth}
          isChecking={isCheckingHealth}
          onRecheck={checkApiHealth}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        apiHealth={apiHealth}
        onOpenApiModal={() => setIsApiModalOpen(true)}
        onResetAll={handleResetAll}
        session={session}
        onLogout={handleLogout}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div key={activeTab} className="animate-fade-in">
          {activeTab === "dashboard" && (
            <DashboardView
              appState={appState}
              apiHealth={apiHealth}
              session={session}
              onNavigate={handleSelectTab}
              onStartTargetedQuiz={handleStartTargetedQuiz}
              onOpenApiModal={() => setIsApiModalOpen(true)}
              onLogout={handleLogout}
            />
          )}

          {activeTab === "profile" && (
            <ProfileAnalysisView
              profile={appState.profile}
              analysis={appState.analysis}
              onUpdateProfile={handleUpdateProfile}
              onRunAnalysis={handleRunAnalysis}
              isAnalyzing={isAnalyzing}
              analysisError={analysisError}
              onGoToRoadmap={() => handleSelectTab("roadmap")}
              onStartTargetedQuiz={handleStartTargetedQuiz}
            />
          )}

          {activeTab === "roadmap" && (
            <RoadmapView
              profile={appState.profile}
              analysis={appState.analysis}
              roadmap={appState.roadmap}
              isGenerating={isGeneratingRoadmap}
              roadmapError={roadmapError}
              onGenerateRoadmap={handleGenerateRoadmap}
              onToggleDayComplete={handleToggleDayComplete}
              onToggleTaskComplete={handleToggleTaskComplete}
              onStartTargetedQuiz={handleStartTargetedQuiz}
              onGoToProfile={() => handleSelectTab("profile")}
            />
          )}

          {activeTab === "quiz" && (
            <QuizView
              key={targetedQuizTopic || "default-quiz"}
              profile={appState.profile}
              analysis={appState.analysis}
              roadmap={appState.roadmap}
              quizHistory={appState.quizHistory}
              initialTopic={targetedQuizTopic}
              onSaveQuizResult={handleSaveQuizResult}
            />
          )}
        </div>
      </main>

      <footer className="border-t border-white/10 bg-[#09090b]/80 py-4 text-center text-xs text-zinc-500">
        LearnPulse AI • Education & Skill Development Hackathon • Built with Next.js, Tailwind CSS & Google Gemini
      </footer>

      <ApiSetupModal
        isOpen={isApiModalOpen}
        onClose={() => setIsApiModalOpen(false)}
        apiHealth={apiHealth}
        isChecking={isCheckingHealth}
        onRecheck={checkApiHealth}
      />
    </div>
  );
}
