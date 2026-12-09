"use client";

import { useRouter } from "next/navigation";

import { api } from "~/trpc/react";

export function StartButton({ examId, label }: { examId: string; label: string }) {
  const router = useRouter();
  const start = api.exam.start.useMutation({
    onSuccess: ({ attemptId }) => router.push(`/exams/${examId}/take/${attemptId}`),
  });
  return (
    <div className="flex flex-col items-center gap-2">
      <button type="button" className="btn-primary" disabled={start.isPending} onClick={() => start.mutate({ examId })}>
        {start.isPending ? "Cargando…" : label}
      </button>
      {start.error && <p role="alert" className="text-bad">{start.error.message}</p>}
    </div>
  );
}
