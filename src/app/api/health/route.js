import { DEFAULT_GEMINI_MODEL, isGeminiConfigured } from "@/lib/gemini";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({
    configured: isGeminiConfigured(),
    model: DEFAULT_GEMINI_MODEL,
    timestamp: new Date().toISOString(),
  });
}
