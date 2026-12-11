import { coreStack, techGroups } from "@/data/stack";
import { pageMetadata } from "@/lib/site";
import { Stack } from "@/components/workspaces/Stack";

export const metadata = pageMetadata({
  title: "Stack",
  description: `Stack principal: ${coreStack.map((t) => t.name).join(", ")}. También: ${techGroups.flatMap((g) => g.techs.map((t) => t.name)).join(", ")}.`,
  path: "/stack",
});

export default function StackPage() {
  return <Stack />;
}
