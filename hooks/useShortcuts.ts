"use client";

import { useEffect } from "react";
import { isWorkspaceId, type WorkspaceId } from "@/data/workspaces";

type Options = {
  onWorkspace: (id: WorkspaceId) => void;
  onToggleLauncher?: () => void;
  isLauncherOpen?: boolean;
};

// En el navegador no se puede usar la tecla Super (la toma el sistema),
// así que usamos 1…5 (o Alt + 1…5) para workspaces y Ctrl/Cmd + K para el buscador.
export function useShortcuts({
  onWorkspace,
  onToggleLauncher,
  isLauncherOpen = false,
}: Options) {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (
        (e.ctrlKey || e.metaKey) &&
        !e.altKey &&
        e.key.toLowerCase() === "k" &&
        onToggleLauncher
      ) {
        e.preventDefault();
        onToggleLauncher();
        return;
      }

      // No cambiar de workspace si el buscador está abierto o se escribe en un campo
      if (isLauncherOpen) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) {
        return;
      }

      const noCtrlMetaShift = !e.ctrlKey && !e.metaKey && !e.shiftKey;
      if (noCtrlMetaShift) {
        const digit = e.code.replace(/^(Digit|Numpad)/, "");
        const n = Number(digit);
        if (digit.length === 1 && isWorkspaceId(n)) {
          e.preventDefault();
          onWorkspace(n);
        }
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onWorkspace, onToggleLauncher, isLauncherOpen]);
}