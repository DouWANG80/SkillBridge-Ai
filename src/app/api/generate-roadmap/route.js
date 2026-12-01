import {
  DEFAULT_GEMINI_MODEL,
  generateStructuredJson,
  handleApiError,
  Type,
} from "@/lib/gemini";

export const dynamic = "force-dynamic";

const ROADMAP_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "Motivating title for the 30-day personalized learning roadmap.",
    },
    days: {
      type: Type.ARRAY,
      description: "Exactly 30 daily learning plans numbered 1 through 30.",
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.INTEGER },
          week: {
            type: Type.INTEGER,
            description: "Week number 1, 2, 3, or 4",
          },
          title: { type: Type.STRING },
          focusSkill: { type: Type.STRING },
          estimatedMinutes: { type: Type.INTEGER },
          tasks: {
            type: Type.ARRAY,
            description: "2 to 3 concrete, actionable study/coding tasks for the day.",
            items: { type: Type.STRING },
          },
          resourceHint: {
            type: Type.STRING,
            description: "Specific documentation, project idea, or practice tip.",
          },
        },
        required: [
          "day",
          "week",
          "title",
          "focusSkill",
          "estimatedMinutes",
          "tasks",
          "resourceHint",
        ],
      },
    },
  },
  required: ["title", "days"],
};

export async function POST(request) {
  try {
    const body = await request.json();
    const profile = body?.profile || {};
    const analysis = body?.analysis || null;

    const careerGoal = String(profile.careerGoal || "").trim();
    if (!careerGoal) {
      return Response.json(
        { error: "Target career goal is required before generating a roadmap." },
        { status: 400 }
      );
    }

    const currentSkills = Array.isArray(profile.currentSkills)
      ? profile.currentSkills.join(", ")
      : "None listed";
    const dailyHours = Number(profile.dailyHours) || 2;
    const dailyMinutes = Math.round(dailyHours * 60);
    const experienceLevel = String(profile.experienceLevel || "Beginner");

    const missingSkillsText = analysis?.missingSkills?.length
      ? analysis.missingSkills
          .map((m) => `${m.skill} (${m.priority})`)
          .join(", ")
      : "Core role prerequisites";

    const weaknessesText = analysis?.weaknesses?.length
      ? analysis.weaknesses.map((w) => w.skill || w).join(", ")
      : "General foundational depth";

    const prompt = `You are a senior technical curriculum designer for SkillBridge AI.
Build a practical, day-by-day 30-day learning roadmap tailored to this student.

Target Career Goal: ${careerGoal}
Experience Level: ${experienceLevel}
Daily Time Budget: ${dailyHours} hours (${dailyMinutes} minutes/day)
Current Skills: ${currentSkills}
Priority Missing Skills: ${missingSkillsText}
Weaknesses to Strengthen: ${weaknessesText}

Structure requirements:
- Return EXACTLY 30 days (day 1 through day 30).
- Assign week = 1 for days 1-7, week = 2 for days 8-14, week = 3 for days 15-21, week = 4 for days 22-30.
- Week 1: Bridge core fundamentals & highest-priority missing skills.
- Week 2: Guided mini-builds & applied concepts.
- Week 3: Deeper architecture, testing, debugging, and integration.
- Week 4: Portfolio capstone project, deployment, and interview/assessment prep.
- Each day must have 2-3 specific, concise tasks fitting ~${dailyMinutes} minutes and a helpful resourceHint.`;

    const result = await generateStructuredJson({
      prompt,
      schema: ROADMAP_SCHEMA,
      temperature: 0.4,
    });

    // Normalize tasks to { id, text, done } objects for interactive checklist tracking
    const normalizedDays = (result.days || []).map((d, index) => {
      const dayNum = Number(d.day) || index + 1;
      const weekNum =
        dayNum <= 7 ? 1 : dayNum <= 14 ? 2 : dayNum <= 21 ? 3 : 4;
      return {
        ...d,
        day: dayNum,
        week: d.week >= 1 && d.week <= 4 ? d.week : weekNum,
        estimatedMinutes: Number(d.estimatedMinutes) || dailyMinutes,
        tasks: (d.tasks || []).map((taskText, tIdx) => ({
          id: `day-${dayNum}-task-${tIdx}`,
          text: String(taskText),
          done: false,
        })),
      };
    });

    return Response.json({
      title: result.title || `30-Day ${careerGoal} Roadmap`,
      totalDays: normalizedDays.length,
      days: normalizedDays,
      modelUsed: DEFAULT_GEMINI_MODEL,
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    return handleApiError(err);
  }
}
