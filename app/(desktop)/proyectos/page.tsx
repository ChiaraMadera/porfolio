import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/site";
import { Projects } from "@/components/workspaces/Projects";

export const metadata = pageMetadata({
  title: "Proyectos",
  description: `Proyectos: ${projects.map((p) => p.name).join(", ")}. Con demo en video y código en GitHub.`,
  path: "/proyectos",
});

export default function ProjectsPage() {
  return <Projects />;
}
