import type { Question } from "~/server/exams";

/** Exam questions as the student sees them, with the correct option marked (and the student's pick, if given). */
export function AnswerList({ questions, chosen }: { questions: Question[]; chosen?: Record<string, number> }) {
  return (
    <ol className="flex flex-col gap-6">
      {questions.map((q, n) => {
        const pick = chosen?.[q.id];
        const status = !chosen ? null : pick === undefined ? "Sin respuesta" : pick === q.answer ? "Correcta" : "Incorrecta";
        return (
          <li key={q.id}>
            <section className="rounded border border-line">
              <div className="flex items-center justify-between border-b border-line bg-soft px-4 py-2">
                <span className="font-bold">Pregunta {n + 1} <span className="font-normal text-muted">· {q.topic}</span></span>
                {status && (
                  <span className={`text-sm font-bold ${status === "Correcta" ? "text-good" : "text-bad"}`}>{status}</span>
                )}
              </div>
              <div className="px-4 py-3">
                <p>{q.prompt}</p>
                {q.code && <pre className="mt-3 overflow-x-auto rounded border border-line bg-soft p-3 font-mono text-sm">{q.code}</pre>}
              </div>
              <ul className="px-4 pb-3">
                {q.options.map((opt, i) => (
                  <li
                    key={i}
                    className={`flex items-start gap-3 border-t border-[#e7e9eb] px-2 py-2 ${i === q.answer ? "bg-[#e5f4ec]" : pick === i ? "bg-[#fdecee]" : ""}`}
                  >
                    <span aria-hidden="true" className="w-4">{pick === i ? "◉" : "○"}</span>
                    <span className="flex-1">{opt}</span>
                    {pick === i && <span className="text-xs font-bold text-muted">Respuesta del alumno</span>}
                    {i === q.answer && <span className="text-xs font-bold text-good">✓ Correcta</span>}
                  </li>
                ))}
              </ul>
            </section>
          </li>
        );
      })}
    </ol>
  );
}
