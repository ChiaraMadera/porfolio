"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { Window } from "@/components/desktop/Window";
import { hackathon, projects, type Project } from "@/data/projects";
import { WORKSPACE_IDS } from "@/data/workspaces";
import type { WorkspaceProps } from "./types";

function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getProjectSlugSnapshot(): string {
  const [, subSlug] = window.location.hash.replace(/^#/, "").split("/");
  if (subSlug && projects.some((p) => p.slug === subSlug)) {
    return subSlug;
  }
  return projects[0]?.slug ?? "";
}

function getServerProjectSlugSnapshot(): string {
  return projects[0]?.slug ?? "";
}

const BADGE_COLOR = {
  green: "text-[var(--green)]",
  yellow: "text-[var(--yellow)]",
};

const STACK_ICONS: Record<string, string> = {
  java: "/icons/java.svg",
  "spring boot": "/icons/spring.svg",
  postgresql: "/icons/postgresql.svg",
  junit: "/icons/junit.svg",
  typescript: "/icons/typescript.svg",
  javascript: "/icons/javascript.svg",
  react: "/icons/react.svg",
  "next.js": "/icons/nextjs.svg",
  "tailwind css": "/icons/tailwindcss.svg",
  playwright: "/icons/playwright.svg",
  postman: "/icons/postman.svg",
};

function getStackIcon(tech: string): string | undefined {
  const key = tech.toLowerCase();
  if (STACK_ICONS[key]) return STACK_ICONS[key];
  const match = Object.keys(STACK_ICONS).find((prefix) =>
    key.startsWith(`${prefix} `),
  );
  return match ? STACK_ICONS[match] : undefined;
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4 shrink-0"
    >
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.58 9.58 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

const repoButtonClass =
  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-white/[0.03] text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]";

function ProjectHeader({
  project,
  big,
  onFocus,
}: {
  project: Project;
  big?: boolean;
  onFocus?: () => void;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2
          className={
            big
              ? "text-2xl text-[var(--accent)]"
              : "text-lg text-[var(--accent)]"
          }
        >
          {onFocus ? (
            <button
              type="button"
              onClick={onFocus}
              className="text-left transition-opacity hover:opacity-80"
            >
              {project.name}
            </button>
          ) : (
            project.name
          )}
        </h2>
        {project.badge && (
          <span className={`text-xs ${BADGE_COLOR[project.badge.tone]}`}>
            {project.badge.text}
          </span>
        )}
      </div>
      {project.period && (
        <p className="text-xs text-[var(--muted)]">{project.period}</p>
      )}
    </div>
  );
}

function ProjectFooter({
  project,
  onFocus,
}: {
  project: Project;
  onFocus?: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
      <ul className="flex flex-wrap items-center gap-1.5">
        {project.stack.map((tech) => {
          const icon = getStackIcon(tech);
          return (
            <li
              key={tech}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--wall)]/70 px-2 py-0.5 text-xs text-[var(--muted)]"
            >
              {icon && (
                <Image
                  src={icon}
                  alt=""
                  width={14}
                  height={14}
                  className="h-3.5 w-3.5 shrink-0"
                />
              )}
              <span>{tech}</span>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center gap-2">
        {onFocus && (
          <button
            type="button"
            onClick={onFocus}
            aria-label={`Ver detalle de ${project.name}`}
            title="Ver detalle"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--accent)]/45 bg-[var(--accent)]/10 text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]/20"
          >
            <Maximize2 aria-hidden="true" className="h-4 w-4" />
          </button>
        )}
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          aria-label={`Ver repositorio de ${project.name} en GitHub`}
          title={`Ver ${project.name} en GitHub`}
          className={repoButtonClass}
        >
          <GitHubIcon />
        </a>
      </div>
    </div>
  );
}

function Preview({ project }: { project: Project }) {
  if (project.video) {
    return (
      <video
        key={project.video}
        controls
        playsInline
        preload="metadata"
        poster={project.image}
        aria-label={project.imageAlt ?? project.name}
        className="max-h-[420px] w-full rounded-lg border border-[var(--border)] bg-[var(--wall)]"
      >
        <source src={project.video} type="video/mp4" />
      </video>
    );
  }
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={project.imageAlt ?? project.name}
        width={1200}
        height={675}
        className="h-auto w-full rounded-lg border border-[var(--border)]"
      />
    );
  }
  // Sin captura todavía: espacio reservado
  return (
    <div className="flex min-h-[200px] flex-1 items-center justify-center rounded-lg border border-dashed border-[var(--border)] bg-[var(--wall)] p-4 text-center text-[13px] text-[var(--muted)]">
      [CAPTURA: {project.imageAlt ?? project.name}]
    </div>
  );
}

