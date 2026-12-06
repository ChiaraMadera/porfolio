import { Window } from "@/components/desktop/Window";
import { courses, formal } from "@/data/education";

export function Education() {
  return (
    <>
      <h1 className="sr-only">Formación y cursos</h1>
      <Window
        title="cat formacion.txt"
        active
        className="flex flex-[3_1_520px] flex-col"
      >
        <ul className="flex flex-1 flex-col justify-center gap-6 px-2 py-6 sm:px-4">
          {formal.map((item) => (
            <li
              key={item.title}
              className="border-l-4 border-[var(--accent)] pl-6"
            >
              <p className="text-sm font-semibold tracking-wide text-[var(--accent)] sm:text-base">
                {item.year}
              </p>
              <h2 className="mt-2 text-3xl font-semibold leading-tight text-[var(--fg)] sm:text-4xl">
                {item.title}
              </h2>
              <p className="mt-3 text-base text-[var(--muted)] sm:text-lg">
                {item.place}
                {item.location ? ` · ${item.location}` : ""}
              </p>
            </li>
          ))}
        </ul>
      </Window>

      <Window
        title="ls ~/cursos"
        className="flex flex-[2_1_340px] flex-col"
      >
        <ul className="flex flex-1 flex-col justify-center gap-2.5 py-2">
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
