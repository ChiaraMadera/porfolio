import type { ReactNode } from "react";

type WindowProps = {
  /** Texto chico arriba, legible para quien visita, tipo "Sobre mí" o "Proyecto destacado: Sura" */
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
      className={`wm-window min-w-0 rounded-xl border border-solid px-[22px] py-5 text-[var(--fg)] transition-colors ${className}`}
    >
      <p className="mb-3.5 text-xs text-[var(--muted)]">{title}</p>
      {children}
    </section>
  );
}