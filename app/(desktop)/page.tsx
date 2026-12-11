import { pageMetadata } from "@/lib/site";
import { About } from "@/components/workspaces/About";

export const metadata = pageMetadata({ path: "/" });

export default function AboutPage() {
  return <About />;
}
