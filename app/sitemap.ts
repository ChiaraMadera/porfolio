import type { MetadataRoute } from "next";
import { getProjectPath, projects } from "@/data/projects";
import { workspaces } from "@/data/workspaces";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // El proyecto destacado por defecto ya es /proyectos: no se repite
  const projectPaths = projects
    .map((project) => getProjectPath(project.slug))
    .filter((path) => path !== "/proyectos");

  return [...workspaces.map((w) => w.path), ...projectPaths].map((path) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
