# SYNAPSE AI

**SYNAPSE AI** is an Obsidian-themed, AI-powered career diagnostics and learning sprint platform built for Education & Skill Development. It helps students sign in to their personal learning portal, diagnose skill gaps against their target career role, follow a personalized 30-day sprint roadmap, watch free video courses, and master weak concepts through Gemini-evaluated quizzes.

## Features

1. **Student Login & Portal Dashboard (`AuthPortal`)**:
   - Sign in, create a student account, or launch a 1-click **Demo Student Login** (`demo@synapse.ai` / `demo1234`).
   - Isolates each student's profile, Gemini diagnostics, sprint progress, and quiz history in `localStorage`.
2. **Student Profile & Real Gemini Skill Diagnostics (`/api/analyze-skills`)**:
   - Log your current skills, target career goal, experience level, and daily study hours.
   - Google Gemini benchmarks your profile and returns a readiness index, strengths, weaknesses, prioritized missing skills, and 6-axis competency radar data.
3. **Personalized 30-Day Learning Sprint (`/api/generate-roadmap`)**:
   - Generates a structured 4-week, 30-day study sprint sized to your daily study hours.
   - Track progress with interactive task checkboxes, day completion toggles, week/status filters, free video links, and 1-click topic quizzes.
4. **AI Quiz Lab & Mistake Mentor (`/api/quiz/generate`, `/api/quiz/evaluate`)**:
   - Generates fresh multiple-choice questions tailored to your gap skills or any custom topic.
   - Evaluates your answers with Gemini, explains misconceptions with study tips, and links free video courses for missed questions.
5. **Free Video Courses & Interactive Resources (`src/lib/freeCourses.js`)**:
   - Pairs missing skills, sprint days, quiz topics, and missed answers with verified free video courses and interactive tracks (Harvard CS50, freeCodeCamp, Next.js Learn, React Learn, Kaggle, SQLBolt).
6. **Bento Telemetry Dashboard**:
   - Displays role readiness index, competency radar chart, quiz accuracy trends, weekly sprint bars, next best actions, and recommended free video courses.

## Tech Stack

- **Framework**: Next.js (App Router, JavaScript) + React
- **Styling**: Tailwind CSS (Obsidian Carbon `#09090b`, Emerald `#10b981`, & Amber `#f59e0b` bento theme)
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

1. Repository URL: `https://github.com/DouWANG80/Synapsed-AI`
   ```bash
   git add .
   git commit -m "Update SYNAPSE AI"
   git push origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new) → import **`DouWANG80/Synapsed-AI`** (Vercel will assign `synapsed-ai.vercel.app`, or update an existing project's name/domain under **Settings → Domains**).
3. Under **Environment Variables**, add:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: your Gemini API key
4. Click **Deploy**. Vercel reads [vercel.json](./vercel.json) and deploys both the Next.js frontend and `/api/*` backend routes automatically.
