"use client";

import { X, KeyRound, CheckCircle2, AlertTriangle, RefreshCw, Terminal } from "lucide-react";

export default function ApiSetupModal({
  isOpen,
  onClose,
  apiHealth,
  isChecking,
  onRecheck,
}) {
  if (!isOpen) return null;

  const isConnected = apiHealth?.configured === true;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="api-modal-title"
    >
      <div className="glass-card relative w-full max-w-lg rounded-2xl p-6 text-zinc-100">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
              isConnected
                ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
                : "border-amber-400/30 bg-amber-500/15 text-amber-300"
            }`}
          >
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <h2 id="api-modal-title" className="text-lg font-bold text-white">
              Google Gemini API Status
            </h2>
            <p className="text-xs text-zinc-400">
              Server-side integration via Next.js API routes
            </p>
          </div>
        </div>

        <div
          className={`mb-5 flex items-start gap-3 rounded-xl border p-4 ${
            isConnected
              ? "border-emerald-400/30 bg-emerald-500/10"
              : "border-amber-400/30 bg-amber-500/10"
          }`}
        >
          {isConnected ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
          ) : (
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
          )}
          <div className="text-sm">
            <p className="font-semibold text-white">
              {isConnected
                ? "GEMINI_API_KEY is configured on the server"
                : "GEMINI_API_KEY is not set yet"}
            </p>
            <p className="mt-1 text-xs text-zinc-300 leading-relaxed">
              {isConnected
                ? `Active model: ${apiHealth?.model || "gemini-3.6-flash"}. Your key stays strictly in .env.local / server environment variables and is never sent to the browser.`
                : "LearnPulse AI never uses fake AI responses. Add your Gemini API key below so real diagnostics, roadmaps, and quizzes run."}
            </p>
          </div>
        </div>

        <div className="space-y-3 text-xs text-zinc-300">
          <div className="rounded-xl border border-white/10 bg-[#09090b]/90 p-3.5">
            <p className="font-semibold text-emerald-300 flex items-center gap-1.5 mb-2">
              <Terminal className="h-3.5 w-3.5" />
              Local Setup (.env.local)
            </p>
            <ol className="list-decimal list-inside space-y-1.5 text-zinc-300">
              <li>
                Open{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-emerald-200">
                  .env.local
                </code>
              </li>
              <li>
                Set{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-emerald-200">
                  GEMINI_API_KEY=your_key
                </code>
              </li>
              <li>
                Restart <code className="rounded bg-white/10 px-1.5 py-0.5">npm run dev</code> so Next.js reloads the key.
              </li>
            </ol>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#09090b]/90 p-3.5">
            <p className="font-semibold text-amber-300 mb-1.5">
              Vercel Deployment Setup
            </p>
            <p className="text-zinc-300 leading-relaxed">
              In your Vercel project dashboard, go to{" "}
              <span className="text-white font-medium">
                Settings → Environment Variables
              </span>{" "}
              and add <code className="rounded bg-white/10 px-1.5 py-0.5 text-emerald-200">GEMINI_API_KEY</code> before deploying.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onRecheck}
            disabled={isChecking}
            className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 disabled:opacity-50 transition-colors cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isChecking ? "animate-spin" : ""}`} />
            {isChecking ? "Checking..." : "Re-check Connection"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
