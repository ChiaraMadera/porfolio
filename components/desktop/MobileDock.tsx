"use client";

import type { ReactNode } from "react";
import { WORKSPACE_IDS, workspaces, type WorkspaceId } from "@/data/workspaces";
import { LogoMark } from "./LogoMark";

type MobileDockProps = {
  active: WorkspaceId;
  onSelect: (id: WorkspaceId) => void;
  onOpenLauncher?: () => void;
};

const iconClass = "h-5 w-5";

const WORKSPACE_ICONS: Record<WorkspaceId, ReactNode> = {
  [WORKSPACE_IDS.ABOUT]: (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={iconClass}
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20a8 8 0 0 1 16 0" />
    </svg>
  ),
  [WORKSPACE_IDS.STACK]: (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={iconClass}
    >
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </svg>
  ),
  [WORKSPACE_IDS.PROJECTS]: (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={iconClass}
    >
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
    </svg>
  ),
  [WORKSPACE_IDS.EDUCATION]: (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={iconClass}
    >
      <path d="m22 10-10-5L2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
    </svg>
  ),
  [WORKSPACE_IDS.CONTACT]: (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={iconClass}
    >
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  ),
};

export function MobileDock({
  active,
  onSelect,
  onOpenLauncher,
}: MobileDockProps) {
  return (
    <nav
      aria-label="Navegación móvil"
      className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex justify-center px-3 md:hidden"
    >
      <div className="glass-bar flex items-center gap-0.5 rounded-full border p-1.5">
        {onOpenLauncher && (
          <>
            <button
              type="button"
              onClick={onOpenLauncher}
              aria-label="Abrir buscador"
              title="Buscar"
              className="flex h-11 items-center justify-center rounded-full px-3 text-[var(--accent)] transition-colors hover:bg-white/10"
            >
              <LogoMark height={12} />
            </button>
            <span
              aria-hidden="true"
              className="mx-0.5 h-5 w-px bg-white/15"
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
              aria-label={w.label}
              aria-current={isActive ? "page" : undefined}
              title={w.label}
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors sm:w-12 ${
                isActive
                  ? "bg-[var(--accent)] text-[var(--bg)]"
                  : "text-[var(--muted)] hover:bg-white/10 hover:text-[var(--fg)]"
              }`}
            >
              {WORKSPACE_ICONS[w.id]}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
