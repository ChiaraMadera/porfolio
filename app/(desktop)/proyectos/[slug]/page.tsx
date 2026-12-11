import { notFound } from "next/navigation";
import { Projects } from "@/components/workspaces/Projects";
import type { Metadata } from "next";
import { getProjectPath, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  // El destacado por defecto tiene como canónica /proyectos
  return pageMetadata({
    title: project.name,
    description: project.description,
    path: getProjectPath(project.slug),
  });
}

export default async function ProjectPage({
  params,
}: PageProps<"/proyectos/[slug]">) {
  const { slug } = await params;
  if (!projects.some((project) => project.slug === slug)) notFound();
  return <Projects slug={slug} />;
}
