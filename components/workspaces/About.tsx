import Image from "next/image";
import { Window } from "@/components/desktop/Window";
import { profile } from "@/data/profile";
import { WORKSPACE_IDS } from "@/data/workspaces";
import type { WorkspaceProps } from "./types";

const INFO: [string, string][] = [
  ["nombre", profile.name],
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
        className="flex flex-[3_1_520px] flex-col"
      >
        <div className="flex flex-1 flex-wrap items-center justify-center gap-8 py-4 sm:gap-10">
          <Image
            src={profile.photo}
            alt={`Foto de ${profile.name}`}
            width={240}
            height={240}
            preload
            className="aspect-square w-[200px] rounded-lg border-2 border-[var(--accent)] object-cover sm:w-[240px]"
          />

          <div className="min-w-0 max-w-full">
            <h1 className="text-2xl font-semibold text-[var(--accent)] sm:text-3xl">
              {profile.user}
              <span className="text-[var(--fg)]">@</span>
              {profile.host}
            </h1>
            <p
              aria-hidden="true"
              className="mb-3 overflow-hidden whitespace-nowrap text-[var(--muted)]"
            >
              ───────────────────────────────
            </p>
            <dl className="space-y-1 text-sm sm:text-base">
              {INFO.map(([key, value]) => (
                <div key={key} className="flex flex-wrap gap-x-2">
                  <dt className="text-[var(--accent)]">{key}:</dt>
                  <dd>{value}</dd>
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

      <Window title="nvim ~/sobre-mi.md" className="flex-[2_1_360px]">
        <h2 className="mb-3 text-lg text-[var(--blue)]"># Cómo trabajo</h2>
        {profile.about.map((line) => (
          <p key={line} className="mb-3">
            {line}
          </p>
        ))}
        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => goTo(WORKSPACE_IDS.PROJECTS)}
            className="min-h-11 rounded-lg bg-[var(--accent)] px-[18px] font-bold text-[var(--bg)]"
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
      </Window>
    </>
  );
}