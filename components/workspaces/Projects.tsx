"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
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
  const match = Object.keys(STACK_ICONS).find((prefix) => key.startsWith(prefix));
  return match ? STACK_ICONS[match] : undefined;
}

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
    <div className="flex flex-wrap items-baseline justify-between gap-3">
      <h2
        className={
          big ? "text-2xl text-[var(--accent)]" : "text-lg text-[var(--fg)]"
        }
      >
        {onFocus ? (
          <button
            type="button"
            onClick={onFocus}
            className="text-left transition-colors hover:text-[var(--accent)]"
          >
            {project.name}
          </button>
        ) : (
          project.name
        )}
      </h2>
      {project.badge && (
        <span className={BADGE_COLOR[project.badge.tone]}>
          {project.badge.text}
        </span>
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
    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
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
      <div className="flex items-center gap-4">
        {onFocus && (
          <button
            type="button"
            onClick={onFocus}
            className="text-[var(--accent)] hover:underline"
          >
            → ver detalle
          </button>
        )}
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="text-[var(--blue)] hover:underline"
        >
          → ver repo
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
        className="aspect-video max-h-[160px] w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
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
        title={`~/proyectos/${featured.slug}`}
        active
        className="flex min-w-0 flex-[3_1_300px] flex-col gap-3 md:flex-[3_1_520px]"
      >
        <Preview project={featured} />
        <ProjectHeader project={featured} big />
        <p className="font-sans text-[15px] leading-relaxed">
          {featured.description}
        </p>
        {featured.details && featured.details.length > 0 && (
          <dl className="flex flex-col gap-1.5 border-t border-[var(--border)] pt-3 text-sm">
            {featured.details.map((item) => (
              <div key={item.label} className="flex flex-wrap gap-x-2">
                <dt className="shrink-0 font-mono text-xs leading-6 text-[var(--accent)]">
                  {item.label}:
                </dt>
                <dd className="min-w-0 flex-1 font-sans text-[var(--fg)]">
                  {item.text}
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
            title={`~/proyectos/${project.slug}`}
            className="flex flex-1 flex-col gap-2"
          >
            <ProjectHeader
              project={project}
              onFocus={() => focusProject(project.slug)}
            />
            <p className="font-sans text-sm text-[var(--fg)]">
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

      <Window title="~/hackathons" className="flex-[1_1_100%] py-3!">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span>
            <span className="text-[var(--accent)]">+</span> {hackathon.event} —{" "}
            {hackathon.name}
          </span>
          <a
            href={hackathon.repo}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--blue)] hover:underline"
          >
            → repo y demo
          </a>
        </div>
      </Window>
    </>
  );
}