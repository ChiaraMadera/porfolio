import type { IconName } from "@/components/icons/featureIcons";

export type ProjectDetail = {
  label: string;
  icon: IconName;
  text: string;
  items?: string[];
};

export type Project = {
  slug: string;
  name: string;
  period?: string;
  /** Texto completo: lo usa la descripción para Google */
  description: string;
  /** Una línea para mostrar en pantalla */
  summary: string;
  /** Datos clave como chips con ícono; highlight los marca en verde */
  highlights: { icon: IconName; text: string; highlight?: boolean }[];
  /** Puntos técnicos cortos que se muestran en la ventana principal */
  details?: ProjectDetail[];
  stack: string[];
  repo: string;
  /** URL del sitio desplegado en vivo, si tiene deploy público */
  demo?: string;
  /** Texto corto destacado, ej. "200+ tests ✓" */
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
    period: "dic. 2026",
    description:
      "Lee planos de AutoCAD (DWG y DXF) y genera la descripción técnica de la parcela, lista para Word. Reemplaza la redacción manual en el Estudio Agrimensura Ing. De Angelis (Río Tercero, Córdoba): lo que llevaba 1 hora ahora toma 5 minutos. Hoy lo usan y se sigue ampliando según sus pedidos.",
    summary:
      "Lee planos de AutoCAD y genera la descripción técnica de la parcela, lista para Word.",
    highlights: [
      { icon: "timer", text: "1 h → 5 min", highlight: true },
      { icon: "user", text: "Freelance, de punta a punta" },
      { icon: "clock", text: "Hecho en 2 semanas" },
      { icon: "layers", text: "Arquitectura hexagonal" },
      { icon: "shield-check", text: "JUnit 5 · ArchUnit · 9 ADR" },
      { icon: "wifi-off", text: "Funciona sin internet" },
      { icon: "map-pin", text: "En uso en Río Tercero" },
    ],
    details: [
      {
        label: "Mi rol",
        icon: "user",
        text: "Trabajo freelance de punta a punta, hecho en 2 semanas: relevé el problema con el estudio, definí requisitos y reglas de negocio, diseñé la arquitectura y desarrollé backend, frontend, pruebas e instalador.",
      },
      {
        label: "Calidad",
        icon: "shield-check",
        text: "Arquitectura hexagonal, pruebas con JUnit 5 y ArchUnit, 9 ADR. Funciona sin internet, no almacena los planos y se instala en Windows sin permisos de administrador.",
      },
    ],
    stack: ["Java 21", "Spring Boot", "Apache POI", "JavaScript", "JUnit 5"],
    repo: "https://github.com/ChiaraMadera/sura",
    badge: { text: "● freelance · en uso", tone: "green" },
    video: "/projects/sura.mp4",
    image: "/projects/sura-poster.jpg",
    imageAlt: "Sura: plano DXF y descripción generada",
  },
  {
    slug: "la-vitrola",
    name: "La Vitrola",
    period: "dic. 2026 · proyecto final del curso FullStack (CILSA)",
    description:
      "Tienda virtual de discos de vinilo (vintage y nuevos): catálogo con búsqueda y filtros, carrito con control de stock y checkout por pasos con comprobante imprimible. Proyecto final del curso FullStack de CILSA, en equipo de 3.",
    summary:
      "Tienda online de vinilos: catálogo, carrito con control de stock y checkout por pasos.",
    highlights: [
      { icon: "users", text: "Equipo de 3" },
      { icon: "layers", text: "React 19 + Express + SQLite" },
      { icon: "accessibility", text: "Accesibilidad WCAG AA", highlight: true },
      { icon: "server", text: "API REST con Swagger" },
      { icon: "shield-check", text: "Tests de integración" },
    ],
    details: [
      {
        label: "Mi rol",
        icon: "user",
        text: "Me encargué del frontend del carrito y del checkout por pasos (envío, pago, confirmación y comprobante) y de la integración con la API. También sumé cupones validados en el servidor, paginación del catálogo, historial de pedidos con documentación Swagger y tests de integración.",
      },
      {
        label: "Calidad",
        icon: "shield-check",
        text: "Accesibilidad WCAG AA (skip link, foco visible, contraste y formularios), SEO con JSON-LD, code splitting con React.lazy y tests de integración con node:test.",
      },
    ],
    stack: ["React 19", "Vite", "Node.js", "Express", "SQLite"],
    repo: "https://github.com/ChiaraMadera/la-vitrola",
    demo: "https://la-vitrola.netlify.app/",
    video: "/projects/la-vitrola.mp4",
    image: "/projects/la-vitrola-poster.jpg",
    imageAlt: "Demo de La Vitrola: catálogo, carrito y checkout por pasos",
  },
  {
    slug: "allado",
    name: "AlLado",
    period: "2026 · proyecto académico anual",
    description:
      "Plataforma que conecta a vecinos con profesionales de su zona: quien necesita resolver una tarea publica la necesidad y el sistema avisa a los trabajadores que coinciden.",
    summary:
      "Conecta a vecinos con profesionales de su zona según la tarea que necesitan resolver.",
    highlights: [
      { icon: "users", text: "Equipo de 4" },
      { icon: "repeat", text: "8 sprints con Scrum" },
      { icon: "shield-check", text: "200+ tests", highlight: true },
      { icon: "accessibility", text: "WCAG 2.2" },
    ],
    details: [
      {
        label: "Mi rol",
        icon: "user",
        text: "Proyecto en equipo de 4, en 8 sprints con Scrum. Participé en backend, frontend, seguridad y pruebas (Full Stack y QA).",
      },
      {
        label: "Calidad",
        icon: "shield-check",
        text: "Más de 200 pruebas automáticas en backend (JUnit y MockMvc), pruebas E2E con Playwright, colección de Postman para la API y auditorías de accesibilidad WCAG 2.2.",
      },
    ],
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Next.js", "JUnit 5", "Playwright"],
    repo: "https://github.com/ChiaraMadera/Proyecto_AlLado",
    badge: { text: "200+ tests ✓", tone: "green" },
    video: "/projects/allado.mp4",
    image: "/projects/allado-poster.jpg",
    imageAlt: "Demo de AlLado: flujo del vecino",
  },
  {
    slug: "agentes-ia",
    name: "Agentes-IA",
    period: "oct. 2026 – nov. 2026",
    description:
      "App de escritorio en Java que ejecuta agentes de IA con un modelo local (Ollama): un generador de código y un traductor de textos al español. Nació en el Taller de Agentes de IA de la UPC y la extendí a partir del proyecto base.",
    summary:
      "App de escritorio en Java que ejecuta agentes de IA con un modelo local (Ollama).",
    highlights: [
      { icon: "bot", text: "IA local con Ollama" },
      { icon: "refresh-cw", text: "Reintentos y streaming" },
      { icon: "layers", text: "Agentes extensibles" },
      { icon: "shield-check", text: "JUnit 5" },
    ],
    details: [
      {
        label: "Mi rol",
        icon: "user",
        text: "A partir del código del taller, hice:",
        items: [
          "Un cliente robusto para el modelo, con validación de respuestas, timeouts, errores propios, reintentos acotados y respuestas en streaming con cancelación.",
          "Un registro de agentes (AgentType) para sumar agentes nuevos sin tocar el resto.",
          "Una interfaz Swing renovada con FlatLaf y exportación de resultados.",
          "Una suite de pruebas con JUnit 5 y documentación de arquitectura y decisiones de diseño.",
        ],
      },
    ],
    stack: ["Java 21", "Swing", "Ollama", "JUnit 5"],
    repo: "https://github.com/ChiaraMadera/agentes-ia",
    video: "/projects/agentes-ia.mp4",
    image: "/projects/agentes-ia-poster.jpg",
    imageAlt: "Demo de Agentes-IA corriendo localmente con Ollama",
  },
];

