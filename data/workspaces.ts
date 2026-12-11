// Los 5 workspaces del escritorio, en orden.
// El número es el que se ve en la Waybar y el atajo de teclado.

export const WORKSPACE_IDS = {
  ABOUT: 1,
  STACK: 2,
  PROJECTS: 3,
  EDUCATION: 4,
  CONTACT: 5,
} as const;

export type WorkspaceId = (typeof WORKSPACE_IDS)[keyof typeof WORKSPACE_IDS];

export type Workspace = {
  id: WorkspaceId;
  slug: string;
  /** Ruta real de la sección */
  path: string;
  label: string;
};

export const workspaces: Workspace[] = [
  { id: WORKSPACE_IDS.ABOUT, slug: "sobre-mi", path: "/", label: "Sobre mí" },
  { id: WORKSPACE_IDS.STACK, slug: "stack", path: "/stack", label: "Stack" },
  { id: WORKSPACE_IDS.PROJECTS, slug: "proyectos", path: "/proyectos", label: "Proyectos" },
  { id: WORKSPACE_IDS.EDUCATION, slug: "formacion", path: "/formacion", label: "Formación" },
  { id: WORKSPACE_IDS.CONTACT, slug: "contacto", path: "/contacto", label: "Contacto" },
];

export function isWorkspaceId(n: number): n is WorkspaceId {
  return workspaces.some((w) => w.id === n);
}

export function getWorkspaceBySlug(slug: string): Workspace | undefined {
  return workspaces.find((w) => w.slug === slug);
}

export function getWorkspaceById(id: WorkspaceId): Workspace {
  return workspaces.find((w) => w.id === id) ?? workspaces[0];
}

// "/proyectos/allado" pertenece a Proyectos; cualquier ruta desconocida, a Sobre mí
export function getWorkspaceByPath(pathname: string): Workspace {
  const [, first = ""] = pathname.split("/");
  return workspaces.find((w) => w.path === `/${first}`) ?? workspaces[0];
}
