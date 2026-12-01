# SkillBridge AI

**SkillBridge AI** is a modern, AI-powered career mentor built for Education & Skill Development. It helps students identify skill gaps against their target career role, follow a personalized 30-day learning roadmap, and master weak concepts through Gemini-evaluated quizzes.

## Features

1. **Student Profile & Real Gemini Skill-Gap Analysis (`/api/analyze-skills`)**:
   - Log your current skills, target career goal, experience level, and daily study hours.
   - Google Gemini benchmarks your profile and returns a readiness score, strengths, weaknesses, prioritized missing skills, and 6-axis competency radar data.
2. **Personalized 30-Day Learning Roadmap (`/api/generate-roadmap`)**:
   - Generates a structured 4-week, 30-day study plan sized to your daily study hours.
   - Track progress with interactive task checkboxes, day completion toggles, week/status filters, and 1-click topic quizzes.
3. **AI Quiz Lab & Mistake Mentor (`/api/quiz/generate`, `/api/quiz/evaluate`)**:
   - Generates fresh multiple-choice questions tailored to your gap skills or any custom topic.
   - Evaluates your answers with Gemini and explains *why* mistakes happened along with study tips.
4. **Progress Dashboard**:
   - Displays readiness gauge, competency radar chart, quiz score trends, weekly execution bars, and dynamic next-step recommendations.
   - Persists progress locally in `localStorage`.

## Tech Stack

- **Framework**: Next.js (App Router, JavaScript) + React
- **Styling**: Tailwind CSS (dark navy, purple, and cyan SaaS theme)
- **AI**: Google Gemini API via `@google/genai` (server-side API routes only)
- **Deployment**: GitHub + Vercel

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Add your Gemini API key to `.env.local`:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key
   ```
   *(You can get a key from [Google AI Studio](https://aistudio.google.com/apikey). `.env.local` is gitignored so your key is never committed to GitHub.)*

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploying to GitHub & Vercel

1. Create a new repository on GitHub (e.g., `skillbridge-ai`), then push:
   ```bash
   git remote add origin https://github.com/<your-username>/skillbridge-ai.git
   git branch -M main
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your `skillbridge-ai` GitHub repository.
3. Under **Environment Variables**, add:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: your Gemini API key
4. Click **Deploy**. Vercel builds and hosts both the Next.js frontend and `/api/*` backend routes automatically.
# SkillBridge-Ai
