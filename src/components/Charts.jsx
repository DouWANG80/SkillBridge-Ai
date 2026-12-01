"use client";

/**
 * Pure SVG animated Obsidian Emerald & Amber charts for LearnPulse AI.
 */

export function ReadinessRing({ score = 0, size = 140, label = "Pulse" }) {
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="readinessGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#readinessGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 700ms cubic-bezier(0.16, 1, 0.3, 1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-2xl font-extrabold tracking-tight text-white">
          {Math.round(clamped)}%
        </span>
        <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-zinc-400">
          {label}
        </span>
      </div>
    </div>
  );
}

export function SkillRadarChart({ metrics = [] }) {
  if (!Array.isArray(metrics) || metrics.length < 3) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-white/10 text-center p-6">
        <p className="text-xs text-zinc-400">
          Run a Gemini Skill-Gap Audit to visualize your current vs. target competency radar.
        </p>
      </div>
    );
  }

  const count = metrics.length;
  const size = 270;
  const center = size / 2;
  const maxRadius = 86;
  const rings = [0.25, 0.5, 0.75, 1];

  const getPoint = (index, valueRatio) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const r = maxRadius * Math.max(0, Math.min(1, valueRatio));
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const buildPolygon = (key) =>
    metrics
      .map((m, i) => {
        const pt = getPoint(i, (Number(m[key]) || 0) / 100);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(" ");

  return (
    <div className="flex flex-col items-center">
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[290px] overflow-visible">
        {rings.map((ratio) => {
          const pts = metrics
            .map((_, i) => {
              const p = getPoint(i, ratio);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(" ");
          return (
            <polygon
              key={ratio}
              points={pts}
              fill="none"
              stroke="rgba(255, 255, 255, 0.09)"
              strokeWidth="1"
            />
          );
        })}

        {metrics.map((m, i) => {
          const outer = getPoint(i, 1);
          const labelPt = getPoint(i, 1.24);
          return (
            <g key={m.category || i}>
              <line
                x1={center}
                y1={center}
                x2={outer.x}
                y2={outer.y}
                stroke="rgba(255, 255, 255, 0.09)"
                strokeWidth="1"
              />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-zinc-300 text-[9px] font-medium"
              >
                {(m.category || "").slice(0, 16)}
              </text>
            </g>
          );
        })}

        {/* Target proficiency polygon (Amber) */}
        <polygon
          points={buildPolygon("targetLevel")}
          fill="rgba(245, 158, 11, 0.1)"
          stroke="#f59e0b"
          strokeWidth="1.75"
          strokeDasharray="4 3"
        />

        {/* Current proficiency polygon (Emerald) */}
        <polygon
          points={buildPolygon("currentLevel")}
          fill="rgba(16, 185, 129, 0.22)"
          stroke="#10b981"
          strokeWidth="2"
        />

        {metrics.map((m, i) => {
          const pt = getPoint(i, (Number(m.currentLevel) || 0) / 100);
          return (
            <circle
              key={`dot-${i}`}
              cx={pt.x}
              cy={pt.y}
              r="3.5"
              fill="#10b981"
              stroke="#09090b"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>

      <div className="mt-1 flex items-center gap-5 text-xs">
        <span className="flex items-center gap-1.5 text-emerald-300">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          Current Level
        </span>
        <span className="flex items-center gap-1.5 text-amber-300">
          <span className="h-2.5 w-2.5 rounded-full border border-amber-400 bg-amber-500/30" />
          Target Role
        </span>
      </div>
    </div>
  );
}

export function QuizTrendChart({ quizHistory = [] }) {
  if (!quizHistory.length) {
    return (
      <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-white/10 text-center p-6">
        <p className="text-xs text-zinc-400">
          Complete an AI Quiz to track your accuracy trend and topic mastery here.
        </p>
      </div>
    );
  }

  const recent = [...quizHistory].slice(0, 7).reverse();

  return (
    <div className="space-y-3">
      <div className="flex items-end gap-2.5 h-40 pt-4 px-2">
        {recent.map((q, idx) => {
          const pct = Math.max(8, Math.min(100, Number(q.percentage) || 0));
          return (
            <div key={q.id || idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
              <span className="font-mono text-[11px] font-semibold text-emerald-300 opacity-85 group-hover:opacity-100">
                {Math.round(q.percentage)}%
              </span>
              <div className="w-full max-w-[36px] rounded-t-lg bg-white/[0.04] h-28 flex items-end overflow-hidden border border-white/10">
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-emerald-600 via-emerald-400 to-amber-400 transition-all duration-500"
                  style={{ height: `${pct}%` }}
                />
              </div>
              <span
                className="text-[10px] text-zinc-400 truncate max-w-[64px]"
                title={q.topic}
              >
                {q.topic}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function WeeklyRoadmapBars({ roadmap }) {
  const days = roadmap?.days || [];
  const completedSet = new Set(roadmap?.completedDays || []);

  const weeks = [1, 2, 3, 4].map((wk) => {
    const weekDays = days.filter((d) => d.week === wk);
    const done = weekDays.filter((d) => completedSet.has(d.day)).length;
    const total = weekDays.length || 0;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { week: wk, done, total, pct };
  });

  if (!days.length) {
    return (
      <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-white/10 text-center p-6">
        <p className="text-xs text-zinc-400">
          Generate your 30-day roadmap to track weekly execution progress.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {weeks.map((w) => (
        <div key={w.week} className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-zinc-200">Week {w.week}</span>
            <span className="font-mono text-zinc-400">
              {w.done}/{w.total} days ({w.pct}%)
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-white/[0.05] overflow-hidden border border-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-500"
              style={{ width: `${w.pct}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
