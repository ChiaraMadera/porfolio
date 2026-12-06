import type { WorkspaceId } from "@/data/workspaces";

// Props que reciben todos los workspaces
export type WorkspaceProps = {
  goTo: (id: WorkspaceId, subSlug?: string) => void;
};
