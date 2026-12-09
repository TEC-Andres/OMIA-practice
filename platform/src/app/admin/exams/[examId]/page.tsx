import { notFound } from "next/navigation";

import { CanvasShell } from "~/app/_components/canvas-shell";
import { getExam, totalPoints } from "~/server/exams";
import { requireAdmin } from "~/server/viewer";
import { AnswerList } from "../../answer-list";

export default async function AdminExamKeyPage({ params }: { params: Promise<{ examId: string }> }) {
  await requireAdmin();
  const exam = getExam((await params).examId);
  if (!exam) notFound();
  return (
    <CanvasShell crumbs={[{ label: "OMIA 2027", href: "/" }, { label: "Progreso de estudiantes", href: "/admin" }, { label: `${exam.title}: respuestas` }]}>
      <h1 className="text-3xl font-light">{exam.title}: hoja de respuestas</h1>
      <p className="mt-1 text-muted">
        {exam.questions.length} preguntas · {totalPoints(exam)} pts · en el mismo orden que ve el alumno. La opción correcta está en verde.
      </p>
      <hr className="my-6 border-line" />
      <AnswerList questions={exam.questions} />
    </CanvasShell>
  );
}
