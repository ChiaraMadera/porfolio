import { DesktopShell } from "@/components/desktop/DesktopShell";

export default function DesktopLayout({ children }: LayoutProps<"/">) {
  return <DesktopShell>{children}</DesktopShell>;
}
