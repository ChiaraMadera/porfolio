"use client";

import { motion } from "motion/react";
import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { WORKSPACE_IDS, workspaces, type WorkspaceId } from "@/data/workspaces";
import { LogoMark } from "./LogoMark";

type WaybarProps = {
  active: WorkspaceId;
  onSelect: (id: WorkspaceId) => void;
  onOpenLauncher?: () => void;
};

export function Waybar({
  active,
  onSelect,
  onOpenLauncher,
}: WaybarProps) {
  const activeLabel = workspaces.find((w) => w.id === active)?.label;

  return (
    <header className="glass-bar sticky top-0 z-20 hidden h-9 items-center justify-between gap-2 border-b px-3 text-xs md:flex">
      <nav aria-label="Secciones" className="flex min-w-0 items-center gap-1">
        {onOpenLauncher && (
          <>
            <button
              type="button"
              onClick={onOpenLauncher}
              aria-label="Abrir buscador (Ctrl + K)"
              title="Buscar (Ctrl + K)"
              className="flex h-7 shrink-0 items-center rounded-md px-2 text-[var(--accent)] transition-colors hover:bg-[var(--border)]"
            >
              <LogoMark height={13} />
            </button>
            <span
              aria-hidden="true"
              className="mx-1 h-3.5 w-px bg-[var(--border)]"
            />
          </>
        )}

        {workspaces.map((w) => {
          const isActive = w.id === active;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => onSelect(w.id)}
              title={`${w.label} (tecla ${w.id})`}
              aria-label={`${w.label} (tecla ${w.id})`}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex h-7 min-w-7 shrink-0 items-center justify-center gap-1.5 rounded-md px-2.5 transition-colors ${
                isActive
                  ? "font-semibold text-[var(--bg)]"
                  : "text-[var(--fg)] hover:bg-[var(--border)]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="waybar-active"
                  transition={{ type: "spring", stiffness: 520, damping: 38 }}
                  className="absolute inset-0 rounded-md bg-[var(--accent)]"
                />
              )}
              <span className="relative z-10">{w.id}</span>
              <span
                className={`relative z-10 hidden lg:inline ${
                  isActive ? "text-[var(--bg)]" : "text-[var(--muted)]"
                }`}
              >
                {w.label}
              </span>
            </button>
          );
        })}

        <span className="truncate pl-2 text-[var(--muted)] lg:hidden">
          {activeLabel}
        </span>
      </nav>

      <div className="flex shrink-0 items-center gap-3">
        <a
          href={profile.links.cv}
          download
          title="Descargar CV en PDF"
          className="inline-flex h-6 items-center gap-1 rounded border border-[var(--accent)]/55 bg-[var(--accent)]/15 px-2.5 text-xs font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--bg)]"
        >
          <span>CV</span>
          <Download aria-hidden="true" className="h-3 w-3" />
        </a>

        {active !== WORKSPACE_IDS.CONTACT && (
          <button
            type="button"
            onClick={() => onSelect(WORKSPACE_IDS.CONTACT)}
            aria-label={`${profile.status} — ir a Contacto`}
            title={`${profile.status} — ir a Contacto`}
            className="flex shrink-0 items-center gap-1.5 text-[var(--green)] transition-opacity hover:opacity-80"
          >
            <span aria-hidden="true">●</span>
            <span>{profile.status}</span>
          </button>
        )}
      </div>
    </header>
  );
}