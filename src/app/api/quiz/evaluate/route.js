import {
  DEFAULT_GEMINI_MODEL,
  generateStructuredJson,
  handleApiError,
  Type,
} from "@/lib/gemini";

export const dynamic = "force-dynamic";

const EVALUATION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    summaryFeedback: {
      type: Type.STRING,
      description: "Encouraging 2-3 sentence overall diagnosis of the student's quiz performance and what to focus on next.",
    },
    results: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          questionId: { type: Type.STRING },
          question: { type: Type.STRING },
          userAnswer: { type: Type.STRING },
          correctAnswer: { type: Type.STRING },
          isCorrect: { type: Type.BOOLEAN },
          explanation: {
            type: Type.STRING,
            description: "Clear explanation of why the correct answer works and why any mistake happened.",
          },
          studyTip: {
            type: Type.STRING,
            description: "One actionable tip or mental model to remember this concept.",
          },
        },
        required: [
          "questionId",
          "question",
          "userAnswer",
          "correctAnswer",
          "isCorrect",
          "explanation",
          "studyTip",
        ],
      },
    },
  },
  required: ["summaryFeedback", "results"],
};

export async function POST(request) {
  try {
    const body = await request.json();
    const topic = String(body?.topic || "General").trim();
    const difficulty = String(body?.difficulty || "Beginner").trim();
    const careerGoal = String(body?.careerGoal || "Software Developer").trim();
    const submissions = Array.isArray(body?.submissions) ? body.submissions : [];

    if (submissions.length === 0) {
      return Response.json(
        { error: "No quiz answers were submitted for evaluation." },
        { status: 400 }
      );
    }

    const formattedQA = submissions
      .map(
        (s, idx) =>
          `Question ${idx + 1} (id: ${s.questionId}): ${s.question}
Options: ${(s.options || []).join(" | ")}
Student's Answer: ${s.userAnswer}`
      )
      .join("\n\n");

    const prompt = `You are a supportive AI tutor grading a student's quiz on "${topic}" (${difficulty} level, career goal: ${careerGoal}).

Evaluate each submitted answer carefully:
${formattedQA}

Instructions:
1. Determine the exact correctAnswer from the options (or best technical answer) and set isCorrect accurately.
2. Write a clear, beginner-friendly explanation for EVERY question. If the student made a mistake, gently explain the misconception and why the correct answer is right.
3. Provide a concise studyTip for each question.
4. Provide an overall summaryFeedback diagnosing patterns in their answers.`;

    const result = await generateStructuredJson({
      prompt,
      schema: EVALUATION_SCHEMA,
      temperature: 0.25,
    });

    const evaluatedResults = result.results || [];
    const totalQuestions = evaluatedResults.length || submissions.length;
    const correctCount = evaluatedResults.filter((r) => r.isCorrect).length;
    const percentage =
      totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

    return Response.json({
      topic,
      difficulty,
      correctCount,
      totalQuestions,
      percentage,
      summaryFeedback: result.summaryFeedback,
      results: evaluatedResults,
      modelUsed: DEFAULT_GEMINI_MODEL,
      evaluatedAt: new Date().toISOString(),
    });
  } catch (err) {
    return handleApiError(err);
  }
}
