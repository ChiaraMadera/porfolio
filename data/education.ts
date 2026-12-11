export type FormalEducation = {
  year: string;
  title: string;
  place: string;
  location?: string;
  /** Estado del título, ej. "Recibida · título en trámite" */
  status?: string;
  /** Proyecto final: slug de data/projects.ts y un resumen corto */
  finalProject?: { slug: string; summary: string };
};

export type CourseStatus = "done" | "in-progress";

export type Course = {
  title: string;
  provider?: string;
  year: string;
  status: CourseStatus;
  /** Qué cubrió, en una línea */
  summary?: string;
  /** Fecha de fin (YYYY-MM-DD): desde el día siguiente se muestra como completado */
  endDate?: string;
};

export const formal: FormalEducation[] = [
  {
    year: "2024 – 2026",
    title: "Tecnicatura en Desarrollo de Software",
    place: "Universidad Provincial de Córdoba",
    location: "Río Tercero",
    status: "Recibida · título en trámite",
    finalProject: { slug: "allado", summary: "Equipo de 4 · 8 sprints con Scrum" },
  },
];

export const courses: Course[] = [
  {
    title: "Java",
    provider: "CILSA",
    year: "2026",
    status: "done",
    summary:
      "10 semanas · POO, colecciones, excepciones y archivos CSV · proyecto integrador: app de consola",
  },
  {
    title: "FullStack",
    provider: "CILSA",
    year: "2026",
    status: "in-progress",
    summary:
      "16 clases · Git, Bootstrap, bases de datos, Node.js con Express y React · metodologías ágiles · trabajo final en grupo",
  },
  {
    title: "Testing",
    provider: "Fundación PROEM",
    year: "2026",
    status: "in-progress",
    summary:
      "Testing manual · ciclo de vida del software y Scrum · planificación y diseño de casos de prueba, reporte de errores",
    endDate: "2026-12-16",
  },
  {
    title: "Mujeres Programando Futuro",
    provider: "Fundación MediaPila",
    year: "2026",
    status: "done",
    summary: "Bases del front-end: HTML, CSS y JavaScript · proyectos aplicados en cada etapa",
  },
];

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/** "2026-12-16" → "16 dic 2026" */
export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

/** Completado si ya pasó el día de fin (hora de Argentina) */
export function isCourseDone(course: Course, now: number): boolean {
  if (!course.endDate) return course.status === "done";
  return now > new Date(`${course.endDate}T23:59:59-03:00`).getTime();
}
