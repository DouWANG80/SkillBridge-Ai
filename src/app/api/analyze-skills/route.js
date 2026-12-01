import {
  DEFAULT_GEMINI_MODEL,
  generateStructuredJson,
  handleApiError,
  Type,
} from "@/lib/gemini";

export const dynamic = "force-dynamic";

const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    readinessScore: {
      type: Type.INTEGER,
      description: "Overall readiness percentage from 0 to 100 for the career goal.",
    },
    summary: {
      type: Type.STRING,
      description: "2-3 sentence personalized executive assessment of the student's profile.",
    },
    strengths: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          skill: { type: Type.STRING },
          detail: { type: Type.STRING },
        },
        required: ["skill", "detail"],
      },
    },
    weaknesses: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          skill: { type: Type.STRING },
          detail: { type: Type.STRING },
        },
        required: ["skill", "detail"],
      },
    },
    missingSkills: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          skill: { type: Type.STRING },
          priority: {
            type: Type.STRING,
            description: "High, Medium, or Nice-to-have",
          },
          reason: { type: Type.STRING },
        },
        required: ["skill", "priority", "reason"],
      },
    },
    radarMetrics: {
      type: Type.ARRAY,
      description: "Exactly 6 core competency dimensions for the target career role.",
      items: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING },
          currentLevel: {
            type: Type.INTEGER,
            description: "Estimated current proficiency 0-100",
          },
          targetLevel: {
            type: Type.INTEGER,
            description: "Required job-ready proficiency 0-100",
          },
        },
        required: ["category", "currentLevel", "targetLevel"],
      },
    },
  },
  required: [
    "readinessScore",
    "summary",
    "strengths",
    "weaknesses",
    "missingSkills",
    "radarMetrics",
  ],
};

export async function POST(request) {
  try {
    const body = await request.json();
    const profile = body?.profile || {};

    const careerGoal = String(profile.careerGoal || "").trim();
    const currentSkills = Array.isArray(profile.currentSkills)
      ? profile.currentSkills.map((s) => String(s).trim()).filter(Boolean)
      : [];
    const experienceLevel = String(profile.experienceLevel || "Beginner");
    const dailyHours = Number(profile.dailyHours) || 2;
    const notes = String(profile.notes || "").trim();

    if (!careerGoal) {
      return Response.json(
        { error: "Target career goal is required." },
        { status: 400 }
      );
    }
    if (currentSkills.length === 0) {
      return Response.json(
        { error: "Please provide at least one current skill." },
        { status: 400 }
      );
    }

    const prompt = `You are an expert technical career mentor and curriculum architect for SkillBridge AI.
Analyze this student's profile honestly and constructively against real-world industry expectations for their target role.

Student Name: ${profile.name || "Student"}
Target Career Goal: ${careerGoal}
Experience Level: ${experienceLevel}
Daily Study Commitment: ${dailyHours} hours/day
Current Skills: ${currentSkills.join(", ")}
Additional Context: ${notes || "None provided"}

Instructions:
1. Estimate a realistic readinessScore (0-100).
2. Identify 3-4 concrete strengths based on their current skills.
3. Identify 3-4 realistic weaknesses or depth gaps (things they partially know or need to level up).
4. Identify 4-6 missing skills prioritized as "High", "Medium", or "Nice-to-have" with clear reasons why employers require them for ${careerGoal}.
5. Provide exactly 6 concise competency categories in radarMetrics (each <= 16 characters so chart labels fit cleanly) with currentLevel (0-100) and targetLevel (0-100).`;

    const result = await generateStructuredJson({
      prompt,
      schema: ANALYSIS_SCHEMA,
      temperature: 0.35,
    });

    return Response.json({
      ...result,
      modelUsed: DEFAULT_GEMINI_MODEL,
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    return handleApiError(err);
  }
}