export const complementaryProject = {
  name: "Linux For Noobs",
  period: "2026 · migrada a React + TypeScript",
  description:
    "Landing informativa pensada para acercar Linux a personas que vienen de Windows o macOS: definición, ventajas, comparativa de distribuciones y entornos de escritorio.",
  context:
    "Nació en Mujeres Programando Futuro (relevamiento + diseño en Figma) y la migré de HTML/Bootstrap a React 19, TypeScript y Tailwind CSS 4.",
  role: "Diseño en Figma, arquitectura de contenido desacoplada en TypeScript, accesibilidad WCAG AA/AAA (skip link, foco, contraste y prefers-reduced-motion), pruebas con Vitest + React Testing Library y deploy en Netlify.",
  stack: ["React 19", "TypeScript", "Tailwind CSS", "Vite", "Vitest"],
  repo: "https://github.com/ChiaraMadera/linuxfornoobs",
  demo: "https://linuxfornoobs.netlify.app/",
  image: "/projects/linuxfornoobs-preview.jpg",
  imageAlt: "Vista previa de Linux For Noobs: portada y sección ¿Qué es Linux?",
};

/** El primer proyecto es el destacado por defecto y vive en /proyectos */
export function getProjectPath(slug: string): string {
  return slug === projects[0]?.slug ? "/proyectos" : `/proyectos/${slug}`;
}
