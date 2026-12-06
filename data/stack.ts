export type Tech = {
  name: string;
  /** Ruta en /public/icons */
  icon: string;
  /** Detalle técnico corto para los pilares principales */
  detail?: string;
};

export const coreStack: Tech[] = [
  {
    name: "Java",
    icon: "/icons/java.svg",
    detail: "Java 21 · POO, arquitectura hexagonal, Maven",
  },
  {
    name: "Spring Boot",
    icon: "/icons/spring.svg",
    detail: "APIs REST, Spring Security, JWT, JPA/Hibernate",
  },
  {
    name: "PostgreSQL",
    icon: "/icons/postgresql.svg",
    detail: "Modelado relacional, JPQL y migraciones con Flyway",
  },
];

export const moreStack: Tech[] = [
  { name: "TypeScript", icon: "/icons/typescript.svg" },
  { name: "JavaScript", icon: "/icons/javascript.svg" },
  { name: "React", icon: "/icons/react.svg" },
  { name: "Next.js", icon: "/icons/nextjs.svg" },
  { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg" },
  { name: "JUnit 5", icon: "/icons/junit.svg" },
  { name: "Playwright", icon: "/icons/playwright.svg" },
  { name: "Postman", icon: "/icons/postman.svg" },
  { name: "Git", icon: "/icons/git.svg" },
];

export const learning = {
  tech: { name: ".NET", icon: "/icons/dotnet.svg" } satisfies Tech,
  note: "app propia en desarrollo",
};
