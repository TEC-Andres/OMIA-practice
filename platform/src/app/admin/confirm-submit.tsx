"use client";

/** Submit button that asks for confirmation first (for destructive admin actions). */
export function ConfirmSubmit({ message, children }: { message: string; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      className="rounded border border-bad px-4 py-2 text-bad hover:bg-[#fdecee] focus-visible:outline-2 focus-visible:outline-bad"
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
