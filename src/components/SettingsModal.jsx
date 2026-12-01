"use client";

import { useState } from "react";
import { X, Settings, Check, KeyRound, RotateCcw } from "lucide-react";

export default function SettingsModal({
  isOpen,
  onClose,
  session,
  profile,
  preferences,
  onSaveSettings,
  onOpenApiModal,
  onResetAll,
}) {
  const [name, setName] = useState(session?.name || profile?.name || "");
  const [role, setRole] = useState(
    session?.role || "Computer Science Student"
  );
  const [dailyHours, setDailyHours] = useState(profile?.dailyHours || 2);
  const [experienceLevel, setExperienceLevel] = useState(
    profile?.experienceLevel || "Beginner"
  );
  const [learningFormat, setLearningFormat] = useState(
    preferences?.learningFormat || "both"
  );
  const [savedToast, setSavedToast] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    onSaveSettings({
      name,
      role,
      dailyHours,
      experienceLevel,
      learningFormat,
    });
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div className="glass-card relative w-full max-w-lg rounded-3xl p-6 text-zinc-100 space-y-5">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close settings"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h2 id="settings-modal-title" className="text-lg font-bold text-white">
              Account & Learning Settings
            </h2>
            <p className="text-xs text-zinc-400">{session?.email}</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label htmlFor="set-name" className="text-xs font-medium text-zinc-300">
                Display Name
              </label>
              <input
                id="set-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#09090b]/90 px-3 py-2 text-sm text-white focus:border-emerald-400/60 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="set-role" className="text-xs font-medium text-zinc-300">
                Track / Role
              </label>
              <select
                id="set-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#09090b]/95 px-3 py-2 text-sm text-white focus:border-emerald-400/60 focus:outline-none"
              >
                <option value="Computer Science Student">
                  Computer Science Student
                </option>
                <option value="Self-Taught Developer">
                  Self-Taught Developer
                </option>
                <option value="Bootcamp Graduate">Bootcamp Graduate</option>
                <option value="Career Switcher">Career Switcher</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label htmlFor="set-exp" className="text-xs font-medium text-zinc-300">
                Experience Level
              </label>
              <select
                id="set-exp"
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#09090b]/95 px-3 py-2 text-sm text-white focus:border-emerald-400/60 focus:outline-none"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="set-hours" className="text-xs font-medium text-zinc-300">
                  Daily Study Goal
                </label>
                <span className="font-mono text-xs font-bold text-emerald-300">
                  {dailyHours} hrs
                </span>
              </div>
              <input
                id="set-hours"
                type="range"
                min="0.5"
                max="8"
                step="0.5"
                value={dailyHours}
                onChange={(e) => setDailyHours(parseFloat(e.target.value))}
                className="w-full accent-emerald-400 mt-2 cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="set-format" className="text-xs font-medium text-zinc-300">
              Preferred Resource Format
            </label>
            <select
              id="set-format"
              value={learningFormat}
              onChange={(e) => setLearningFormat(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#09090b]/95 px-3 py-2 text-sm text-white focus:border-emerald-400/60 focus:outline-none"
            >
              <option value="both">Video Courses + Study Notes (Balanced)</option>
              <option value="video">Video Courses First</option>
              <option value="notes">Study Notes & Cheat Sheets First</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenApiModal();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300 hover:text-white cursor-pointer"
              >
                <KeyRound className="h-3.5 w-3.5 text-emerald-400" />
                Gemini API
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onResetAll();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/25 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-200 hover:bg-rose-500/20 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Progress
              </button>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-5 py-2 text-xs font-bold text-zinc-950 hover:opacity-95 cursor-pointer"
            >
              {savedToast ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Saved!
                </>
              ) : (
                "Save Settings"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
