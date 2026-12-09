import "server-only";

import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { env } from "~/env";
import { auth } from "~/server/auth";

export const isAdminEmail = (email?: string | null) =>
  !!email &&
  env.ADMIN_EMAILS.split(",")
    .map((s) => s.trim().toLowerCase())
    .includes(email.toLowerCase());

/** Who is looking, and whether an admin chose to browse as a student (cookie "view"). */
export async function getViewer() {
  const session = await auth();
  const admin = isAdminEmail(session?.user?.email);
  const asStudent = (await cookies()).get("view")?.value === "student";
  return { session, admin, view: admin && !asStudent ? ("admin" as const) : ("student" as const) };
}

export async function requireAdmin() {
  const v = await getViewer();
  if (!v.session?.user) redirect("/"); // "/" shows the sign-in screen
  if (!v.admin) notFound();
  return v;
}
