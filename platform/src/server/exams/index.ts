import "server-only";

import { omiaExam } from "./omia";

export const MAX_ATTEMPTS = 3;
/** Seconds after the time limit during which a submit is still accepted (network lag). */
export const GRACE_SECONDS = 60;

export type Question = {
  id: string;
  topic: string;
  prompt: string;
  code?: string;
  options: string[];
  /** Index into options. Never sent to the client. */
  answer: number;
  points?: number;
};

export type Exam = {
  id: string;
  title: string;
  description: string;
  instructions: string[];
  timeLimitMin: number;
  questions: Question[];
};

export type Answers = Record<string, number>;

// Shuffle options with a seed from the question id: the answer key isn't "always B",
// and the order stays the same across attempts and server restarts.
function shuffleOptions(q: Question): Question {
  let seed = [...q.id].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);
  const order = q.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return { ...q, options: order.map((i) => q.options[i]!), answer: order.indexOf(q.answer) };
}

// To add an exam: create a file like omia.ts and list it here.
export const exams: Exam[] = [omiaExam].map((e) => ({
  ...e,
  questions: e.questions.map(shuffleOptions),
}));

export const getExam = (id: string) => exams.find((e) => e.id === id);

export const totalPoints = (exam: Exam) =>
  exam.questions.reduce((s, q) => s + (q.points ?? 1), 0);

export const examMeta = (exam: Exam) => ({
  id: exam.id,
  title: exam.title,
  description: exam.description,
  instructions: exam.instructions,
  timeLimitMin: exam.timeLimitMin,
  questionCount: exam.questions.length,
  points: totalPoints(exam),
  maxAttempts: MAX_ATTEMPTS,
});

/** Questions as the student sees them: no answer key. */
export const publicQuestions = (exam: Exam) =>
  exam.questions.map(({ answer: _answer, ...q }) => q);

export const grade = (exam: Exam, answers: Answers) =>
  exam.questions.reduce(
    (s, q) => s + (answers[q.id] === q.answer ? (q.points ?? 1) : 0),
    0,
  );
