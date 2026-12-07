import Image from "next/image";
import { Window } from "@/components/desktop/Window";
import { profile } from "@/data/profile";
import { WORKSPACE_IDS } from "@/data/workspaces";
import type { WorkspaceProps } from "./types";

const INFO: [string, string][] = [
  ["rol", profile.role],
  ["stack", profile.mainStack],
  ["título", profile.degree],
  ["ubicación", profile.location],
  ["wm", profile.wm],
];

const SWATCHES = ["--accent", "--green", "--blue", "--muted", "--fg"];

export function About({ goTo }: WorkspaceProps) {
  return (
    <>
      <Window
        title="fastfetch"
        active
        className="flex min-w-0 flex-[3_1_300px] flex-col md:flex-[3_1_520px]"
      >
        <div className="flex flex-wrap items-start gap-6 py-2 sm:gap-8 sm:py-4">
          <Image
            src={profile.photo}
            alt={`Foto de ${profile.name}`}
            width={220}
            height={220}
            preload
            className="aspect-square w-[160px] shrink-0 rounded-xl border border-[var(--accent)]/60 object-cover sm:w-[220px]"
          />

          <div className="min-w-0 flex-1 basis-[240px]">
            <h1 className="text-2xl font-semibold text-[var(--accent)] sm:text-3xl">
              {profile.name}
            </h1>
            <p
              aria-hidden="true"
              className="mb-3 overflow-hidden whitespace-nowrap text-[var(--muted)]"
            >
              ───────────────────────────────
            </p>
            <dl className="space-y-1.5 text-sm sm:text-[15px]">
              {INFO.map(([key, value]) => (
                <div key={key} className="flex flex-wrap gap-x-2">
                  <dt className="shrink-0 text-[var(--accent)]">{key}:</dt>
                  <dd className="min-w-0 break-words">{value}</dd>
                </div>
              ))}
            </dl>
            <div aria-hidden="true" className="mt-4 flex">
              {SWATCHES.map((v) => (
                <span
                  key={v}
                  className="h-4 w-7"
                  style={{ background: `var(${v})` }}
                />
              ))}
            </div>
          </div>
        </div>
      </Window>

      <Window
        title="nvim ~/sobre-mi.md"
        className="min-w-0 flex-[2_1_280px] md:flex-[2_1_360px]"
      >
        <div className="py-2 sm:py-4">
          <h2 className="mb-3 text-lg text-[var(--blue)]"># Cómo trabajo</h2>
          {profile.about.map((line) => (
            <p key={line} className="mb-3 font-sans text-[15px] leading-relaxed text-[var(--fg)]">
              {line}
            </p>
          ))}
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => goTo(WORKSPACE_IDS.PROJECTS)}
              className="min-h-11 rounded-lg bg-[var(--accent)] px-[18px] font-bold text-[var(--bg)] shadow-[0_0_22px_rgba(242,155,196,0.32)] transition hover:brightness-110"
            >
              Ver proyectos →
            </button>
            <a
              href={profile.links.cv}
              download
              className="inline-flex min-h-11 items-center rounded-lg border border-[var(--border)] px-[18px] hover:border-[var(--accent)]"
            >
              Descargar CV
            </a>
          </div>
        </div>
      </Window>
    </>
  );
}