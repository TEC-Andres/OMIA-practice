# Exámenes OMIA (T3: Next.js + tRPC + Prisma + NextAuth + Tailwind)

Canvas-style multiple-choice exams. Sign-in is Google only; each Google account gets **3 attempts per exam**, and the best score counts.

## Setup

1. Create a Google OAuth client (Google Cloud Console → APIs & Services → Credentials → OAuth client ID, type "Web").
   Authorized redirect URI: `http://localhost:3000/api/auth/callback/google` (and your production URL).
2. Fill in `.env`: `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` (and `AUTH_SECRET` in production: `npx auth secret`).
3. Start Postgres (`docker compose up -d`, or put any Postgres URL such as Neon in `DATABASE_URL`), then create the tables and run the app:
   ```bash
   npm install
   npm run db:push
   npm run dev
   ```
4. Self-check (attempt limit, grading, no answer leak): `SKIP_ENV_VALIDATION=1 npm run check`

## Adding an exam

Copy `src/server/exams/omia.ts`, edit the questions (`answer` = index of the correct option), and add it to the `exams` list in `src/server/exams/index.ts`. Answer options are shuffled with a fixed seed per question.

## Rules enforced on the server

- Starting an attempt counts toward the 3. Reopening the exam resumes the open attempt.
- Answers autosave. When the time limit passes, the attempt is graded with the saved answers (60 s grace).
- The answer key never reaches the browser. Correct answers are shown only after the 3rd attempt.
