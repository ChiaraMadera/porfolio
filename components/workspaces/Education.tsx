import { Window } from "@/components/desktop/Window";
import { courses, formal } from "@/data/education";

export function Education() {
  return (
    <>
      <h1 className="sr-only">Formación y cursos</h1>
      <Window
        title="cat formacion.txt"
        active
        className="flex min-w-0 flex-[3_1_300px] flex-col md:flex-[3_1_520px]"
      >
        <ul className="flex flex-col gap-6 py-2 sm:py-4">
          {formal.map((item) => (
            <li
              key={item.title}
              className="border-l-4 border-[var(--accent)] pl-5 sm:pl-6"
            >
              <p className="text-sm font-semibold tracking-wide text-[var(--accent)] sm:text-base">
                {item.year}
              </p>
              <h2 className="mt-2 text-2xl font-semibold leading-tight text-[var(--fg)] sm:text-4xl">
                {item.title}
              </h2>
              <p className="mt-3 font-sans text-base text-[var(--muted)] sm:text-lg">
                {item.place}
                {item.location ? ` · ${item.location}` : ""}
              </p>
            </li>
          ))}
        </ul>
      </Window>

      <Window
        title="ls ~/cursos"
        className="flex min-w-0 flex-[2_1_280px] flex-col md:flex-[2_1_340px]"
      >
        <ul className="flex flex-col gap-2.5 py-2 sm:py-4">
          {courses.map((course) => {
            const isDone = course.status === "done";
            return (
              <li
                key={`${course.title}-${course.provider ?? ""}`}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--wall)] px-3.5 py-2.5"
              >
                <div>
                  <p className="text-sm font-medium text-[var(--fg)]">
                    {course.title}
                  </p>
                  {(course.provider || course.note) && (
                    <p className="mt-0.5 text-xs text-[var(--muted)]">
                      {[course.provider, course.note].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2.5 text-xs">
                  <span
                    className={
                      isDone ? "text-[var(--green)]" : "text-[var(--yellow)]"
                    }
                  >
                    {isDone ? "✓ completado" : "● en curso"}
                  </span>
                  <span className="text-[var(--muted)]">{course.year}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </Window>
    </>
  );
}
