"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Waybar } from "./Waybar";
import { Launcher } from "./Launcher";
import { Footer } from "./Footer";
import { MobileDock } from "./MobileDock";
import { useShortcuts } from "@/hooks/useShortcuts";
import {
  WORKSPACE_IDS,
  getWorkspaceById,
  getWorkspaceByPath,
  getWorkspaceBySlug,
  type WorkspaceId,
} from "@/data/workspaces";
import { getProjectPath } from "@/data/projects";

function getPath(id: WorkspaceId, subSlug?: string): string {
  if (id === WORKSPACE_IDS.PROJECTS && subSlug) return getProjectPath(subSlug);
  return getWorkspaceById(id).path;
}

// Links viejos del sitio (#proyectos/allado) → ruta real (/proyectos/allado)
function getLegacyHashPath(hash: string): string | null {
  const [slug, subSlug] = hash.replace(/^#/, "").split("/");
  const workspace = getWorkspaceBySlug(slug);
  return workspace ? getPath(workspace.id, subSlug) : null;
}

export function DesktopShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const active = getWorkspaceByPath(pathname).id;

  useEffect(() => {
    if (pathname !== "/") return;
    const legacyPath = getLegacyHashPath(window.location.hash);
    if (legacyPath) router.replace(legacyPath);
  }, [pathname, router]);

  const goTo = useCallback(
    (id: WorkspaceId, subSlug?: string) => router.push(getPath(id, subSlug)),
    [router],
  );

  const [launcherOpen, setLauncherOpen] = useState(false);
  const openLauncher = useCallback(() => setLauncherOpen(true), []);
  const closeLauncher = useCallback(() => setLauncherOpen(false), []);
  const toggleLauncher = useCallback(() => setLauncherOpen((open) => !open), []);

  useShortcuts({
    onWorkspace: goTo,
    onToggleLauncher: toggleLauncher,
    isLauncherOpen: launcherOpen,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="desktop-wall flex min-h-screen flex-col font-mono text-sm leading-relaxed text-[var(--fg)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-2 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:font-bold focus:text-[var(--bg)]"
        >
          Saltar al contenido
        </a>

        <Waybar active={active} onOpenLauncher={openLauncher} />

        <div role="status" aria-live="polite" className="sr-only">
          Sección actual: {getWorkspaceById(active).label}
        </div>
        {/* El mosaico: en pantallas chicas las ventanas se apilan desde arriba */}
        <motion.main
          id="main-content"
          key={pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="flex flex-1 flex-wrap content-start gap-2.5 p-2.5 pb-[calc(6rem+env(safe-area-inset-bottom))] md:content-stretch md:pb-2.5"
        >
          {children}
        </motion.main>

        <Footer />

        <MobileDock active={active} onOpenLauncher={openLauncher} />

        {/* Se monta solo cuando está abierto, así arranca vacío cada vez */}
        <AnimatePresence>
          {launcherOpen && <Launcher onClose={closeLauncher} goTo={goTo} />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
