# SkillBridge AI

**SkillBridge AI** is a modern, AI-powered career mentor built for Education & Skill Development. It helps students sign in to their personal learning portal, identify skill gaps against their target career role, follow a personalized 30-day learning roadmap, and master weak concepts through Gemini-evaluated quizzes.

## Features

1. **Student Login & Portal Dashboard (`AuthPortal`)**:
   - Sign in, create a student account, or launch a 1-click **Demo Student Login** (`demo@skillbridge.ai` / `demo1234`).
   - Isolates each student's profile, Gemini skill-gap analysis, roadmap progress, and quiz scores in `localStorage`.
2. **Student Profile & Real Gemini Skill-Gap Analysis (`/api/analyze-skills`)**:
   - Log your current skills, target career goal, experience level, and daily study hours.
   - Google Gemini benchmarks your profile and returns a readiness score, strengths, weaknesses, prioritized missing skills, and 6-axis competency radar data.
3. **Personalized 30-Day Learning Roadmap (`/api/generate-roadmap`)**:
   - Generates a structured 4-week, 30-day study plan sized to your daily study hours.
   - Track progress with interactive task checkboxes, day completion toggles, week/status filters, and 1-click topic quizzes.
4. **AI Quiz Lab & Mistake Mentor (`/api/quiz/generate`, `/api/quiz/evaluate`)**:
   - Generates fresh multiple-choice questions tailored to your gap skills or any custom topic.
   - Evaluates your answers with Gemini and explains *why* mistakes happened along with study tips.
5. **Free Video Courses & Interactive Resources (`src/lib/freeCourses.js`)**:
   - Pairs every missing skill, roadmap day, quiz topic, and incorrect quiz answer with verified free video courses and interactive tracks (Harvard CS50, freeCodeCamp, Next.js Learn, React Learn, Kaggle, SQLBolt).
6. **Progress Dashboard**:
   - Displays readiness gauge, competency radar chart, quiz score trends, weekly execution bars, and dynamic next-step recommendations.

## Tech Stack

- **Framework**: Next.js (App Router, JavaScript) + React
- **Styling**: Tailwind CSS (dark navy, purple, and cyan SaaS theme)
- **AI**: Google Gemini API via `@google/genai` (server-side API routes only)
- **Deployment**: GitHub + Vercel (`vercel.json` configured for Next.js)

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

1. Push to GitHub:
   ```bash
   git add .
   git commit -m "Update SkillBridge AI"
   git push origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new) → import your `SkillBridge-Ai` GitHub repository.
3. Under **Environment Variables**, add:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: your Gemini API key
4. Click **Deploy**. Vercel reads [vercel.json](./vercel.json) and deploys both the Next.js frontend and `/api/*` backend routes automatically (future pushes to `main` redeploy automatically).
