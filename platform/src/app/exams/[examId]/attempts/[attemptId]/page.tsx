import Link from "next/link";
import { redirect } from "next/navigation";

import { CanvasShell } from "~/app/_components/canvas-shell";
import { auth } from "~/server/auth";
import { api } from "~/trpc/server";

export default async function ResultPage({ params }: { params: Promise<{ examId: string; attemptId: string }> }) {
  const { examId, attemptId } = await params;
  if (!(await auth())?.user) redirect(`/exams/${examId}`);

  const r = await api.exam.result({ attemptId });
  const mins = Math.max(1, Math.round((r.submittedAt!.getTime() - r.startedAt.getTime()) / 60_000));

  return (
    <CanvasShell
      crumbs={[{ label: "OMIA 2027", href: "/" }, { label: "Exámenes", href: "/" }, { label: r.exam.title, href: `/exams/${examId}` }, { label: `Intento ${r.number}` }]}
    >
      <h1 className="text-3xl font-light">{r.exam.title}: Intento {r.number}</h1>
      <hr className="my-4 border-line" />
      <p className="text-[15px]">
        <b>Calificación de este intento: {r.score} de {r.exam.points}</b>
        <br />
        Enviado el {r.submittedAt!.toLocaleString("es-MX", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "America/Mexico_City" })}
        <br />
        Este intento tomó {mins} minutos.
      </p>
      {!r.reveal && (
        <p className="mt-3 rounded border border-line bg-soft px-4 py-2 text-[15px]">
          Las respuestas correctas se mostrarán cuando hayas usado tus {r.exam.maxAttempts} intentos.
        </p>
      )}
      <Link href={`/exams/${examId}`} className="mt-4 inline-block text-brand hover:underline">
        ← Volver al examen
      </Link>
      <hr className="my-6 border-line" />

      <ol className="flex flex-col gap-8">
        {r.questions.map((q, n) => (
          <li key={q.id} className="relative">
            <span
              className={`absolute top-2 -left-24 hidden w-20 rounded-l px-2 py-1 text-right text-xs font-bold text-white md:block ${q.correct ? "bg-good" : "bg-bad"}`}
            >
              {q.correct ? "¡Correcto!" : q.chosen === null ? "Sin respuesta" : "Incorrecto"}
            </span>
            <section
              aria-label={`Pregunta ${n + 1}: ${q.correct ? "correcta" : "incorrecta"}`}
              className={`rounded border ${q.correct ? "border-good" : "border-bad"}`}
            >
              <div className="flex items-center justify-between border-b border-line bg-soft px-4 py-2">
                <span className="font-bold">Pregunta {n + 1}</span>
                <span className="text-muted">{q.correct ? q.points : 0} / {q.points} pts</span>
              </div>
              <div className="px-4 py-4">
                <p>{q.prompt}</p>
                {q.code && <pre className="mt-3 overflow-x-auto rounded border border-line bg-soft p-3 font-mono text-sm">{q.code}</pre>}
              </div>
              <ul className="px-4 pb-4">
                {q.options.map((opt, i) => {
                  const mine = q.chosen === i;
                  const key = q.answer === i;
                  return (
                    <li key={i} className={`flex items-start gap-3 border-t border-[#e7e9eb] px-2 py-3 ${mine ? "bg-[#e6f1f8]" : ""}`}>
                      <span aria-hidden="true" className="mt-0.5 w-4">{mine ? "◉" : "○"}</span>
                      <span className="flex-1">{opt}</span>
                      {mine && <span className="text-xs font-bold text-muted">Tu respuesta</span>}
                      {key && <span className="text-xs font-bold text-good">Respuesta correcta</span>}
                    </li>
                  );
                })}
              </ul>
            </section>
          </li>
        ))}
      </ol>
    </CanvasShell>
  );
}
