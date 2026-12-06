export type FormalEducation = {
  year: string;
  title: string;
  place: string;
  location?: string;
};

export type CourseStatus = "done" | "in-progress";

export type Course = {
  title: string;
  provider?: string;
  year: string;
  status: CourseStatus;
  note?: string;
};

export const formal: FormalEducation[] = [
  {
    year: "2024 – 2026",
    title: "Tecnicatura en Desarrollo de Software",
    place: "Universidad Provincial de Córdoba",
    location: "Río Tercero",
  },
];

export const courses: Course[] = [
  {
    title: "Java",
    provider: "CILSA",
    year: "2026",
    status: "done",
  },
  {
    title: "FullStack",
    provider: "CILSA",
    year: "2026",
    status: "in-progress",
  },
  {
    title: "Testing",
    provider: "PROEM",
    year: "2026",
    status: "in-progress",
    note: "finaliza 16 dic",
  },
  {
    title: "Mujeres Programando Futuro",
    provider: "Fundación MediaPila",
    year: "2026",
    status: "done",
  },
];
