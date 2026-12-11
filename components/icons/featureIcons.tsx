import type { ReactNode } from "react";
import {
  Accessibility,
  Bot,
  Briefcase,
  CircleDot,
  Clock,
  Folder,
  GraduationCap,
  House,
  Languages,
  Layers,
  MapPin,
  RefreshCw,
  Repeat,
  Server,
  ShieldCheck,
  Target,
  Timer,
  User,
  Users,
  WifiOff,
  type LucideIcon,
} from "lucide-react";

// Los datos (data/*.ts) nombran íconos con estas claves, sin importar React
export const ICONS = {
  accessibility: Accessibility,
  bot: Bot,
  briefcase: Briefcase,
  "circle-dot": CircleDot,
  clock: Clock,
  folder: Folder,
  "graduation-cap": GraduationCap,
  house: House,
  languages: Languages,
  layers: Layers,
  "map-pin": MapPin,
  "refresh-cw": RefreshCw,
  repeat: Repeat,
  server: Server,
  "shield-check": ShieldCheck,
  target: Target,
  timer: Timer,
  user: User,
  users: Users,
  "wifi-off": WifiOff,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

/** Ícono decorativo: el texto que lo acompaña (visible o sr-only) es el que se lee */
export function FeatureIcon({
  name,
  className = "h-4 w-4 shrink-0 text-[var(--accent)]",
}: {
  name: IconName;
  className?: string;
}) {
  const Icon = ICONS[name];
  return <Icon aria-hidden="true" className={className} />;
}

/** Etiqueta corta con ícono, ej. "1 h → 5 min" o "Equipo de 4" */
export function Chip({
  icon,
  highlight,
  children,
}: {
  icon?: IconName;
  highlight?: boolean;
  children: ReactNode;
}) {
  return (
    <li className="glass-card inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-2.5 py-0.5 text-xs text-[var(--fg)]">
      {icon && (
        <FeatureIcon
          name={icon}
          className={`h-3.5 w-3.5 shrink-0 ${
            highlight ? "text-[var(--green)]" : "text-[var(--accent)]"
          }`}
        />
      )}
      {children}
    </li>
  );
}
