export type FormalEducation = {
  year: string;
  title: string;
  place: string;
  location?: string;
  /** Estado del título, ej. "Recibida · título en trámite" */
  status?: string;
  /** Proyecto final: slug de data/projects.ts (sus chips salen de ahí) */
  finalProject?: string;
};

export type CourseStatus = "done" | "in-progress";

export type Course = {
  title: string;
  provider?: string;
  year: string;
  status: CourseStatus;
  /** Duración, ej. "10 semanas" */
  duration?: string;
  /** Temas principales, cortos: se muestran como chips */
  topics?: string[];
  /** Repo del proyecto final en GitHub */
  repo?: string;
  /** URL del certificado oficial */
  certificate?: string;
  /** El proyecto final se hizo en equipo (el repo puede ser de otra persona) */
  teamProject?: boolean;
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
    finalProject: "allado",
  },
];

export const courses: Course[] = [
  {
    title: "Java",
    provider: "CILSA",
    year: "2026",
    status: "done",
    duration: "10 semanas",
    topics: ["POO", "Colecciones", "Excepciones", "Archivos CSV", "App de consola"],
    repo: "https://github.com/ChiaraMadera/nexo",
  },
  {
    title: "FullStack",
    provider: "CILSA",
    year: "2026",
    status: "in-progress",
    duration: "16 clases",
    topics: ["Git", "Bootstrap", "Bases de datos", "Node.js + Express", "React", "Agile", "Trabajo final en grupo"],
    repo: "https://github.com/ChiaraMadera/la-vitrola",
    teamProject: true,
  },
  {
    title: "Testing",
    provider: "Fundación PROEM",
    year: "2026",
    status: "in-progress",
    topics: ["Testing manual", "Ciclo de vida", "Scrum", "Casos de prueba", "Reporte de errores"],
    endDate: "2026-12-16",
  },
  {
    title: "Mujeres Programando Futuro",
    provider: "Fundación MediaPila",
    year: "2026",
    status: "done",
    topics: ["HTML", "CSS", "JavaScript", "React", "Express", "MongoDB", "Proyectos aplicados"],
    repo: "https://github.com/LourdesGrandotti/TicketAppReact",
    teamProject: true,
  },
  {
    title: "Inglés C1 Avanzado",
    provider: "EF SET",
    year: "2026",
    status: "done",
    topics: ["CEFR C1 · Avanzado"],
    certificate: "https://cert.efset.org/es/LFhYkJ",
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
