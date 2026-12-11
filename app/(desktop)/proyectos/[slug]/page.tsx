import { notFound } from "next/navigation";
import { Projects } from "@/components/workspaces/Projects";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: PageProps<"/proyectos/[slug]">) {
  const { slug } = await params;
  if (!projects.some((project) => project.slug === slug)) notFound();
  return <Projects slug={slug} />;
}
