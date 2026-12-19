import { complementaryProject, projects } from "./projects";

export type Tech = {
  name: string;
  /** Ruta en /public/icons */
  icon?: string;
};

export type CoreTech = {
  name: string;
  /** Ruta en /public/icons */
  icon: string;
  /** Detalle técnico corto */
  detail: string;
  /** Nombres del stack de los proyectos que cuentan como uso, ej. "Java" cuenta "Java 21" */
  uses: string[];
};

export type TechGroup = {
  label: string;
  detail?: string;
  techs: Tech[];
};

export const coreStack: CoreTech[] = [
  {
    name: "Java",
    icon: "/icons/java.svg",
    detail: "Java 21 · POO, arquitectura hexagonal, Maven",
    uses: ["Java"],
  },
  {
    name: "Spring Boot",
    icon: "/icons/spring.svg",
    detail: "APIs REST, Spring Security, JWT, JPA/Hibernate",
    uses: ["Spring Boot"],
  },
  {
    name: "React y Next.js",
    icon: "/icons/react.svg",
    detail: "React 19, Next.js y TypeScript · interfaces responsive y accesibles",
    uses: ["React", "Next.js"],
  },
  {
    name: "PostgreSQL",
    icon: "/icons/postgresql.svg",
    detail: "Modelado relacional, JPQL y migraciones con Flyway",
    uses: ["PostgreSQL"],
  },
  {
    name: "Testing y calidad",
    icon: "/icons/testing.svg",
    detail: "JUnit 5, MockMvc, ArchUnit y Playwright. Auditorías de accesibilidad WCAG 2.2.",
    uses: ["JUnit", "Playwright", "Vitest"],
  },
];

export const techGroups: TechGroup[] = [
  {
    label: "Lenguajes y estilos",
    techs: [
      { name: "TypeScript", icon: "/icons/typescript.svg" },
      { name: "JavaScript", icon: "/icons/javascript.svg" },
      { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg" },
    ],
  },
  {
    // MongoDB: trabajo final de MediaPila (Mongoose). SQLite: La Vitrola (curso FullStack)
    label: "Otras bases de datos",
    techs: [
      { name: "MongoDB", icon: "/icons/mongodb.svg" },
      { name: "SQLite", icon: "/icons/sqlite.svg" },
    ],
  },
  {
    label: "Escritorio e IA local",
    techs: [
      { name: "Swing", icon: "/icons/java.svg" },
      { name: "Ollama", icon: "/icons/ollama.svg" },
    ],
  },
  {
    label: "Herramientas",
    techs: [
      { name: "Postman", icon: "/icons/postman.svg" },
      { name: "Apache POI", icon: "/icons/apache.svg" },
      { name: "Vite", icon: "/icons/vite.svg" },
      { name: "Vitest", icon: "/icons/vitest.svg" },
    ],
  },
];

// Proyectos principales y complementario: de acá sale el "usado en", así nunca se desactualiza
const showcase = [...projects, complementaryProject];

// "Java" cuenta "Java 21" pero no "JavaScript"
function matches(entry: string, name: string): boolean {
  const e = entry.toLowerCase();
  const n = name.toLowerCase();
  return e === n || e.startsWith(`${n} `);
}

/** Nombres de los proyectos que usan alguna de estas tecnologías, en orden */
export function getUsedIn(names: string[]): string[] {
  return showcase
    .filter((item) =>
      item.stack.some((entry) => names.some((name) => matches(entry, name))),
    )
    .map((item) => item.name);
}
