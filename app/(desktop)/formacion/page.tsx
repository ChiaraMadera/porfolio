import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/site";
import { Education } from "@/components/workspaces/Education";

export const metadata = pageMetadata({
  title: "Formación",
  description: `${profile.degree}. Cursos y formación complementaria.`,
  path: "/formacion",
});

export default function EducationPage() {
  return <Education />;
}
