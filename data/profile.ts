import type { IconName } from "@/components/icons/featureIcons";

export const profile = {
  name: "Chiara Madera",
  role: "Fullstack Developer · foco en backend",
  status: "open to work",
  availability: "Disponible · full time",
  seeking: "Junior · Backend o Fullstack",
  location: "Córdoba, Argentina",
  timezone: "UTC−3",
  modality: "Remoto · Híbrido (Córdoba)",
  languages: "Español (nativo) · Inglés (básico)",
  /** Foto cuadrada en /public, idealmente de 400 × 400 px o más */
  photo: "/me-studio.jpg",
  degree: "Téc. en Desarrollo de Software · Universidad Provincial de Córdoba (UPC)",
  degreeShort: "Téc. en Desarrollo de Software · UPC",
  mainStack: "Java · Spring Boot · PostgreSQL",
  /** Cifras destacadas de "Sobre mí": value en grande, text como contexto */
  highlights: [
    { icon: "timer", value: "1 h → 5 min", text: "por plano con Sura, en uso diario" },
    { icon: "shield-check", value: "200+", text: "tests automáticos en AlLado" },
    { icon: "server", text: "Lo que más disfruto: el backend" },
  ] satisfies { icon: IconName; value?: string; text: string }[],
  links: {
    github: "https://github.com/ChiaraMadera",
    githubHandle: "ChiaraMadera",
    linkedin: "https://www.linkedin.com/in/chiara-madera",
    email: "chiaramadera.jd@gmail.com",
    cv: "/Chiara_Madera.pdf",
  },
};