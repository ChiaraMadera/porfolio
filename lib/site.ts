import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

// Captura del escritorio (1200 × 630) que se ve al compartir cualquier página
const socialImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Chiara Madera — Fullstack Developer con foco en backend",
};

export const siteDescription = `${profile.role} en ${profile.location}. ${profile.mainStack}.`;

type PageMetadataOptions = {
  /** Sin título usa el nombre (página de inicio) */
  title?: string;
  description?: string;
  /** Ruta canónica de la página, ej. "/proyectos" */
  path: string;
};

// Next reemplaza openGraph/twitter enteros por página: por eso se arman completos acá
export function pageMetadata({
  title,
  description = siteDescription,
  path,
}: PageMetadataOptions): Metadata {
  const socialTitle = title
    ? `${title} — ${profile.name}`
    : `${profile.name} — ${profile.role} · ${profile.mainStack}`;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: profile.name,
      locale: "es_AR",
      type: "website",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage],
    },
  };
}
