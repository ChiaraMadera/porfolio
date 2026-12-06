import Link from "next/link";

export default function NotFound() {
  return (
    <main className="desktop-wall flex min-h-screen items-center justify-center p-4 font-mono text-sm text-[var(--fg)]">
      <section className="wm-window w-full max-w-md rounded-[10px] border-2 border-[var(--accent)] px-6 py-6">
        <p className="mb-3 text-xs text-[var(--muted)]">~/404</p>
        <h1 className="text-2xl font-semibold text-[var(--accent)]">
          Página no encontrada
        </h1>
        <p className="mt-2 font-sans text-[15px] text-[var(--muted)]">
          La ruta que buscás no existe en este escritorio.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-[var(--accent)] px-4 font-bold text-[var(--bg)]"
        >
          ← Volver al inicio
        </Link>
      </section>
    </main>
  );
}
