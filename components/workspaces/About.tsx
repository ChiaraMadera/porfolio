import Image from "next/image";
import Link from "next/link";
import { Window } from "@/components/desktop/Window";
import { profile } from "@/data/profile";
import { WORKSPACE_IDS, getWorkspaceById } from "@/data/workspaces";
import { FeatureIcon, type IconName } from "@/components/icons/featureIcons";

// La etiqueta queda solo para lectores de pantalla: a la vista la reemplaza el ícono
const INFO: { label: string; icon: IconName; value: string }[] = [
  { label: "Rol", icon: "briefcase", value: profile.role },
  { label: "Stack", icon: "layers", value: profile.mainStack },
  { label: "Título", icon: "graduation-cap", value: profile.degreeShort },
  { label: "Ubicación", icon: "map-pin", value: profile.location },
];

const SWATCHES = ["--accent", "--green", "--blue", "--muted", "--fg"];

export function About() {
  return (
    <>
      <Window
        title="Perfil"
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
              {INFO.map((item) => (
                <div key={item.label} className="flex items-start gap-2.5">
                  <dt className="mt-1 shrink-0">
                    <FeatureIcon name={item.icon} />
                    <span className="sr-only">{item.label}</span>
                  </dt>
                  <dd className="min-w-0 break-words">{item.value}</dd>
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
        title="Sobre mí"
        className="min-w-0 flex-[2_1_280px] md:flex-[2_1_360px]"
      >
        <div className="py-2 sm:py-4">
          <ul className="flex flex-col gap-3.5">
            {profile.highlights.map((item) => (
              <li key={item.text} className="flex items-start gap-3">
                <FeatureIcon
                  name={item.icon}
                  className="mt-1 h-5 w-5 shrink-0 text-[var(--green)]"
                />
                <p className="font-sans text-[15px] leading-snug text-[var(--muted)]">
                  {"value" in item && item.value && (
                    <span className="mr-1.5 font-mono text-xl font-semibold text-[var(--green)]">
                      {item.value}
                    </span>
                  )}
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Link
              href={getWorkspaceById(WORKSPACE_IDS.PROJECTS).path}
              className="inline-flex min-h-11 items-center rounded-lg bg-[var(--accent)] px-[18px] font-bold text-[var(--bg)] shadow-[0_0_22px_rgba(242,155,196,0.32)] transition hover:brightness-110"
            >
              Ver proyectos →
            </Link>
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