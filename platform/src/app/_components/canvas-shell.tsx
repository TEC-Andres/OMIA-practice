import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

import { signIn, signOut } from "~/server/auth";
import { getViewer } from "~/server/viewer";

type Crumb = { label: string; href?: string };

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
    <path d={d} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const navItem =
  "flex w-full flex-col items-center gap-1 px-1 py-3 text-[11px] text-white/90 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white";

/** Full-page sign-in, shown instead of any page when there is no session. */
function SignInScreen() {
  return (
    <main className="grid min-h-screen place-items-center bg-nav px-4">
      <div className="w-full max-w-sm rounded bg-white p-8 text-center shadow-lg">
        <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full border-2 border-ink text-xl font-bold">IA</span>
        <h1 className="mb-1 text-2xl font-light">Exámenes OMIA</h1>
        <p className="mb-6 text-sm text-muted">Inicia sesión con tu cuenta de Google para continuar.</p>
        <form
          action={async () => {
            "use server";
            await signIn("google");
          }}
        >
          <button type="submit" className="btn-primary w-full justify-center">Iniciar sesión con Google</button>
        </form>
      </div>
    </main>
  );
}

/** Canvas-like frame: dark global nav, breadcrumb bar, course nav, content. */
export async function CanvasShell({
  crumbs,
  children,
  wide = false,
}: {
  crumbs: Crumb[];
  children: React.ReactNode;
  wide?: boolean;
}) {
  const { session, admin, view } = await getViewer();
  if (!session?.user) return <SignInScreen />;

  return (
    <div className="flex min-h-screen">
      <nav aria-label="Navegación global" className="sticky top-0 flex h-screen w-[84px] shrink-0 flex-col bg-nav">
        <Link href="/" className="flex h-[84px] items-center justify-center border-b border-white/10" aria-label="Inicio">
          <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-white font-bold text-white">IA</span>
        </Link>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <button type="submit" className={navItem} title={session.user.email ?? ""}>
            {session.user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={session.user.image} alt="" className="h-7 w-7 rounded-full" />
            ) : (
              <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" />
            )}
            Salir
          </button>
        </form>
        <Link href="/" className={navItem}>
          <Icon d="M3 12h7V3H3v9Zm11 9h7v-9h-7v9ZM3 21h7v-5H3v5Zm11-13h7V3h-7v5Z" />
          Tablero
        </Link>
        {view === "admin" && (
          <Link href="/admin" className={navItem}>
            <Icon d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
            Admin
          </Link>
        )}
        {admin && (
          <form
            className="mt-auto mb-4"
            action={async () => {
              "use server";
              const jar = await cookies();
              if (jar.get("view")?.value === "student") jar.delete("view");
              else jar.set("view", "student", { httpOnly: true, sameSite: "lax", path: "/" });
              redirect("/");
            }}
          >
            <button type="submit" className={navItem}>
              <Icon d="M7 7h11l-3-3m3 13H6l3 3" />
              {view === "admin" ? "Ver como estudiante" : "Ver como admin"}
            </button>
          </form>
        )}
      </nav>

      <div className="flex min-w-0 flex-1 flex-col">
        {admin && view === "student" && (
          <p className="bg-[#fc5e13] px-6 py-1 text-sm text-white">Estás viendo el sitio como estudiante.</p>
        )}
        <header className="flex h-[72px] items-center gap-4 border-b border-line px-6">
          <Icon d="M4 6h16M4 12h16M4 18h16" />
          <ol className="flex flex-wrap items-center gap-2 text-[15px]">
            {crumbs.map((c, i) => (
              <li key={i} className="flex items-center gap-2">
                {i > 0 && <span className="text-muted" aria-hidden="true">›</span>}
                {c.href ? (
                  <Link href={c.href} className="text-brand hover:underline">{c.label}</Link>
                ) : (
                  <span>{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </header>

        <div className="flex flex-1">
          <nav aria-label="Navegación del curso" className="hidden w-[180px] shrink-0 px-4 py-6 text-[15px] lg:block">
            <p className="mb-2 text-xs text-muted">OMIA 2027</p>
            <Link href="/" className="block border-l-2 border-ink px-3 py-1 font-bold">Exámenes</Link>
            {view === "admin" && (
              <Link href="/admin" className="block border-l-2 border-transparent px-3 py-1 text-brand hover:underline">
                Progreso de estudiantes
              </Link>
            )}
          </nav>
          <main className={`min-w-0 flex-1 px-6 py-6 ${wide ? "" : "max-w-5xl"}`}>{children}</main>
        </div>
      </div>
    </div>
  );
}
