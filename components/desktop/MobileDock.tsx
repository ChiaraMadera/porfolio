"use client";

import type { ComponentType } from "react";
import { motion } from "motion/react";
import { Folder, GraduationCap, Layers, Send, User } from "lucide-react";
import { WORKSPACE_IDS, workspaces, type WorkspaceId } from "@/data/workspaces";
import { LogoMark } from "./LogoMark";

type MobileDockProps = {
  active: WorkspaceId;
  onSelect: (id: WorkspaceId) => void;
  onOpenLauncher?: () => void;
};

const WORKSPACE_ICONS: Record<WorkspaceId, ComponentType<{ className?: string }>> = {
  [WORKSPACE_IDS.ABOUT]: User,
  [WORKSPACE_IDS.STACK]: Layers,
  [WORKSPACE_IDS.PROJECTS]: Folder,
  [WORKSPACE_IDS.EDUCATION]: GraduationCap,
  [WORKSPACE_IDS.CONTACT]: Send,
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
          const Icon = WORKSPACE_ICONS[w.id];
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => onSelect(w.id)}
              aria-label={w.label}
              aria-current={isActive ? "page" : undefined}
              title={w.label}
              className={`relative flex h-11 w-11 items-center justify-center rounded-full transition-colors sm:w-12 ${
                isActive
                  ? "text-[var(--bg)]"
                  : "text-[var(--muted)] hover:bg-white/10 hover:text-[var(--fg)]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-dock-active"
                  transition={{ type: "spring", stiffness: 520, damping: 38 }}
                  className="absolute inset-0 rounded-full bg-[var(--accent)]"
                />
              )}
              <Icon className="relative z-10 h-5 w-5" />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
