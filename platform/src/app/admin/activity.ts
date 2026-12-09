export const EVENT_LABELS: Record<string, string> = {
  start: "Inició el intento",
  open: "Abrió la página del examen",
  answer: "Respondió",
  flag: "Marcó/desmarcó pregunta",
  hidden: "Cambió de pestaña o minimizó",
  visible: "Regresó a la pestaña",
  blur: "Salió de la ventana del examen",
  focus: "Regresó a la ventana del examen",
  copy: "Copió texto",
  cut: "Cortó texto",
  paste: "Pegó texto",
  contextmenu: "Abrió el menú del clic derecho",
  find: "Usó Ctrl/Cmd+F (buscar en la página)",
  leave: "Cerró o abandonó la página",
  offline: "Perdió la conexión",
  online: "Recuperó la conexión",
  submit: "Envió el examen",
  "late-submit": "Envió fuera de tiempo (se calificó lo guardado)",
  expired: "Se acabó el tiempo (envío automático)",
};

/** Events an admin should notice, highlighted in the timeline. */
export const SUSPICIOUS = new Set(["blur", "hidden", "copy", "cut", "paste", "find", "leave", "contextmenu"]);

/** Total time outside the exam window: sum of blur → next focus gaps (open gap counts until `now`). */
export function timeAwayMs(events: { type: string; at: Date }[], now: Date) {
  let total = 0;
  let leftAt: Date | null = null;
  for (const e of events) {
    if (e.type === "blur" && !leftAt) leftAt = e.at;
    if (e.type === "focus" && leftAt) {
      total += e.at.getTime() - leftAt.getTime();
      leftAt = null;
    }
  }
  return leftAt ? total + now.getTime() - leftAt.getTime() : total;
}

export const mmss = (ms: number) => {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
