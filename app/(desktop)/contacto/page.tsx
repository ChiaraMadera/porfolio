import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/site";
import { Contact } from "@/components/workspaces/Contact";

export const metadata = pageMetadata({
  title: "Contacto",
  description: `Contacto: email, LinkedIn, GitHub y CV. ${profile.modality}.`,
  path: "/contacto",
});

export default function ContactPage() {
  return <Contact />;
}
