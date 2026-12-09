import { z } from "zod";

import { auth } from "~/server/auth";
import { db } from "~/server/db";

// Sent by the exam page with navigator.sendBeacon, which still delivers on tab close.
const EVENT_TYPES = [
  "open", "answer", "flag", "hidden", "visible", "blur", "focus",
  "copy", "paste", "cut", "contextmenu", "find", "leave", "offline", "online", "heartbeat",
] as const;

const bodySchema = z.object({
  attemptId: z.string(),
  type: z.enum(EVENT_TYPES),
  detail: z.string().max(300).optional(),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return new Response(null, { status: 401 });

  const body = bodySchema.safeParse(await req.json().catch(() => null));
  if (!body.success) return new Response(null, { status: 400 });
  const { attemptId, type, detail } = body.data;

  const attempt = await db.attempt.findUnique({ where: { id: attemptId } });
  if (!attempt || attempt.userId !== session.user.id) return new Response(null, { status: 404 });
  if (attempt.submittedAt) return new Response(null, { status: 409 });

  const now = new Date();
  await db.attempt.update({ where: { id: attemptId }, data: { lastSeenAt: now } });
  if (type !== "heartbeat") await db.attemptEvent.create({ data: { attemptId, type, detail, at: now } });
  return new Response(null, { status: 204 });
}
