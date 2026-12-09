import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { Prisma, type PrismaClient } from "../../../../generated/prisma";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "~/server/api/trpc";
import {
  type Answers,
  type Exam,
  examMeta,
  exams,
  getExam,
  grade,
  GRACE_SECONDS,
  MAX_ATTEMPTS,
  publicQuestions,
} from "~/server/exams";

const answersSchema = z.record(z.string(), z.number().int().min(0).max(20));

const deadlineOf = (exam: Exam, startedAt: Date) =>
  new Date(startedAt.getTime() + exam.timeLimitMin * 60_000);

const pastGrace = (exam: Exam, startedAt: Date) =>
  Date.now() > deadlineOf(exam, startedAt).getTime() + GRACE_SECONDS * 1000;

const parseAnswers = (json: string): Answers => {
  const r = answersSchema.safeParse(JSON.parse(json));
  return r.success ? r.data : {};
};

function requireExam(examId: string) {
  const exam = getExam(examId);
  if (!exam) throw new TRPCError({ code: "NOT_FOUND", message: "Examen no encontrado" });
  return exam;
}

/** Like Canvas: an attempt left open past its time limit is graded with what was saved. */
async function closeExpired(db: PrismaClient, userId: string, exam: Exam) {
  const open = await db.attempt.findMany({
    where: { userId, examId: exam.id, submittedAt: null },
  });
  for (const a of open.filter((a) => pastGrace(exam, a.startedAt))) {
    const { count } = await db.attempt.updateMany({
      where: { id: a.id, submittedAt: null },
      data: {
        submittedAt: deadlineOf(exam, a.startedAt),
        score: grade(exam, parseAnswers(a.answers)),
      },
    });
    if (count) await db.attemptEvent.create({ data: { attemptId: a.id, type: "expired", at: deadlineOf(exam, a.startedAt) } });
  }
}

async function ownAttempt(db: PrismaClient, userId: string, attemptId: string) {
  const attempt = await db.attempt.findUnique({ where: { id: attemptId } });
  if (!attempt || attempt.userId !== userId) throw new TRPCError({ code: "NOT_FOUND" });
  return { attempt, exam: requireExam(attempt.examId) };
}

export const examRouter = createTRPCRouter({
  list: publicProcedure.query(() => exams.map(examMeta)),

  get: protectedProcedure.input(z.object({ examId: z.string() })).query(async ({ ctx, input }) => {
    const exam = requireExam(input.examId);
    const userId = ctx.session.user.id;
    await closeExpired(ctx.db, userId, exam);
    const attempts = await ctx.db.attempt.findMany({
      where: { userId, examId: exam.id },
      orderBy: { number: "asc" },
      select: { id: true, number: true, score: true, startedAt: true, submittedAt: true },
    });
    return { ...examMeta(exam), attempts };
  }),

  start: protectedProcedure.input(z.object({ examId: z.string() })).mutation(async ({ ctx, input }) => {
    const exam = requireExam(input.examId);
    const userId = ctx.session.user.id;
    await closeExpired(ctx.db, userId, exam);

    const attempts = await ctx.db.attempt.findMany({ where: { userId, examId: exam.id } });
    const open = attempts.find((a) => !a.submittedAt);
    if (open) return { attemptId: open.id };
    if (attempts.length >= MAX_ATTEMPTS) {
      throw new TRPCError({ code: "FORBIDDEN", message: "Ya usaste tus 3 intentos." });
    }
    try {
      const a = await ctx.db.attempt.create({
        data: { userId, examId: exam.id, number: attempts.length + 1, events: { create: { type: "start" } } },
      });
      return { attemptId: a.id };
    } catch (e) {
      // Two tabs clicked "Take the quiz" at once: the unique (userId, examId, number) blocked the second.
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
        throw new TRPCError({ code: "CONFLICT", message: "Intento ya iniciado; recarga la página." });
      }
      throw e;
    }
  }),

  take: protectedProcedure.input(z.object({ attemptId: z.string() })).query(async ({ ctx, input }) => {
    const { attempt, exam } = await ownAttempt(ctx.db, ctx.session.user.id, input.attemptId);
    return {
      exam: examMeta(exam),
      number: attempt.number,
      submitted: !!attempt.submittedAt || pastGrace(exam, attempt.startedAt),
      deadline: deadlineOf(exam, attempt.startedAt),
      questions: publicQuestions(exam),
      answers: parseAnswers(attempt.answers),
    };
  }),

  save: protectedProcedure
    .input(z.object({ attemptId: z.string(), answers: answersSchema }))
    .mutation(async ({ ctx, input }) => {
      const { attempt, exam } = await ownAttempt(ctx.db, ctx.session.user.id, input.attemptId);
      if (attempt.submittedAt || pastGrace(exam, attempt.startedAt)) {
        throw new TRPCError({ code: "FORBIDDEN", message: "El intento ya terminó." });
      }
      await ctx.db.attempt.updateMany({
        where: { id: attempt.id, submittedAt: null },
        data: { answers: JSON.stringify(input.answers) },
      });
      return { savedAt: new Date() };
    }),

  submit: protectedProcedure
    .input(z.object({ attemptId: z.string(), answers: answersSchema }))
    .mutation(async ({ ctx, input }) => {
      const { attempt, exam } = await ownAttempt(ctx.db, ctx.session.user.id, input.attemptId);
      if (attempt.submittedAt) return { attemptId: attempt.id };
      // Late submit: grade only what was saved before the deadline.
      const late = pastGrace(exam, attempt.startedAt);
      const answers = late ? parseAnswers(attempt.answers) : input.answers;
      const { count } = await ctx.db.attempt.updateMany({
        where: { id: attempt.id, submittedAt: null },
        data: {
          answers: JSON.stringify(answers),
          score: grade(exam, answers),
          submittedAt: late ? deadlineOf(exam, attempt.startedAt) : new Date(),
        },
      });
      if (count) await ctx.db.attemptEvent.create({ data: { attemptId: attempt.id, type: late ? "late-submit" : "submit" } });
      return { attemptId: attempt.id };
    }),

  result: protectedProcedure.input(z.object({ attemptId: z.string() })).query(async ({ ctx, input }) => {
    const userId = ctx.session.user.id;
    const { attempt: first, exam } = await ownAttempt(ctx.db, userId, input.attemptId);
    await closeExpired(ctx.db, userId, exam);
    const attempt = await ctx.db.attempt.findUniqueOrThrow({ where: { id: first.id } });
    if (!attempt.submittedAt) throw new TRPCError({ code: "BAD_REQUEST", message: "Intento sin enviar." });

    const used = await ctx.db.attempt.count({ where: { userId, examId: exam.id } });
    // Canvas-style "show correct answers after last attempt".
    const reveal = used >= MAX_ATTEMPTS;
    const answers = parseAnswers(attempt.answers);
    return {
      exam: examMeta(exam),
      number: attempt.number,
      score: attempt.score ?? 0,
      startedAt: attempt.startedAt,
      submittedAt: attempt.submittedAt,
      reveal,
      questions: exam.questions.map((q) => ({
        id: q.id,
        topic: q.topic,
        prompt: q.prompt,
        code: q.code,
        options: q.options,
        points: q.points ?? 1,
        chosen: answers[q.id] ?? null,
        correct: answers[q.id] === q.answer,
        answer: reveal ? q.answer : null,
      })),
    };
  }),
});
