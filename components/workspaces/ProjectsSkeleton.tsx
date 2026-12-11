import { Window } from "@/components/desktop/Window";

// Se ve solo si el proyecto todavía no se precargó (por ejemplo, un link directo lento)
export function ProjectsSkeleton() {
  return (
    <>
      <h1 className="sr-only">Proyectos</h1>
      <Window
        title="Proyecto destacado"
        active
        className="flex min-w-0 flex-[3_1_300px] flex-col gap-3 md:flex-[3_1_520px]"
      >
        <div aria-hidden="true" className="flex flex-col gap-3 motion-safe:animate-pulse">
          <div className="aspect-video max-h-[420px] w-full rounded-lg bg-white/[0.04]" />
          <div className="h-7 w-40 rounded bg-white/[0.06]" />
          <div className="h-4 w-3/4 rounded bg-white/[0.04]" />
        </div>
        <p className="sr-only" role="status">
          Cargando proyecto…
        </p>
      </Window>
      <Window
        title="Otros proyectos"
        className="min-w-0 flex-[2_1_280px] md:flex-[2_1_360px]"
      >
        <div aria-hidden="true" className="flex flex-col gap-3 motion-safe:animate-pulse">
          <div className="h-5 w-32 rounded bg-white/[0.06]" />
          <div className="h-24 w-full rounded-lg bg-white/[0.04]" />
        </div>
      </Window>
    </>
  );
}
