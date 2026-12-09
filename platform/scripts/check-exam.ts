// Self-check: 3-attempt limit, server grading, no answer key leak.
// Run: npm run check
import assert from "node:assert/strict";

import { createCaller } from "~/server/api/root";
import { db } from "~/server/db";
import { exams } from "~/server/exams";

const exam = exams[0]!;
const user = await db.user.create({ data: { email: `check-${Date.now()}@test.local` } });
const caller = createCaller({
  db,
  headers: new Headers(),
  session: { user: { id: user.id }, expires: new Date(Date.now() + 3600e3).toISOString() },
});

try {
  const key = Object.fromEntries(exam.questions.map((q) => [q.id, q.answer]));
  for (let n = 1; n <= 3; n++) {
    const { attemptId } = await caller.exam.start({ examId: exam.id });
    // Starting again while open resumes the same attempt instead of burning one.
    assert.equal((await caller.exam.start({ examId: exam.id })).attemptId, attemptId);
    const take = await caller.exam.take({ attemptId });
    assert.ok(take.questions.every((q) => !("answer" in q)), "answer key leaked to client");
    await caller.exam.submit({ attemptId, answers: n === 2 ? key : {} });
    const r = await caller.exam.result({ attemptId });
    assert.equal(r.score, n === 2 ? exam.questions.length : 0);
    assert.equal(r.reveal, n === 3);
  }
  await assert.rejects(caller.exam.start({ examId: exam.id }), /3 intentos/);
  const got = await caller.exam.get({ examId: exam.id });
  assert.equal(got.attempts.length, 3);
  // Each question's key points at a real option after the shuffle.
  assert.ok(exam.questions.every((q) => q.answer >= 0 && q.answer < q.options.length));
  console.log("ok: 3-attempt limit, grading, resume, answer reveal, no key leak");
} finally {
  await db.user.delete({ where: { id: user.id } });
}
