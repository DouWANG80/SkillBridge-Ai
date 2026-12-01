"use client";

import { useState } from "react";
import {
  Sparkles,
  Loader2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  HelpCircle,
  Send,
  RotateCcw,
  History,
  Lightbulb,
  PlayCircle,
} from "lucide-react";
import { FreeCoursePills } from "./FreeCourseLinks";

export default function QuizView({
  profile,
  analysis,
  roadmap,
  quizHistory,
  initialTopic,
  onSaveQuizResult,
}) {
  const [topic, setTopic] = useState(initialTopic || "");
  const [difficulty, setDifficulty] = useState(
    profile.experienceLevel || "Beginner"
  );
  const [questionCount, setQuestionCount] = useState(5);

  const [isGenerating, setIsGenerating] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [error, setError] = useState("");

  // Active quiz session state
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [evaluation, setEvaluation] = useState(null);

  // Gather suggested topics from missing skills, weaknesses, or roadmap
  const suggestedTopics = Array.from(
    new Set([
      ...(analysis?.missingSkills?.map((m) => m.skill) || []),
      ...(analysis?.weaknesses?.map((w) => w.skill) || []),
      ...(roadmap?.days?.slice(0, 6).map((d) => d.focusSkill) || []),
      ...(profile.currentSkills?.slice(0, 4) || []),
      "JavaScript Async & Promises",
      "REST API Design",
      "SQL Joins & Indexing",
    ])
  )
    .filter(Boolean)
    .slice(0, 8);

  const handleGenerateQuiz = async (e) => {
    e?.preventDefault();
    const chosenTopic = topic.trim() || suggestedTopics[0] || "Web Development";
    setTopic(chosenTopic);
    setError("");
    setEvaluation(null);
    setAnswers({});
    setIsGenerating(true);

    try {
      const res = await fetch("/api/quiz/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: chosenTopic,
          difficulty,
          count: questionCount,
          careerGoal: profile.careerGoal,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate AI quiz.");
      }
      setActiveQuiz(data);
    } catch (err) {
      setError(err.message || "Unexpected error generating quiz.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmitAnswers = async () => {
    if (!activeQuiz?.questions?.length) return;
    setError("");
    setIsEvaluating(true);

    try {
      const submittedAnswers = activeQuiz.questions.map((q) => ({
        questionId: q.id,
        question: q.question,
        options: q.options || [],
        userAnswer: answers[q.id] || "",
      }));

      const res = await fetch("/api/quiz/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: activeQuiz.topic,
          difficulty: activeQuiz.difficulty,
          careerGoal: profile.careerGoal,
          submissions: submittedAnswers,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to evaluate quiz answers.");
      }

      setEvaluation(data);
      onSaveQuizResult({
        id: `quiz_${Date.now()}`,
        topic: activeQuiz.topic,
        difficulty: activeQuiz.difficulty,
        score: data.correctCount,
        total: data.totalQuestions,
        percentage: data.percentage,
        summaryFeedback: data.summaryFeedback,
        results: data.results,
        createdAt: new Date().toISOString(),
      });
    } catch (err) {
      setError(err.message || "Unexpected error evaluating quiz.");
    } finally {
      setIsEvaluating(false);
    }
  };

  const allAnswered =
    activeQuiz?.questions?.length > 0 &&
    activeQuiz.questions.every((q) => (answers[q.id] || "").trim().length > 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Quiz Setup Card */}
      <section className="glass-card rounded-3xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300 mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              Adaptive Gemini Quiz & Mistake Mentor
            </div>
            <h1 className="text-2xl font-bold text-white">AI Quiz Lab</h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              Generate fresh questions on any gap skill, submit your answers, and get Gemini explanations for every mistake.
            </p>
          </div>
        </div>

        <form onSubmit={handleGenerateQuiz} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5 space-y-1.5">
            <label htmlFor="quiz-topic" className="text-xs font-medium text-slate-300">
              Topic or Skill to Practice
            </label>
            <input
              id="quiz-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. TypeScript Generics, SQL Joins, REST APIs"
              className="w-full rounded-xl border border-white/10 bg-[#060918]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
            />
          </div>

          <div className="md:col-span-3 space-y-1.5">
            <label htmlFor="quiz-difficulty" className="text-xs font-medium text-slate-300">
              Difficulty
            </label>
            <select
              id="quiz-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#060918]/90 px-3 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label htmlFor="quiz-count" className="text-xs font-medium text-slate-300">
              Questions
            </label>
            <select
              id="quiz-count"
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full rounded-xl border border-white/10 bg-[#060918]/90 px-3 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            >
              <option value={3}>3 Questions</option>
              <option value={5}>5 Questions</option>
              <option value={8}>8 Questions</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={isGenerating || isEvaluating}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 hover:opacity-95 disabled:opacity-50 transition-all cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate
                </>
              )}
            </button>
          </div>
        </form>

        {/* Suggested topic chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-slate-400 mr-1">
            Recommended topics:
          </span>
          {suggestedTopics.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setTopic(st)}
              className={`rounded-full px-2.5 py-1 text-[11px] transition-colors cursor-pointer border ${
                topic === st
                  ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-200"
                  : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-purple-400/40 hover:text-white"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Free Video Prep for the active topic */}
        <div className="rounded-2xl border border-white/10 bg-[#060918]/65 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <PlayCircle className="h-4 w-4 shrink-0 text-cyan-400" />
            <span>
              Want a quick refresher on{" "}
              <span className="font-semibold text-white">
                {topic.trim() || suggestedTopics[0] || "this topic"}
              </span>
              ?
            </span>
          </div>
          <FreeCoursePills
            topic={topic.trim() || suggestedTopics[0] || "Web Development"}
            limit={2}
          />
        </div>
      </section>

      {error && (
        <div className="rounded-2xl border border-rose-400/40 bg-rose-500/10 p-5 text-sm text-rose-100 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 shrink-0 text-rose-400 mt-0.5" />
          <div>
            <p className="font-semibold">Quiz Error</p>
            <p className="mt-1 text-xs text-rose-200/90 leading-relaxed">{error}</p>
          </div>
        </div>
      )}

      {/* Loading skeleton */}
      {isGenerating && (
        <div className="glass-card rounded-3xl p-8 space-y-4">
          <p className="text-sm font-semibold text-cyan-200 flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Gemini is crafting {questionCount} tailored {difficulty} questions on{" "}
            {topic}...
          </p>
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-28 rounded-2xl animate-shimmer" />
            ))}
          </div>
        </div>
      )}

      {/* Active Quiz Questions (before evaluation) */}
      {!isGenerating && activeQuiz && !evaluation && (
        <section className="glass-card rounded-3xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-lg font-bold text-white">
                {activeQuiz.topic} Quiz
              </h2>
              <p className="text-xs text-slate-400">
                {activeQuiz.difficulty} • {activeQuiz.questions.length} questions • Select an answer for each question
              </p>
            </div>
            <span className="text-xs font-medium text-cyan-300">
              {Object.keys(answers).length} / {activeQuiz.questions.length} answered
            </span>
          </div>

          <div className="space-y-5">
            {activeQuiz.questions.map((q, index) => (
              <div
                key={q.id}
                className="rounded-2xl border border-white/10 bg-[#060918]/65 p-5 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-purple-500/20 border border-purple-400/30 text-xs font-bold text-purple-200">
                    {index + 1}
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-white leading-relaxed">
                      {q.question}
                    </p>
                    {q.conceptTag && (
                      <span className="inline-block text-[10px] font-medium uppercase tracking-wider text-cyan-300/80">
                        Concept: {q.conceptTag}
                      </span>
                    )}
                  </div>
                </div>

                {Array.isArray(q.options) && q.options.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-9">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = answers[q.id] === opt;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: opt }))
                          }
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all cursor-pointer ${
                            isSelected
                              ? "border-cyan-400 bg-cyan-500/20 text-white shadow-md shadow-cyan-500/10"
                              : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="pl-9">
                    <textarea
                      rows={2}
                      value={answers[q.id] || ""}
                      onChange={(e) =>
                        setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Write your concise explanation..."
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="text-xs text-slate-400">
              {allAnswered
                ? "All questions answered! Submit for real Gemini evaluation."
                : "Answer all questions to unlock submission."}
            </p>
            <button
              type="button"
              onClick={handleSubmitAnswers}
              disabled={!allAnswered || isEvaluating}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 hover:opacity-95 disabled:opacity-45 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              {isEvaluating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Evaluating with Gemini...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Submit & Explain Mistakes
                </>
              )}
            </button>
          </div>
        </section>
      )}

      {/* Evaluation Results */}
      {evaluation && (
        <section className="glass-card rounded-3xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Gemini Evaluation Complete
              </span>
              <h2 className="text-2xl font-extrabold text-white">
                Score: {evaluation.correctCount} / {evaluation.totalQuestions} (
                {Math.round(evaluation.percentage)}%)
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                {evaluation.summaryFeedback}
              </p>
            </div>
            <button
              type="button"
              onClick={handleGenerateQuiz}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              New Quiz on {activeQuiz?.topic}
            </button>
          </div>

          <div className="space-y-4">
            {(evaluation.results || []).map((item, idx) => (
              <div
                key={item.questionId || idx}
                className={`rounded-2xl border p-5 space-y-2.5 ${
                  item.isCorrect
                    ? "border-emerald-400/30 bg-emerald-500/[0.06]"
                    : "border-rose-400/30 bg-rose-500/[0.06]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    {item.isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 shrink-0 text-rose-400 mt-0.5" />
                    )}
                    <p className="text-sm font-semibold text-white">
                      Q{idx + 1}: {item.question}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      item.isCorrect
                        ? "bg-emerald-500/20 text-emerald-200"
                        : "bg-rose-500/20 text-rose-200"
                    }`}
                  >
                    {item.isCorrect ? "Correct" : "Needs Review"}
                  </span>
                </div>

                <div className="pl-7 space-y-1.5 text-xs">
                  <p className="text-slate-300">
                    <span className="font-semibold text-slate-200">Your Answer:</span>{" "}
                    {item.userAnswer}
                  </p>
                  {!item.isCorrect && (
                    <p className="text-emerald-300">
                      <span className="font-semibold">Correct Answer:</span>{" "}
                      {item.correctAnswer}
                    </p>
                  )}
                  <div className="rounded-xl border border-white/10 bg-[#060918]/70 p-3 mt-2 text-slate-200 leading-relaxed flex items-start gap-2">
                    <Lightbulb className="h-4 w-4 shrink-0 text-cyan-400 mt-0.5" />
                    <div>
                      <p>{item.explanation}</p>
                      {item.studyTip && (
                        <p className="mt-1.5 text-cyan-300 font-medium">
                          Tip: {item.studyTip}
                        </p>
                      )}
                      {!item.isCorrect && (
                        <div className="mt-2.5 pt-2 border-t border-white/10 space-y-1">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Watch Free Video to Fix This Gap
                          </p>
                          <FreeCoursePills
                            topic={`${activeQuiz?.topic || ""} ${item.question || ""}`}
                            limit={2}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Empty prompt if no quiz active */}
      {!isGenerating && !activeQuiz && !evaluation && (
        <div className="glass-card rounded-3xl p-10 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/15 border border-purple-400/30 text-purple-300">
            <HelpCircle className="h-6 w-6" />
          </div>
          <h2 className="text-base font-bold text-white">
            Pick a Skill & Test Your Understanding
          </h2>
          <p className="mx-auto max-w-md text-xs sm:text-sm text-slate-400 leading-relaxed">
            Choose one of your gap skills above or enter any programming/career topic, then click{" "}
            <span className="text-cyan-300 font-medium">Generate</span> to start a real Gemini quiz.
          </p>
        </div>
      )}

      {/* Past Quiz History */}
      {quizHistory.length > 0 && (
        <section className="glass-card rounded-3xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <History className="h-4 w-4 text-purple-400" />
            Recent Quiz History ({quizHistory.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {quizHistory.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-white truncate">
                    {item.topic}
                  </p>
                  <span className="rounded-full bg-cyan-500/15 border border-cyan-400/30 px-2 py-0.5 text-xs font-bold text-cyan-200">
                    {Math.round(item.percentage)}%
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {item.score}/{item.total} correct • {item.difficulty}
                </p>
                <button
                  type="button"
                  onClick={() => setTopic(item.topic)}
                  className="text-[11px] font-medium text-purple-300 hover:text-cyan-300 cursor-pointer"
                >
                  Retake Topic →
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
