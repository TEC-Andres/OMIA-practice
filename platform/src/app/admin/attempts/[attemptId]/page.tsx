import { notFound } from "next/navigation";

import { CanvasShell } from "~/app/_components/canvas-shell";
import { db } from "~/server/db";
import { getExam, totalPoints } from "~/server/exams";
import { requireAdmin } from "~/server/viewer";
import { EVENT_LABELS, mmss, SUSPICIOUS, timeAwayMs } from "../../activity";
import { AnswerList } from "../../answer-list";
import { AutoRefresh } from "../../auto-refresh";

const TZ = "America/Mexico_City";
const time = (d: Date) => d.toLocaleTimeString("es-MX", { hour: "numeric", minute: "2-digit", second: "2-digit", timeZone: TZ });

export default async function AdminAttemptPage({ params }: { params: Promise<{ attemptId: string }> }) {
  await requireAdmin();
  const { attemptId } = await params;
  const a = await db.attempt.findUnique({
    where: { id: attemptId },
    include: { user: true, events: { orderBy: { at: "asc" } } },
  });
  const exam = a && getExam(a.examId);
  if (!a || !exam) notFound();

  const now = new Date();
  const end = a.submittedAt ?? now;
  const answers = JSON.parse(a.answers) as Record<string, number>;
  const live = !a.submittedAt;
  const online = live && a.lastSeenAt && now.getTime() - a.lastSeenAt.getTime() < 70_000;
  const count = (...t: string[]) => a.events.filter((e) => t.includes(e.type)).length;
  const deadline = new Date(a.startedAt.getTime() + exam.timeLimitMin * 60_000);

  const stats: [string, string | number, boolean][] = [
    ["Respondidas", `${Object.keys(answers).length} / ${exam.questions.length}`, false],
    ["Salidas de la ventana", count("blur"), count("blur") > 0],
    ["Tiempo fuera", mmss(timeAwayMs(a.events, end)), count("blur") > 0],
    ["Cambios de pestaña", count("hidden"), count("hidden") > 0],
    ["Copiar / cortar / pegar", count("copy", "cut", "paste"), count("copy", "cut", "paste") > 0],
    ["Ctrl/Cmd+F", count("find"), count("find") > 0],
    ["Cerró la página", count("leave"), count("leave") > 0],
  ];

  return (
    <CanvasShell
      wide
      crumbs={[{ label: "OMIA 2027", href: "/" }, { label: "Progreso de estudiantes", href: "/admin" }, { label: `${a.user.name ?? a.user.email} · Intento ${a.number}` }]}
    >
      {live && <AutoRefresh seconds={5} />}
      <h1 className="text-3xl font-light">{a.user.name ?? "Estudiante"}: {exam.title}, intento {a.number}</h1>
      <p className="mt-1 text-muted">
        {a.user.email} · Inició {time(a.startedAt)} ·{" "}
        {live ? (
          <>
            {online ? <b className="text-good">● En línea</b> : <b className="text-[#fc5e13]">Sin conexión</b>} · tiempo restante{" "}
            {mmss(deadline.getTime() - now.getTime())} min
          </>
        ) : (
          <>Enviado {time(a.submittedAt!)} · Calificación <b>{a.score} / {totalPoints(exam)}</b></>
        )}
      </p>
      <hr className="my-4 border-line" />

      <dl className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
        {stats.map(([k, v, warn]) => (
          <div key={k} className={`rounded border px-3 py-2 ${warn ? "border-bad" : "border-line"}`}>
            <dt className="text-xs text-muted">{k}</dt>
            <dd className={`text-xl ${warn ? "text-bad" : ""}`}>{v}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mb-2 text-xl">Respuestas</h2>
      <p className="mb-2 text-sm text-muted">Verde = correcta, rojo = incorrecta, gris = sin responder.</p>
      <ol className="mb-8 flex flex-wrap gap-2">
        {exam.questions.map((q, n) => {
          const chosen = answers[q.id];
          const state = chosen === undefined ? "none" : chosen === q.answer ? "good" : "bad";
          return (
            <li
              key={q.id}
              title={`${q.prompt}\nRespuesta: ${chosen === undefined ? "—" : q.options[chosen]}`}
              className={`grid h-9 w-9 place-items-center rounded text-sm font-bold ${
                state === "good" ? "bg-good text-white" : state === "bad" ? "bg-bad text-white" : "bg-soft text-muted"
              }`}
            >
              {n + 1}
            </li>
          );
        })}
      </ol>

      <details className="mb-8">
        <summary className="cursor-pointer text-brand hover:underline">Ver el examen del alumno con las respuestas correctas</summary>
        <div className="mt-4">
          <AnswerList questions={exam.questions} chosen={answers} />
        </div>
      </details>

      <h2 className="mb-2 text-xl">Registro de actividad</h2>
      <p className="mb-2 text-sm text-muted">
        Solo se registra lo que ocurre en la página del examen; no es posible ver qué busca el estudiante en otras pestañas o programas.
      </p>
      <div className="overflow-x-auto rounded border border-line">
        <table className="w-full text-left text-[15px]">
          <thead className="border-b-2 border-line bg-soft">
            <tr>
              <th className="px-3 py-2">Hora</th>
              <th className="px-3 py-2">Desde el inicio</th>
              <th className="px-3 py-2">Evento</th>
              <th className="px-3 py-2">Detalle</th>
            </tr>
          </thead>
          <tbody>
            {a.events.map((e) => (
              <tr key={e.id} className={`border-b border-line last:border-b-0 ${SUSPICIOUS.has(e.type) ? "bg-[#fdecee]" : ""}`}>
                <td className="px-3 py-1.5 whitespace-nowrap tabular-nums">{time(e.at)}</td>
                <td className="px-3 py-1.5 tabular-nums">+{mmss(e.at.getTime() - a.startedAt.getTime())}</td>
                <td className={`px-3 py-1.5 ${SUSPICIOUS.has(e.type) ? "font-bold text-bad" : ""}`}>{EVENT_LABELS[e.type] ?? e.type}</td>
                <td className="px-3 py-1.5 break-all text-muted">{e.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CanvasShell>
  );
}
