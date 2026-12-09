import Link from "next/link";

import { CanvasShell, SignInPrompt } from "~/app/_components/canvas-shell";
import { auth } from "~/server/auth";
import { api } from "~/trpc/server";
import { StartButton } from "./start-button";

const fmt = (d: Date) =>
  d.toLocaleString("es-MX", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
const minutes = (a: Date, b: Date) => Math.max(1, Math.round((b.getTime() - a.getTime()) / 60_000));

export default async function ExamPage({ params }: { params: Promise<{ examId: string }> }) {
  const { examId } = await params;
  const session = await auth();
  const meta = (await api.exam.list()).find((e) => e.id === examId);
  if (!meta) return <CanvasShell crumbs={[{ label: "Exámenes", href: "/" }]}>Examen no encontrado.</CanvasShell>;

  const crumbs = [{ label: "OMIA 2027", href: "/" }, { label: "Exámenes", href: "/" }, { label: meta.title }];
  if (!session?.user) {
    return (
      <CanvasShell crumbs={crumbs}>
        <h1 className="mb-4 text-3xl font-light">{meta.title}</h1>
        <SignInPrompt redirectTo={`/exams/${examId}`} />
      </CanvasShell>
    );
  }

  const exam = await api.exam.get({ examId });
  const done = exam.attempts.filter((a) => a.submittedAt);
  const open = exam.attempts.find((a) => !a.submittedAt);
  const kept = done.reduce<(typeof done)[number] | null>((best, a) => (!best || (a.score ?? 0) > (best.score ?? 0) ? a : best), null);
  const latest = done.at(-1);
  const left = exam.maxAttempts - exam.attempts.length;

  return (
    <CanvasShell crumbs={crumbs}>
      <h1 className="text-3xl font-light">{exam.title}</h1>
      <hr className="my-4 border-line" />
      <dl className="flex flex-wrap gap-x-8 gap-y-1 text-[15px]">
        {[
          ["Fecha de entrega", "Sin fecha"],
          ["Puntos", exam.points],
          ["Preguntas", exam.questionCount],
          ["Límite de tiempo", `${exam.timeLimitMin} minutos`],
          ["Intentos permitidos", exam.maxAttempts],
        ].map(([k, v]) => (
          <div key={k} className="flex gap-2">
            <dt className="font-bold">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <hr className="my-4 border-line" />

      <h2 className="mb-2 text-xl">Instrucciones</h2>
      <p className="mb-2">{exam.description}</p>
      <ul className="mb-6 list-disc pl-6">
        {exam.instructions.map((t) => <li key={t}>{t}</li>)}
      </ul>

      <div className="mb-8 flex justify-center">
        {open ? (
          <StartButton examId={exam.id} label="Reanudar examen" />
        ) : left > 0 ? (
          <StartButton examId={exam.id} label={done.length ? "Volver a presentar" : "Presentar el examen"} />
        ) : (
          <p className="rounded border border-line bg-soft px-4 py-2">Ya no tienes intentos disponibles.</p>
        )}
      </div>

      {done.length > 0 && kept && latest && (
        <>
          <h2 className="mb-2 text-xl">Historial de intentos</h2>
          <table className="mb-4 w-full text-left text-[15px]">
            <thead className="border-b-2 border-line">
              <tr>
                <th className="w-32 py-2" />
                <th className="py-2">Intento</th>
                <th className="py-2">Tiempo</th>
                <th className="py-2">Calificación</th>
              </tr>
            </thead>
            <tbody>
              {[...done].reverse().map((a) => (
                <tr key={a.id} className="border-b border-line">
                  <td className="py-2 pr-3 text-xs font-bold">
                    {a.id === kept.id ? "CONSERVADO" : a.id === latest.id ? "ÚLTIMO" : ""}
                  </td>
                  <td className="py-2">
                    <Link className="text-brand hover:underline" href={`/exams/${exam.id}/attempts/${a.id}`}>
                      Intento {a.number}
                    </Link>
                  </td>
                  <td className="py-2">{minutes(a.startedAt, a.submittedAt!)} minutos</td>
                  <td className="py-2">{a.score} de {exam.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-[15px]">
            <b>Calificación de este examen: {kept.score} de {exam.points}</b>
            <br />
            Enviado el {fmt(latest.submittedAt!)}
            <br />
            Intentos restantes: {left}
          </p>
        </>
      )}
    </CanvasShell>
  );
}
