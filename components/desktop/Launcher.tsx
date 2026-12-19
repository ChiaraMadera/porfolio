"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import { WORKSPACE_IDS, workspaces, type WorkspaceId } from "@/data/workspaces";
import { complementaryProject, projects } from "@/data/projects";
import { profile } from "@/data/profile";

type Item = {
  label: string;
  hint: string;
  run: () => void;
};

type LauncherProps = {
  onClose: () => void;
  goTo: (id: WorkspaceId, subSlug?: string) => void;
};

// Saca tildes y mayúsculas para que "formacion" encuentre "Formación"
function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function Launcher({ onClose, goTo }: LauncherProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  // Se guarda al renderizar: el autoFocus del input corre antes que cualquier efecto
  const [previousFocus] = useState(
    () => document.activeElement as HTMLElement | null,
  );

  // Escape global + restaurar foco al cerrar
  useEffect(() => {
    const handleEscape = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      previousFocus?.focus?.();
    };
  }, [onClose, previousFocus]);

  // Todo lo que se puede buscar sale de data/: si sumás un proyecto, aparece solo
  const items = useMemo<Item[]>(() => {
    const go = (id: WorkspaceId, subSlug?: string) => () => {
      goTo(id, subSlug);
      onClose();
    };
    return [
      ...workspaces.map((w) => ({
        label: w.label,
        hint: `workspace ${w.id}`,
        run: go(w.id),
      })),
      ...projects.map((p) => ({
        label: p.name,
        hint: "proyecto",
        run: go(WORKSPACE_IDS.PROJECTS, p.slug),
      })),
      {
        label: complementaryProject.name,
        hint: "landing",
        run: go(WORKSPACE_IDS.PROJECTS),
      },
      {
        label: "Descargar CV",
        hint: "pdf",
        run: () => {
          // Igual que los demás links del CV: descarga, no pestaña nueva
          const link = document.createElement("a");
          link.href = profile.links.cv;
          link.download = "";
          link.click();
          onClose();
        },
      },
    ];
  }, [goTo, onClose]);

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return items;
    return items.filter(
      (item) => normalize(item.label).includes(q) || normalize(item.hint).includes(q),
    );
  }, [items, query]);

  // Por si la lista se achica: nunca apuntar fuera de los resultados
  const active = Math.min(selected, Math.max(results.length - 1, 0));

  function handleDialogKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Tab") {
      const focusables = [inputRef.current, closeButtonRef.current].filter(
        (el): el is HTMLInputElement | HTMLButtonElement => Boolean(el),
      );
      if (focusables.length < 2) return;
      const currentIndex = focusables.indexOf(
        document.activeElement as HTMLInputElement | HTMLButtonElement,
      );
      e.preventDefault();
      const nextIndex = e.shiftKey
        ? (currentIndex - 1 + focusables.length) % focusables.length
        : (currentIndex + 1) % focusables.length;
      focusables[nextIndex].focus();
    }
  }

  function handleInputKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((active + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((active - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      results[active]?.run();
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.14 }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[15vh]"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Buscador"
        initial={{ opacity: 0, scale: 0.97, y: -6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: -4 }}
        transition={{ duration: 0.14, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleDialogKeyDown}
        className="w-full max-w-[560px] overflow-hidden rounded-xl border-2 border-[var(--accent)] bg-[var(--bg)] font-mono text-sm text-[var(--fg)] shadow-2xl"
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-[18px] py-3.5 transition-colors focus-within:border-[var(--accent)]">
          <span aria-hidden="true" className="text-[var(--accent)]">
            ❯
          </span>
          <label htmlFor="launcher-input" className="sr-only">
            Buscar sección o proyecto
          </label>
          <input
            ref={inputRef}
            id="launcher-input"
            autoFocus
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Buscá una sección o un proyecto…"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="launcher-results"
            aria-activedescendant={results[active] ? `launcher-item-${active}` : undefined}
            className="min-h-8 flex-1 bg-transparent text-base focus-visible:outline-none placeholder:text-[var(--muted)]"
          />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar buscador"
            className="h-8 min-w-11 rounded-md border border-[var(--border)] text-xs text-[var(--muted)] hover:border-[var(--accent)]"
          >
            esc
          </button>
        </div>

        <ul id="launcher-results" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
          {results.map((item, i) => (
            // El foco queda en el input (aria-activedescendant): la opción no lleva botón adentro
            <li
              key={`${item.hint}-${item.label}`}
              id={`launcher-item-${i}`}
              role="option"
              aria-selected={i === active}
              onClick={item.run}
              onMouseEnter={() => setSelected(i)}
              className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3.5 text-left ${
                i === active ? "bg-[var(--border)]" : ""
              }`}
            >
              <span>{item.label}</span>
              <span className="text-xs text-[var(--muted)]">{item.hint}</span>
            </li>
          ))}
        </ul>

        {results.length === 0 && (
          <p role="status" aria-live="polite" className="px-[22px] pb-4 text-[var(--muted)]">
            Sin resultados. Probá con &quot;proyectos&quot; o &quot;cv&quot;.
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}