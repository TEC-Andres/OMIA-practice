import Link from "next/link";
import { redirect } from "next/navigation";

import { CanvasShell } from "~/app/_components/canvas-shell";
import { getViewer } from "~/server/viewer";
import { api } from "~/trpc/server";

export default async function Home() {
  if ((await getViewer()).view === "admin") redirect("/admin");
  const exams = await api.exam.list();

  return (
    <CanvasShell crumbs={[{ label: "OMIA 2027" }, { label: "Exámenes" }]}>
      <h1 className="mb-4 text-3xl font-light">Exámenes</h1>
      <section className="rounded border border-line">
        <h2 className="border-b border-line bg-soft px-4 py-2 font-bold">Exámenes de tarea</h2>
        <ul>
          {exams.map((e) => (
            <li key={e.id} className="flex items-start gap-4 border-b border-line px-4 py-3 last:border-b-0 hover:bg-soft">
              <svg viewBox="0 0 24 24" className="mt-1 h-6 w-6 text-good" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                <path d="M9 4h6M8 3h8v3H8zM5 5h3m8 0h3v16H5V5Zm4 8 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div>
                <Link href={`/exams/${e.id}`} className="font-bold text-ink hover:text-brand hover:underline">
                  {e.title}
                </Link>
                <p className="text-sm text-muted">
                  {e.points} pts · {e.questionCount} preguntas · {e.timeLimitMin} min · {e.maxAttempts} intentos
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </CanvasShell>
  );
}
