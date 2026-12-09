import { redirect } from "next/navigation";

import { CanvasShell } from "~/app/_components/canvas-shell";
import { auth } from "~/server/auth";
import { api } from "~/trpc/server";
import { QuizTaker } from "./quiz-taker";

export default async function TakePage({ params }: { params: Promise<{ examId: string; attemptId: string }> }) {
  const { examId, attemptId } = await params;
  if (!(await auth())?.user) redirect(`/exams/${examId}`);

  const data = await api.exam.take({ attemptId });
  if (data.submitted) redirect(`/exams/${examId}`);

  const startedAt = new Date(data.deadline.getTime() - data.exam.timeLimitMin * 60_000);
  return (
    <CanvasShell
      wide
      crumbs={[{ label: "OMIA 2027", href: "/" }, { label: "Exámenes", href: "/" }, { label: data.exam.title, href: `/exams/${examId}` }]}
    >
      <QuizTaker
        examId={examId}
        attemptId={attemptId}
        title={data.exam.title}
        number={data.number}
        startedLabel={startedAt.toLocaleString("es-MX", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "America/Mexico_City" })}
        instructions={data.exam.instructions}
        questions={data.questions}
        initialAnswers={data.answers}
        deadline={data.deadline.getTime()}
      />
    </CanvasShell>
  );
}
