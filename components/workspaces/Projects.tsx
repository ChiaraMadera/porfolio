import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Maximize2 } from "lucide-react";
import { Window } from "@/components/desktop/Window";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { Chip, FeatureIcon } from "@/components/icons/featureIcons";
import {
  complementaryProject,
  getProjectPath,
  projects,
  type Project,
} from "@/data/projects";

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
  mongodb: "/icons/mongodb.svg",
  sqlite: "/icons/sqlite.svg",
  swing: "/icons/java.svg",
  ollama: "/icons/ollama.svg",
  "apache poi": "/icons/apache.svg",
  vite: "/icons/vite.svg",
  vitest: "/icons/vitest.svg",
};

function getStackIcon(tech: string): string | undefined {
  const key = tech.toLowerCase();
  if (STACK_ICONS[key]) return STACK_ICONS[key];
  const match = Object.keys(STACK_ICONS).find((prefix) =>
    key.startsWith(`${prefix} `),
  );
  return match ? STACK_ICONS[match] : undefined;
}

const repoButtonClass =
  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-white/[0.03] text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]";

function ProjectHeader({
  project,
  big,
  linked,
}: {
  project: Project;
  big?: boolean;
  /** Si el nombre lleva al detalle del proyecto */
  linked?: boolean;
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
          {linked ? (
            <Link
              href={getProjectPath(project.slug)}
              prefetch
              className="text-left transition-opacity hover:opacity-80"
            >
              {project.name}
            </Link>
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
  linked,
}: {
  project: Project;
  linked?: boolean;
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
        {linked && (
          <Link
            href={getProjectPath(project.slug)}
            prefetch
            aria-label={`Ver detalle de ${project.name}`}
            title="Ver detalle"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--accent)]/45 bg-[var(--accent)]/10 text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]/20"
          >
            <Maximize2 aria-hidden="true" className="h-4 w-4" />
          </Link>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            aria-label={`Abrir sitio en vivo de ${project.name}`}
            title={`Abrir ${project.name} en vivo`}
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-[var(--green)]/45 bg-[var(--green)]/10 px-2.5 text-xs font-medium text-[var(--green)] transition-colors hover:border-[var(--green)] hover:bg-[var(--green)]/20"
          >
            <span>Demo</span>
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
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
        className="aspect-video max-h-[420px] w-full rounded-lg border border-[var(--border)] bg-[var(--wall)]"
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
  // Sin video ni imagen no se muestra vista previa
  return null;
}

function Thumbnail({ project }: { project: Project }) {
  if (!project.image) return null;
  return (
    <Link
      href={getProjectPath(project.slug)}
      prefetch
      aria-label={`Ver demo y detalle de ${project.name}`}
      className="group relative my-1 block w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--wall)] text-left"
    >
      <Image
        src={project.image}
        alt={project.imageAlt ?? project.name}
        width={640}
        height={360}
        className="aspect-video w-full object-cover opacity-85 transition-opacity group-hover:opacity-100 md:max-h-[120px]"
      />
      {project.video && (
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2 rounded border border-[var(--border)] bg-[var(--wall)]/85 px-2 py-0.5 text-[11px] text-[var(--fg)]"
        >
          ▶ demo
        </span>
      )}
    </Link>
  );
}

/** Sin slug muestra destacado el primer proyecto */
export function Projects({ slug }: { slug?: string }) {
  const featured =
    projects.find((project) => project.slug === slug) ?? projects[0];
  if (!featured) return null;

  const others = projects.filter((project) => project.slug !== featured.slug);

  return (
    <>
      <h1 className="sr-only">Proyectos</h1>
      <div className="grid w-full min-w-0 grid-cols-1 gap-2.5 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:grid-rows-[auto_1fr]">
        <Window
          title="Proyecto destacado"
          ariaLabel={`Proyecto destacado: ${featured.name}`}
          active
          className="flex flex-col gap-3 md:col-start-1 md:row-start-1"
        >
        <Preview project={featured} />
        <ProjectHeader project={featured} big />
        <p className="font-sans text-[15px] leading-relaxed">
          {featured.summary}
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {featured.highlights.map((item) => (
            <Chip key={item.text} icon={item.icon} highlight={item.highlight}>
              {item.text}
            </Chip>
          ))}
        </ul>
        {featured.details && featured.details.length > 0 && (
          <details className="group border-t border-[var(--border)] pt-3 text-sm">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-xs text-[var(--muted)] transition-colors hover:text-[var(--accent)] [&::-webkit-details-marker]:hidden">
              <ChevronDown
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform group-open:rotate-180"
              />
              Ver más
            </summary>
            <dl className="mt-3 flex flex-col gap-2">
              {featured.details.map((item) => (
                <div key={item.label} className="flex gap-x-2.5">
                  <dt className="mt-1 shrink-0">
                    <FeatureIcon name={item.icon} />
                    <span className="sr-only">{item.label}</span>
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
          </details>
        )}
        <ProjectFooter project={featured} />
      </Window>

      <div className="flex min-w-0 flex-col gap-2.5 md:col-start-2 md:row-span-2 md:row-start-1">
        {others.map((project) => (
          <Window
            key={project.slug}
            title="Proyecto"
            ariaLabel={project.name}
            className="flex flex-1 flex-col gap-2"
          >
            <ProjectHeader project={project} linked />
            <p className="line-clamp-2 font-sans text-sm text-[var(--fg)]">
              {project.summary}
            </p>
            <Thumbnail project={project} />
            <ProjectFooter project={project} linked />
          </Window>
        ))}
      </div>

      <Window
        title="Proyecto complementario · landing"
        className="flex flex-col gap-3 md:col-start-1 md:row-start-2"
      >
        <div>
          <h2 className="text-lg text-[var(--accent)]">
            {complementaryProject.name}
          </h2>
          <p className="mt-0.5 text-xs text-[var(--muted)]">
            {complementaryProject.period}
          </p>
        </div>

        {complementaryProject.image && (
          <a
            href={complementaryProject.demo ?? complementaryProject.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={`Abrir vista previa en vivo de ${complementaryProject.name}`}
            className="group block overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--wall)]"
          >
            <Image
              src={complementaryProject.image}
              alt={complementaryProject.imageAlt ?? complementaryProject.name}
              width={1200}
              height={750}
              className="max-h-[220px] w-full object-cover object-top opacity-90 transition-opacity group-hover:opacity-100"
            />
          </a>
        )}

        <p className="font-sans text-[15px] leading-relaxed text-[var(--fg)]">
          {complementaryProject.description}
        </p>

        <p className="text-sm text-[var(--muted)]">
          {complementaryProject.context}
        </p>

        <dl className="border-t border-[var(--border)] pt-3 text-sm">
          <div className="flex gap-x-2.5">
            <dt className="mt-1 shrink-0">
              <FeatureIcon name="user" />
              <span className="sr-only">Mi rol</span>
            </dt>
            <dd className="min-w-0 flex-1 font-sans text-[var(--fg)]">
              {complementaryProject.role}
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          <ul className="flex flex-wrap items-center gap-1.5">
            {complementaryProject.stack.map((tech) => {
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
          <div className="flex items-center gap-2">
            {complementaryProject.demo && (
              <a
                href={complementaryProject.demo}
                target="_blank"
                rel="noreferrer"
                aria-label={`Abrir sitio en vivo de ${complementaryProject.name}`}
                title={`Abrir ${complementaryProject.name} en vivo`}
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-[var(--green)]/45 bg-[var(--green)]/10 px-2.5 text-xs font-medium text-[var(--green)] transition-colors hover:border-[var(--green)] hover:bg-[var(--green)]/20"
              >
                <span>Demo</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={complementaryProject.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`Ver repositorio de ${complementaryProject.name} en GitHub`}
              title={`Ver ${complementaryProject.name} en GitHub`}
              className={repoButtonClass}
            >
              <GitHubIcon />
            </a>
          </div>
        </div>
      </Window>
      </div>
    </>
  );
}