import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Projects } from "@/components/workspaces/Projects";
import { ProjectsSkeleton } from "@/components/workspaces/ProjectsSkeleton";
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

// El slug es dato de la URL: se lee dentro de Suspense para que Next pueda
// reutilizar la misma cáscara de la ruta en todos los links (navegación instantánea)
export default function ProjectPage({ params }: PageProps<"/proyectos/[slug]">) {
  return (
    <Suspense fallback={<ProjectsSkeleton />}>
      <ProjectFromParams params={params} />
    </Suspense>
  );
}

async function ProjectFromParams({
  params,
}: Pick<PageProps<"/proyectos/[slug]">, "params">) {
  const { slug } = await params;
  if (!projects.some((project) => project.slug === slug)) notFound();
  return <Projects slug={slug} />;
}
