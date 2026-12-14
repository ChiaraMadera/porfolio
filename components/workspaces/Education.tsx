import Link from "next/link";
import { Window } from "@/components/desktop/Window";
import { courses, formal } from "@/data/education";
import { Chip } from "@/components/icons/featureIcons";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { getProjectPath, projects } from "@/data/projects";
import { CourseStatusBadge } from "./CourseStatusBadge";

function FinalProject({ slug }: { slug: string }) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) return null;

  return (
    <div className="mt-5 border-t border-[var(--border)] pt-4">
      <p className="text-xs text-[var(--accent)]">Proyecto final</p>
      <p className="mt-1 text-lg font-semibold text-[var(--fg)]">{project.name}</p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {project.highlights.map((item) => (
          <Chip key={item.text} icon={item.icon} highlight={item.highlight}>
            {item.text}
          </Chip>
        ))}
      </ul>
      <Link
        href={getProjectPath(project.slug)}
        prefetch
        className="mt-3 inline-flex min-h-8 items-center rounded-md border border-[var(--accent)]/45 bg-[var(--accent)]/10 px-3 text-xs text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]/20"
      >
        Ver proyecto →
      </Link>
    </div>
  );
}

export function Education() {
  return (
    <>
      <h1 className="sr-only">Formación y cursos</h1>
      <Window
        title="Formación"
        active
        className="flex min-w-0 flex-[3_1_300px] flex-col md:flex-[3_1_520px]"
      >
        <ul className="flex flex-col gap-6 py-2 sm:py-4">
          {formal.map((item) => (
            <li
              key={item.title}
              className="border-l-4 border-[var(--accent)] pl-5 sm:pl-6"
            >
              <p className="flex flex-wrap items-baseline gap-x-3 text-sm font-semibold tracking-wide text-[var(--accent)] sm:text-base">
                {item.year}
                {item.status && (
                  <span className="text-xs font-medium tracking-normal text-[var(--green)] sm:text-sm">
                    ✓ {item.status}
                  </span>
                )}
              </p>
              <h2 className="mt-2 text-2xl font-semibold leading-tight text-[var(--fg)] sm:text-4xl">
                {item.title}
              </h2>
              <p className="mt-3 font-sans text-base text-[var(--muted)] sm:text-lg">
                {item.place}
                {item.location ? ` · ${item.location}` : ""}
              </p>
              {item.finalProject && <FinalProject slug={item.finalProject} />}
            </li>
          ))}
        </ul>
      </Window>

      <Window
        title="Cursos"
        className="flex min-w-0 flex-[2_1_280px] flex-col md:flex-[2_1_340px]"
      >
        <ul className="flex flex-col gap-2.5 py-2 sm:py-4">
          {courses.map((course) => (
            <li
              key={`${course.title}-${course.provider ?? ""}`}
              className="rounded-lg border border-[var(--border)] bg-[var(--wall)] px-3.5 py-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-[var(--fg)]">{course.title}</p>
                <CourseStatusBadge course={course} />
              </div>
              {course.provider && (
                <p className="mt-0.5 font-sans text-xs text-[var(--muted)]">
                  {course.provider}
                </p>
              )}
              {(course.duration || course.topics) && (
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {course.duration && <Chip icon="clock">{course.duration}</Chip>}
                  {course.topics?.map((topic) => <Chip key={topic}>{topic}</Chip>)}
                </ul>
              )}
              {course.repo && (
                <a
                  href={course.repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Proyecto final${course.teamProject ? " en equipo" : ""} del curso ${course.title} en GitHub`}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                  {course.teamProject ? "Proyecto final en equipo ↗" : "Proyecto final ↗"}
                </a>
              )}
              {course.certificate && (
                <a
                  href={course.certificate}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Ver certificado de ${course.title}${course.provider ? ` (${course.provider})` : ""}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  Ver certificado ↗
                </a>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-auto border-t border-[var(--border)] pt-3 text-xs text-[var(--muted)]">
          Certificados disponibles a pedido.
        </p>
      </Window>
    </>
  );
}
