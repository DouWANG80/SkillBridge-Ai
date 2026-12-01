import {
  DEFAULT_GEMINI_MODEL,
  generateStructuredJson,
  handleApiError,
  Type,
} from "@/lib/gemini";

export const dynamic = "force-dynamic";

const QUIZ_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    topic: { type: Type.STRING },
    difficulty: { type: Type.STRING },
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          question: { type: Type.STRING },
          conceptTag: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            description: "Exactly 4 distinct multiple-choice answer options.",
            items: { type: Type.STRING },
          },
        },
        required: ["id", "question", "conceptTag", "options"],
      },
    },
  },
  required: ["topic", "difficulty", "questions"],
};

export async function POST(request) {
  try {
    const body = await request.json();
    const topic = String(body?.topic || "").trim();
    const difficulty = String(body?.difficulty || "Beginner").trim();
    const careerGoal = String(body?.careerGoal || "Software Developer").trim();
    const count = Math.max(3, Math.min(8, Number(body?.count) || 5));

    if (!topic) {
      return Response.json(
        { error: "Please specify a quiz topic." },
        { status: 400 }
      );
    }

    const prompt = `You are a technical educator creating a diagnostic assessment for SkillBridge AI.
Generate ${count} high-quality, practical multiple-choice questions on the topic: "${topic}".

Difficulty: ${difficulty}
Student Career Context: ${careerGoal}

Requirements:
- Each question must test real conceptual understanding or practical problem-solving (not trivial trivia).
- Provide exactly 4 clear, plausible options per question (no "A)", "B)" prefixes needed, just clean option text).
- Include a short conceptTag (e.g., "Error Handling", "Time Complexity") for each question.
- Give each question a unique id like "q1", "q2", etc.`;

    const result = await generateStructuredJson({
      prompt,
      schema: QUIZ_SCHEMA,
      temperature: 0.55,
    });

    return Response.json({
      topic: result.topic || topic,
      difficulty: result.difficulty || difficulty,
      questions: result.questions || [],
      modelUsed: DEFAULT_GEMINI_MODEL,
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    return handleApiError(err);
  }
}
