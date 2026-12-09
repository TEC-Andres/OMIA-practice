# Exámenes OMIA (T3: Next.js + tRPC + Prisma + NextAuth + Tailwind)

Canvas-style multiple-choice exams. Sign-in is Google only; each Google account gets **3 attempts per exam**, and the best score counts.

## Setup

1. Create a Google OAuth client (Google Cloud Console → APIs & Services → Credentials → OAuth client ID, type "Web").
   Authorized redirect URI: `http://localhost:3000/api/auth/callback/google` (and your production URL).
2. Fill in `.env`: `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` (and `AUTH_SECRET` in production: `npx auth secret`).
3. Database: Prisma Postgres on Vercel, connected with the env prefix `OMIA_EXAMS_VERCEL`. `vercel env pull .env` gives you `OMIA_EXAMS_VERCEL_DATABASE_URL` (direct) and `OMIA_EXAMS_VERCEL_DATABASE_URL_POOLED` (app). For local Docker (`docker compose up -d`) set both to the same URL. Then:
   ```bash
   npm install
   npm run db:migrate   # applies prisma/migrations
   npm run dev
   ```
4. Self-check (attempt limit, grading, no answer leak): `SKIP_ENV_VALIDATION=1 npm run check`

## Adding an exam

Copy `src/server/exams/omia.ts`, edit the questions (`answer` = index of the correct option), and add it to the `exams` list in `src/server/exams/index.ts`. Answer options are shuffled with a fixed seed per question.

## Rules enforced on the server

- Starting an attempt counts toward the 3. Reopening the exam resumes the open attempt.
- Answers autosave. When the time limit passes, the attempt is graded with the saved answers (60 s grace).
- The answer key never reaches the browser. Correct answers are shown only after the 3rd attempt.

## Deploying on Vercel

The `vercel-build` script runs `prisma migrate deploy` before `next build`, so schema changes ship with each deploy. After changing `schema.prisma`, create a migration with `npm run db:generate` and commit it.

## Admin view

Accounts listed in `ADMIN_EMAILS` (comma-separated) get **/admin**: every attempt with live progress (answered count, score, online status) and a per-attempt activity log. Use the switch at the bottom of the left menu to browse the site as a student.

The exam page records only what happens in that page: leaving the window or tab, copy/cut/paste (with the text), right-click, Ctrl/Cmd+F, closing the page, going offline, and each answer. Browsers don't let a page see searches in other tabs or apps. Students are told about the logging in the exam instructions.
