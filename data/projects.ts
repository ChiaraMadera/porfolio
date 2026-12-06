export type ProjectDetail = {
  label: string;
  text: string;
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  /** Puntos técnicos cortos que se muestran en la ventana principal */
  details?: ProjectDetail[];
  stack: string[];
  repo: string;
  /** Texto corto destacado, ej. "218 tests ✓" */
  badge?: { text: string; tone: "green" | "yellow" };
  /** Ruta en /public, ej. "/projects/sura.png". Si hay video, se usa como poster */
  image?: string;
  imageAlt?: string;
  /** Video demo en /public, ej. "/projects/sura.mp4" */
  video?: string;
};

// El primero arranca en la ventana grande del mosaico
export const projects: Project[] = [
  {
    slug: "sura",
    name: "Sura",
    description:
      "Lee planos de AutoCAD (DXF) y genera la descripción técnica de la parcela lista para Word.",
    details: [
      {
        label: "contexto",
        text: "Hecha para uso real en una oficina, reemplazando la redacción manual.",
      },
      {
        label: "entrega",
        text: "Decisiones de diseño documentadas con ADRs y empaquetada con instalador propio.",
      },
    ],
    stack: ["Java 21", "Spring Boot"],
    repo: "https://github.com/ChiaraMadera/sura",
    badge: { text: "● en desarrollo · en uso", tone: "yellow" },
    video: "/projects/sura.mp4",
    image: "/projects/sura-poster.jpg",
    imageAlt: "Sura: plano DXF y descripción generada",
  },
  {
    slug: "allado",
    name: "AlLado",
    description:
      "Plataforma que conecta vecinos con profesionales de su zona.",
    details: [
      {
        label: "equipo",
        text: "Proyecto de un año trabajado en equipo por sprints con Scrum.",
      },
      {
        label: "calidad",
        text: "Lógica de negocio y endpoints cubiertos con pruebas automatizadas.",
      },
    ],
    stack: ["Spring Boot", "PostgreSQL"],
    repo: "https://github.com/ChiaraMadera/Proyecto_AlLado",
    badge: { text: "218 tests ✓", tone: "green" },
    video: "/projects/allado.mp4",
    image: "/projects/allado-poster.jpg",
    imageAlt: "Demo de AlLado: flujo del vecino",
  },
  {
    slug: "agentes-ia",
    name: "agentes-ia",
    description:
      "App de escritorio para ejecutar agentes de IA locales con Ollama.",
    details: [
      {
        label: "flujo",
        text: "Respuestas en streaming, cancelación en vuelo y reintentos sin APIs externas.",
      },
      {
        label: "testing",
        text: "Comportamiento del cliente y manejo de errores verificados con tests unitarios.",
      },
    ],
    stack: ["Java 21", "Swing", "JUnit 5"],
    repo: "https://github.com/ChiaraMadera/agentes-ia",
    video: "/projects/agentes-ia.mp4",
    image: "/projects/agentes-ia-poster.jpg",
    imageAlt: "Demo de agentes-ia corriendo localmente con Ollama",
  },
];

export const hackathon = {
  event: "Hackathon 30X · reto Belo «Banca agéntica»",
  name: "Evolutronia",
  repo: "https://github.com/aimcfly/evolutronia",
};
