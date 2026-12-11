"use client";

import { useSyncExternalStore } from "react";
import { formatDate, isCourseDone, type Course } from "@/data/education";

const subscribe = () => () => {};

// El HTML se genera en el build: el estado por fecha se recalcula en el navegador
export function CourseStatusBadge({ course }: { course: Course }) {
  const isDone = useSyncExternalStore(
    subscribe,
    () => isCourseDone(course, Date.now()),
    () => course.status === "done",
  );

  return (
    <div className="flex items-center gap-2.5 text-xs">
      <span className={isDone ? "text-[var(--green)]" : "text-[var(--yellow)]"}>
        {isDone ? "✓ completado" : "● en curso"}
      </span>
      <span className="text-[var(--muted)]">
        {!isDone && course.endDate
          ? `finaliza ${formatDate(course.endDate)}`
          : course.year}
      </span>
    </div>
  );
}
