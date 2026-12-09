"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { api, type RouterOutputs } from "~/trpc/react";

type Question = RouterOutputs["exam"]["take"]["questions"][number];

const clock = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
};

export function QuizTaker(props: {
  examId: string;
  attemptId: string;
  title: string;
  number: number;
  startedLabel: string;
  instructions: string[];
  questions: Question[];
  initialAnswers: Record<string, number>;
  deadline: number;
}) {
  const { examId, attemptId, questions } = props;
  const router = useRouter();
  const [answers, setAnswers] = useState(props.initialAnswers);
  const [flags, setFlags] = useState<Set<string>>(new Set());
  const [left, setLeft] = useState<number | null>(null); // null until mounted: avoids hydration mismatch
  const [hideTimer, setHideTimer] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const save = api.exam.save.useMutation({ onSuccess: (r) => setSavedAt(r.savedAt) });
  const submit = api.exam.submit.useMutation({
    onSuccess: () => router.push(`/exams/${examId}/attempts/${attemptId}`),
  });

  // Activity log for the admin view. sendBeacon still delivers when the tab closes.
  const log = useCallback(
    (type: string, detail?: string) =>
      navigator.sendBeacon("/api/attempt-events", JSON.stringify({ attemptId, type, detail })),
    [attemptId],
  );

  useEffect(() => {
    log("open");
    const clip = (e: ClipboardEvent) =>
      (e.type === "paste" ? e.clipboardData?.getData("text") : window.getSelection()?.toString())?.slice(0, 200);
    const handlers: [string, (e: Event) => void][] = [
      ["blur", () => log("blur")],
      ["focus", () => log("focus")],
      ["copy", (e) => log("copy", clip(e as ClipboardEvent))],
      ["cut", (e) => log("cut", clip(e as ClipboardEvent))],
      ["paste", (e) => log("paste", clip(e as ClipboardEvent))],
      ["contextmenu", () => log("contextmenu")],
      ["keydown", (e) => {
        const k = e as KeyboardEvent;
        if ((k.ctrlKey || k.metaKey) && k.key.toLowerCase() === "f") log("find");
      }],
      ["pagehide", () => log("leave")],
      ["offline", () => log("offline")],
      ["online", () => log("online")],
    ];
    for (const [t, f] of handlers) window.addEventListener(t, f);
    const onVisibility = () => log(document.hidden ? "hidden" : "visible");
    document.addEventListener("visibilitychange", onVisibility);
    const heartbeat = setInterval(() => log("heartbeat"), 30_000);
    return () => {
      for (const [t, f] of handlers) window.removeEventListener(t, f);
      document.removeEventListener("visibilitychange", onVisibility);
      clearInterval(heartbeat);
    };
  }, [log]);

  useEffect(() => {
    const tick = () => setLeft(props.deadline - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [props.deadline]);

  // Time's up: Canvas submits automatically.
  useEffect(() => {
    if (left !== null && left <= 0 && submit.isIdle) submit.mutate({ attemptId, answers: answersRef.current });
  }, [left, submit, attemptId]);

  const choose = (qid: string, i: number) => {
    const next = { ...answers, [qid]: i };
    setAnswers(next);
    save.mutate({ attemptId, answers: next });
    log("answer", `Pregunta ${questions.findIndex((q) => q.id === qid) + 1}: opción ${String.fromCharCode(65 + i)}`);
  };

  const toggleFlag = (qid: string) => {
    log("flag", `Pregunta ${questions.findIndex((q) => q.id === qid) + 1}`);
    setFlags((f) => {
      const n = new Set(f);
      if (n.has(qid)) n.delete(qid);
      else n.add(qid);
      return n;
    });
  };

  const onSubmit = () => {
    const missing = questions.filter((q) => answers[q.id] === undefined).length;
    const msg = missing
      ? `Tienes ${missing} pregunta(s) sin responder. ¿Seguro que quieres enviar el examen?`
      : "¿Enviar el examen? No podrás cambiar tus respuestas.";
    if (window.confirm(msg)) submit.mutate({ attemptId, answers });
  };

  return (
    <div className="flex flex-col gap-8 xl:flex-row">
      <div className="min-w-0 max-w-4xl flex-1">
        <h1 className="text-3xl font-light">{props.title}</h1>
        <p className="mt-1 text-muted">
          Intento {props.number} · Iniciado: {props.startedLabel}
        </p>
        <h2 className="mt-6 mb-2 text-xl">Instrucciones del examen</h2>
        <ul className="list-disc pl-6">
          {props.instructions.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <hr className="my-6 border-line" />

        <ol className="flex flex-col gap-8">
          {questions.map((q, n) => {
            const flagged = flags.has(q.id);
            return (
              <li key={q.id} id={`q-${q.id}`} className="relative scroll-mt-4">
                <button
                  type="button"
                  onClick={() => toggleFlag(q.id)}
                  aria-pressed={flagged}
                  aria-label={flagged ? "Quitar marca de la pregunta" : "Marcar pregunta"}
                  className={`absolute top-2 -left-9 hidden h-7 w-7 place-items-center rounded sm:grid ${flagged ? "text-bad" : "text-line hover:text-muted"}`}
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                    <path d="M5 3h14v18l-7-5-7 5V3Z" />
                  </svg>
                </button>
                <fieldset className="rounded border border-line">
                  <legend className="sr-only">Pregunta {n + 1}</legend>
                  <div className="flex items-center justify-between border-b border-line bg-soft px-4 py-2">
                    <span className="font-bold">Pregunta {n + 1}</span>
                    <span className="text-muted">{q.points ?? 1} pts</span>
                  </div>
                  <div className="px-4 py-4">
                    <p>{q.prompt}</p>
                    {q.code && (
                      <pre className="mt-3 overflow-x-auto rounded border border-line bg-soft p-3 font-mono text-sm">{q.code}</pre>
                    )}
                  </div>
                  <div className="px-4 pb-4">
                    {q.options.map((opt, i) => (
                      <label
                        key={i}
                        className="flex cursor-pointer items-start gap-3 border-t border-[#e7e9eb] px-2 py-3 hover:bg-soft has-[:checked]:bg-[#e6f1f8]"
                      >
                        <input
                          type="radio"
                          name={q.id}
                          className="mt-1 h-4 w-4 accent-brand"
                          checked={answers[q.id] === i}
                          onChange={() => choose(q.id, i)}
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex items-center justify-end gap-4 border-t border-line pt-4">
          <span className="text-sm text-muted" aria-live="polite">
            {save.isError
              ? "No se pudo guardar; revisa tu conexión."
              : savedAt && `Examen guardado a las ${savedAt.toLocaleTimeString("es-MX", { hour: "numeric", minute: "2-digit" })}`}
          </span>
          <button type="button" className="btn-primary" disabled={submit.isPending} onClick={onSubmit}>
            {submit.isPending ? "Enviando…" : "Enviar examen"}
          </button>
        </div>
        {submit.error && <p role="alert" className="mt-2 text-right text-bad">{submit.error.message}</p>}
      </div>

      <aside className="w-full shrink-0 xl:w-64">
        <div className="sticky top-4 flex flex-col gap-4">
          <div>
            <h2 className="mb-2 text-lg font-bold">Preguntas</h2>
            <ul className="max-h-[50vh] overflow-y-auto text-[15px]">
              {questions.map((q, n) => {
                const answered = answers[q.id] !== undefined;
                return (
                  <li key={q.id}>
                    <a href={`#q-${q.id}`} className="flex items-center gap-2 py-1 text-brand hover:underline">
                      <span aria-hidden="true" className={`w-4 text-center ${flags.has(q.id) ? "text-bad" : "text-muted"}`}>
                        {flags.has(q.id) ? "⚑" : answered ? "●" : "?"}
                      </span>
                      Pregunta {n + 1}
                      <span className="sr-only">{answered ? " (respondida)" : " (sin responder)"}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="rounded border border-line p-3">
            <div className="flex items-center justify-between">
              <span>Tiempo restante:</span>
              <button type="button" className="text-sm text-brand hover:underline" onClick={() => setHideTimer((h) => !h)}>
                {hideTimer ? "Mostrar" : "Ocultar"}
              </button>
            </div>
            {!hideTimer && (
              <p className={`mt-1 text-2xl tabular-nums ${left !== null && left < 5 * 60_000 ? "text-bad" : ""}`} aria-live="off">
                {left === null ? "—" : clock(left)}
              </p>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