function Thumbnail({
  project,
  onFocus,
}: {
  project: Project;
  onFocus: () => void;
}) {
  if (!project.image) return null;
  return (
    <button
      type="button"
      onClick={onFocus}
      aria-label={`Ver demo y detalle de ${project.name}`}
      className="group relative my-1 block w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--wall)] text-left"
    >
      <Image
        src={project.image}
        alt={project.imageAlt ?? project.name}
        width={640}
        height={360}
        className="aspect-video max-h-[120px] w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
      />
      {project.video && (
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2 rounded border border-[var(--border)] bg-[var(--wall)]/85 px-2 py-0.5 text-[11px] text-[var(--fg)]"
        >
          ▶ demo
        </span>
      )}
    </button>
  );
}

export function Projects({ goTo }: WorkspaceProps) {
  const activeSlug = useSyncExternalStore(
    subscribeHash,
    getProjectSlugSnapshot,
    getServerProjectSlugSnapshot,
  );

  const featured =
    projects.find((project) => project.slug === activeSlug) ?? projects[0];
  if (!featured) return null;

  const others = projects.filter((project) => project.slug !== featured.slug);
  const focusProject = (slug: string) => goTo(WORKSPACE_IDS.PROJECTS, slug);

  return (
    <>
      <h1 className="sr-only">Proyectos</h1>
      <Window
        title={`Proyecto destacado: ${featured.name}`}
        active
        className="flex min-w-0 flex-[3_1_300px] flex-col gap-3 self-start md:flex-[3_1_520px]"
      >
        <Preview project={featured} />
        <ProjectHeader project={featured} big />
        <p className="font-sans text-[15px] leading-relaxed">
          {featured.description}
        </p>
        {featured.details && featured.details.length > 0 && (
          <dl className="flex flex-col gap-2 border-t border-[var(--border)] pt-3 text-sm">
            {featured.details.map((item) => (
              <div key={item.label} className="flex flex-wrap gap-x-2">
                <dt className="shrink-0 font-mono text-xs leading-6 text-[var(--accent)]">
                  {item.label}:
                </dt>
                <dd className="min-w-0 flex-1 font-sans text-[var(--fg)]">
                  <p>{item.text}</p>
                  {item.items && item.items.length > 0 && (
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[var(--fg)]">
                      {item.items.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <ProjectFooter project={featured} />
      </Window>

      <div className="flex min-w-0 flex-[2_1_280px] flex-col gap-2.5 md:flex-[2_1_360px]">
        {others.map((project) => (
          <Window
            key={project.slug}
            title={project.name}
            className="flex flex-1 flex-col gap-2"
          >
            <ProjectHeader
              project={project}
              onFocus={() => focusProject(project.slug)}
            />
            <p className="line-clamp-2 font-sans text-sm text-[var(--fg)]">
              {project.description}
            </p>
            <Thumbnail
              project={project}
              onFocus={() => focusProject(project.slug)}
            />
            <ProjectFooter
              project={project}
              onFocus={() => focusProject(project.slug)}
            />
          </Window>
        ))}
      </div>

      <Window title="Hackatón · experiencia complementaria" className="flex flex-[1_1_100%] flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-lg text-[var(--fg)]">
              <span className="text-[var(--accent)]">+</span> {hackathon.event}{" "}
              · <span className="text-[var(--accent)]">{hackathon.name}</span>
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted)]">
              {hackathon.period}
            </p>
          </div>
          <a
            href={hackathon.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ver repositorio de ${hackathon.name} en GitHub`}
            title={`Ver ${hackathon.name} en GitHub`}
            className={repoButtonClass}
          >
            <GitHubIcon />
          </a>
        </div>

        <p className="font-sans text-[15px] leading-relaxed text-[var(--fg)]">
          {hackathon.description}
        </p>

        <p className="text-sm text-[var(--muted)]">{hackathon.context}</p>

        <dl className="border-t border-[var(--border)] pt-3 text-sm">
          <div className="flex flex-wrap gap-x-2">
            <dt className="shrink-0 font-mono text-xs leading-6 text-[var(--accent)]">
              Mi rol:
            </dt>
            <dd className="min-w-0 flex-1 font-sans text-[var(--fg)]">
              {hackathon.role}
            </dd>
          </div>
        </dl>

        <ul className="flex flex-wrap items-center gap-1.5">
          {hackathon.stack.map((tech) => {
            const icon = getStackIcon(tech);
            return (
              <li
                key={tech}
                className="glass-card inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-2 py-0.5 text-xs text-[var(--muted)]"
              >
                {icon && (
                  <Image
                    src={icon}
                    alt=""
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5 shrink-0"
                  />
                )}
                <span>{tech}</span>
              </li>
            );
          })}
        </ul>
      </Window>
    </>
  );
}