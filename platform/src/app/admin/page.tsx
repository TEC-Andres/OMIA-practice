import { revalidatePath } from "next/cache";
import Link from "next/link";

import { CanvasShell } from "~/app/_components/canvas-shell";
import { db } from "~/server/db";
import { exams, getExam, totalPoints } from "~/server/exams";
import { requireAdmin } from "~/server/viewer";
import { AutoRefresh } from "./auto-refresh";
import { ConfirmSubmit } from "./confirm-submit";

const fmt = (d: Date) =>
  d.toLocaleString("es-MX", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "America/Mexico_City" });

export default async function AdminPage() {
  await requireAdmin();
  const now = new Date();
  const attempts = await db.attempt.findMany({
    orderBy: { startedAt: "desc" },
    take: 500,
    include: {
      user: { select: { name: true, email: true } },
      events: { where: { type: { in: ["blur", "copy", "cut", "paste", "find", "leave"] } }, select: { type: true } },
    },
  });

  return (
    <CanvasShell wide crumbs={[{ label: "OMIA 2027", href: "/" }, { label: "Progreso de estudiantes" }]}>
      <AutoRefresh seconds={15} />
      <h1 className="mb-1 text-3xl font-light">Progreso de estudiantes</h1>
      <p className="mb-4 text-sm text-muted">Se actualiza cada 15 segundos. «En línea» = la página del examen respondió en los últimos 70 s.</p>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded border border-line bg-soft px-4 py-3">
        <ul className="flex flex-wrap gap-4">
          {exams.map((e) => (
            <li key={e.id}>
              <Link href={`/admin/exams/${e.id}`} className="text-brand hover:underline">
                Ver «{e.title}» con respuestas correctas
              </Link>
            </li>
          ))}
        </ul>
        <form
          action={async () => {
            "use server";
            await requireAdmin();
            await db.attempt.deleteMany({}); // events cascade; users and logins are kept
            revalidatePath("/admin");
          }}
        >
          <ConfirmSubmit message="¿Borrar TODOS los intentos y registros de actividad de todos los alumnos? Esto no se puede deshacer.">
            Reiniciar: borrar todos los intentos
          </ConfirmSubmit>
        </form>
      </div>

      {attempts.length === 0 ? (
        <p className="rounded border border-line bg-soft px-4 py-3">Todavía nadie ha iniciado un examen.</p>
      ) : (
        <div className="overflow-x-auto rounded border border-line">
          <table className="w-full text-left text-[15px]">
            <thead className="border-b-2 border-line bg-soft">
              <tr>
                {["Estudiante", "Examen", "Intento", "Estado", "Respondidas", "Calificación", "Salidas de ventana", "Copiar/pegar", "Ctrl+F", "Última actividad", ""].map((h) => (
                  <th key={h} className="px-3 py-2 font-bold whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {attempts.map((a) => {
                const exam = getExam(a.examId);
                const total = exam?.questions.length ?? 0;
                const answered = Object.keys(JSON.parse(a.answers) as object).length;
                const count = (...t: string[]) => a.events.filter((e) => t.includes(e.type)).length;
                const online = !a.submittedAt && a.lastSeenAt && now.getTime() - a.lastSeenAt.getTime() < 70_000;
                const exits = count("blur");
                return (
                  <tr key={a.id} className="border-b border-line last:border-b-0 hover:bg-soft">
                    <td className="px-3 py-2">
                      <div className="font-bold">{a.user.name ?? "—"}</div>
                      <div className="text-sm text-muted">{a.user.email}</div>
                    </td>
                    <td className="px-3 py-2">{exam?.title ?? a.examId}</td>
                    <td className="px-3 py-2">{a.number}</td>
                    <td className="px-3 py-2 whitespace-nowrap">
                      {a.submittedAt ? "Enviado" : online ? <span className="font-bold text-good">● En línea</span> : <span className="text-[#fc5e13]">En curso (sin conexión)</span>}
                    </td>
                    <td className="px-3 py-2">{answered} / {total}</td>
                    <td className="px-3 py-2">{a.score ?? "—"}{exam && a.score !== null ? ` / ${totalPoints(exam)}` : ""}</td>
                    <td className={`px-3 py-2 ${exits ? "font-bold text-bad" : ""}`}>{exits}</td>
                    <td className={`px-3 py-2 ${count("copy", "cut", "paste") ? "font-bold text-bad" : ""}`}>{count("copy", "cut", "paste")}</td>
                    <td className={`px-3 py-2 ${count("find") ? "font-bold text-bad" : ""}`}>{count("find")}</td>
                    <td className="px-3 py-2 whitespace-nowrap">{fmt(a.lastSeenAt ?? a.submittedAt ?? a.startedAt)}</td>
                    <td className="px-3 py-2">
                      <Link href={`/admin/attempts/${a.id}`} className="text-brand hover:underline">Ver</Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </CanvasShell>
  );
}
