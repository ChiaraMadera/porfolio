import Link from "next/link";
import { Window } from "@/components/desktop/Window";
import { courses, formal, type FormalEducation } from "@/data/education";
import { getProjectPath, projects } from "@/data/projects";
import { CourseStatusBadge } from "./CourseStatusBadge";

function FinalProject({
  finalProject,
}: {
  finalProject: NonNullable<FormalEducation["finalProject"]>;
}) {
  const project = projects.find((p) => p.slug === finalProject.slug);
  if (!project) return null;

  const facts = [
    finalProject.summary,
    project.badge?.text.replace(/\s*✓$/, ""),
    project.stack.join(", "),
  ].filter(Boolean);

  return (
    <div className="mt-5 border-t border-[var(--border)] pt-4">
      <p className="text-xs text-[var(--accent)]">Proyecto final</p>
      <p className="mt-1 text-lg font-semibold text-[var(--fg)]">{project.name}</p>
      <p className="mt-0.5 font-sans text-sm text-[var(--muted)]">
        {facts.join(" · ")}
      </p>
      <Link
        href={getProjectPath(project.slug)}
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
              {item.finalProject && <FinalProject finalProject={item.finalProject} />}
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
              {(course.provider || course.summary) && (
                <p className="mt-0.5 font-sans text-xs text-[var(--muted)]">
                  {[course.provider, course.summary].filter(Boolean).join(" · ")}
                </p>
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
