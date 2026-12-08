"use client";

import { useCallback, useState, useSyncExternalStore, type ComponentType } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Waybar } from "./Waybar";
import { Launcher } from "./Launcher";
import { Footer } from "./Footer";
import { MobileDock } from "./MobileDock";
import { useShortcuts } from "@/hooks/useShortcuts";
import {
  WORKSPACE_IDS,
  getWorkspaceById,
  getWorkspaceBySlug,
  type WorkspaceId,
} from "@/data/workspaces";
import { About } from "@/components/workspaces/About";
import { Stack } from "@/components/workspaces/Stack";
import { Projects } from "@/components/workspaces/Projects";
import { Education } from "@/components/workspaces/Education";
import { Contact } from "@/components/workspaces/Contact";
import type { WorkspaceProps } from "@/components/workspaces/types";

// Qué componente se muestra en cada workspace
const WORKSPACE_VIEWS: Record<WorkspaceId, ComponentType<WorkspaceProps>> = {
  1: About,
  2: Stack,
  3: Projects,
  4: Education,
  5: Contact,
};

function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getWorkspaceSnapshot(): WorkspaceId {
  const slug = window.location.hash.replace(/^#/, "").split("/")[0];
  return getWorkspaceBySlug(slug)?.id ?? WORKSPACE_IDS.ABOUT;
}

function getServerWorkspaceSnapshot(): WorkspaceId {
  return WORKSPACE_IDS.ABOUT;
}

export function Desktop() {
  const active = useSyncExternalStore(
    subscribeHash,
    getWorkspaceSnapshot,
    getServerWorkspaceSnapshot,
  );

  const goTo = useCallback((id: WorkspaceId, subSlug?: string) => {
    const baseSlug = getWorkspaceById(id).slug;
    const targetHash = subSlug ? `#${baseSlug}/${subSlug}` : `#${baseSlug}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  }, []);

  const [launcherOpen, setLauncherOpen] = useState(false);
  const openLauncher = useCallback(() => setLauncherOpen(true), []);
  const closeLauncher = useCallback(() => setLauncherOpen(false), []);
  const toggleLauncher = useCallback(() => setLauncherOpen((open) => !open), []);

  useShortcuts({
    onWorkspace: goTo,
    onToggleLauncher: toggleLauncher,
    isLauncherOpen: launcherOpen,
  });

  const View = WORKSPACE_VIEWS[active];

  return (
    <MotionConfig reducedMotion="user">
      <div className="desktop-wall flex min-h-screen flex-col font-mono text-sm leading-relaxed text-[var(--fg)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-2 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:font-bold focus:text-[var(--bg)]"
        >
          Saltar al contenido
        </a>

        <Waybar
          active={active}
          onSelect={goTo}
          onOpenLauncher={openLauncher}
        />

        {/* El mosaico: en pantallas chicas las ventanas se apilan desde arriba */}
        <div role="status" aria-live="polite" className="sr-only">
          Sección actual: {getWorkspaceById(active).label}
        </div>
        <motion.main
          id="main-content"
          key={active}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="flex flex-1 flex-wrap content-start gap-2.5 p-2.5 pb-[calc(6rem+env(safe-area-inset-bottom))] md:content-stretch md:pb-2.5"
        >
          <View goTo={goTo} />
        </motion.main>

        <Footer />

        <MobileDock
          active={active}
          onSelect={goTo}
          onOpenLauncher={openLauncher}
        />

        {/* Se monta solo cuando está abierto, así arranca vacío cada vez */}
        <AnimatePresence>
          {launcherOpen && <Launcher onClose={closeLauncher} goTo={goTo} />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}