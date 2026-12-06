export type Tech = {
  name: string;
  /** Ruta en /public/icons */
  icon: string;
};

export const coreStack: Tech[] = [
  { name: "Java", icon: "/icons/java.svg" },
  { name: "Spring Boot", icon: "/icons/spring.svg" },
  { name: "PostgreSQL", icon: "/icons/postgresql.svg" },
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
