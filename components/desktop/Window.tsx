import type { ReactNode } from "react";

type WindowProps = {
  /** Texto chico arriba, tipo "~/proyectos/sura" o "nvim ~/sobre-mi.md" */
  title: string;
  /** Ventana con foco: borde en color de acento */
  active?: boolean;
  /** Clases extra para el tamaño dentro del mosaico (ej: "flex-[3_1_520px]") */
  className?: string;
  children: ReactNode;
};

export function Window({
  title,
  active = false,
  className = "",
  children,
}: WindowProps) {
  return (
    <section
      aria-label={title}
      data-default-active={active || undefined}
      className={`wm-window min-w-0 rounded-[10px] border-2 border-solid bg-[var(--surface)] px-[22px] py-5 text-[var(--fg)] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md transition-colors ${className}`}
    >
      <p className="mb-3.5 text-xs text-[var(--muted)]">{title}</p>
      {children}
    </section>
  );
}