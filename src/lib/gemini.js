import https from "node:https";
import { GoogleGenAI, Type } from "@google/genai";

export const DEFAULT_GEMINI_MODEL =
  process.env.GEMINI_MODEL?.trim() || "gemini-3.6-flash";

const FALLBACK_MODELS = [
  DEFAULT_GEMINI_MODEL,
  "gemini-3.6-flash",
  "gemini-3.5-flash",
  "gemini-3-flash-preview",
  "gemini-3.1-flash-lite",
].filter((model, index, arr) => Boolean(model) && arr.indexOf(model) === index);

let ipv4FetchPatched = false;

/**
 * Ensures @google/genai requests to generativelanguage.googleapis.com use IPv4
 * cleanly on networks where Node undici's IPv6 Happy Eyeballs times out.
 */
function ensureIpv4GeminiFetch() {
  if (ipv4FetchPatched || typeof globalThis.fetch !== "function") return;
  const originalFetch = globalThis.fetch.bind(globalThis);

  globalThis.fetch = async (input, init = {}) => {
    const rawUrl = typeof input === "string" ? input : input?.url;
    let parsed;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return originalFetch(input, init);
    }

    if (parsed.hostname !== "generativelanguage.googleapis.com") {
      return originalFetch(input, init);
    }

    const headersObj = {};
    if (input instanceof Request) {
      input.headers.forEach((value, key) => {
        headersObj[key] = value;
      });
    }
    if (init.headers) {
      new Headers(init.headers).forEach((value, key) => {
        headersObj[key] = value;
      });
    }

    const method = init.method || (input instanceof Request ? input.method : "GET");
    let bodyBuffer = null;
    if (init.body !== undefined && init.body !== null) {
      bodyBuffer =
        typeof init.body === "string" || Buffer.isBuffer(init.body)
          ? init.body
          : Buffer.from(await new Response(init.body).arrayBuffer());
    } else if (input instanceof Request && method !== "GET" && method !== "HEAD") {
      bodyBuffer = Buffer.from(await input.clone().arrayBuffer());
    }

    return new Promise((resolve, reject) => {
      const req = https.request(
        {
          hostname: parsed.hostname,
          port: parsed.port || 443,
          path: parsed.pathname + parsed.search,
          method,
          headers: headersObj,
          family: 4,
          timeout: 45000,
        },
        (res) => {
          const chunks = [];
          res.on("data", (chunk) => chunks.push(chunk));
          res.on("end", () => {
            const responseBuffer = Buffer.concat(chunks);
            const responseHeaders = new Headers();
            for (const [key, value] of Object.entries(res.headers)) {
              if (Array.isArray(value)) {
                value.forEach((v) => responseHeaders.append(key, v));
              } else if (value !== undefined) {
                responseHeaders.set(key, String(value));
              }
            }
            resolve(
              new Response(responseBuffer, {
                status: res.statusCode || 200,
                statusText: res.statusMessage || "",
                headers: responseHeaders,
              })
            );
          });
        }
      );

      req.on("timeout", () => {
        req.destroy(new Error("Gemini API request timed out"));
      });
      req.on("error", reject);

      if (init.signal) {
        if (init.signal.aborted) {
          req.destroy(new Error("Request aborted"));
          return;
        }
        init.signal.addEventListener(
          "abort",
          () => req.destroy(new Error("Request aborted")),
          { once: true }
        );
      }

      if (bodyBuffer) {
        req.write(bodyBuffer);
      }
      req.end();
    });
  };

  ipv4FetchPatched = true;
}

export class GeminiRouteError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.name = "GeminiRouteError";
    this.status = status;
  }
}

export function isGeminiConfigured() {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key !== "your_gemini_api_key_here");
}

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    throw new GeminiRouteError(
      "GEMINI_API_KEY is not configured. Add your real Google Gemini API key to .env.local (local) or Vercel Environment Variables, then restart the server.",
      503
    );
  }
  ensureIpv4GeminiFetch();
  return new GoogleGenAI({ apiKey });
}

/**
 * Calls Google Gemini with structured JSON schema enforcement and automatic model fallback.
 */
export async function generateStructuredJson({
  prompt,
  schema,
  temperature = 0.4,
}) {
  const ai = getGeminiClient();
  let lastError = null;

  for (const model of FALLBACK_MODELS) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          temperature,
          responseMimeType: "application/json",
          responseSchema: schema,
        },
      });

      const rawText = response?.text?.trim();
      if (!rawText) {
        throw new GeminiRouteError(
          "Gemini returned an empty response. Please try again.",
          502
        );
      }

      const cleaned = rawText
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/```$/i, "")
        .trim();

      return JSON.parse(cleaned);
    } catch (err) {
      lastError = err;
      const msg = err?.message || String(err);
      const status = err?.status || err?.code;

      if (status === 401 || status === 403 || /API_KEY|API key/i.test(msg)) {
        throw new GeminiRouteError(
          "The configured GEMINI_API_KEY was rejected by Google Gemini. Please double-check your key in .env.local.",
          401
        );
      }

      const isTransientModelIssue =
        status === 404 ||
        status === 503 ||
        status === 429 ||
        /NOT_FOUND|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand/i.test(msg);

      if (isTransientModelIssue) {
        continue;
      }

      throw new GeminiRouteError(
        `Gemini request failed: ${msg}`,
        typeof status === "number" && status >= 400 && status < 600 ? status : 500
      );
    }
  }

  const finalMsg = lastError?.message || String(lastError || "Unknown error");
  if (/quota|rate limit|RESOURCE_EXHAUSTED/i.test(finalMsg)) {
    throw new GeminiRouteError(
      "Gemini API rate limit or quota reached across available models. Please wait a moment and try again.",
      429
    );
  }
  throw new GeminiRouteError(`Gemini request failed: ${finalMsg}`, 502);
}

export function handleApiError(err) {
  if (err instanceof GeminiRouteError) {
    return Response.json({ error: err.message }, { status: err.status });
  }
  console.error("Unhandled API error:", err);
  return Response.json(
    { error: err?.message || "Internal server error" },
    { status: 500 }
  );
}

export { Type };
