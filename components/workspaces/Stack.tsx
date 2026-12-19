import Image from "next/image";
import { Window } from "@/components/desktop/Window";
import { FeatureIcon } from "@/components/icons/featureIcons";
import { coreStack, getUsedIn, techGroups } from "@/data/stack";

function UsedIn({ names }: { names: string[] }) {
  const usedIn = getUsedIn(names);
  if (usedIn.length === 0) return null;
  return (
    <p className="mt-2.5 flex flex-wrap items-center gap-x-1.5 text-[13px] text-[var(--muted)]">
      <FeatureIcon name="folder" className="h-3.5 w-3.5 shrink-0 text-[var(--muted)]" />
      <span className="sr-only">Usado en</span>
      {usedIn.map((name, i) => (
        <span key={name} className="whitespace-nowrap">
          <span className="text-[var(--accent)]">{name}</span>
          {i < usedIn.length - 1 && (
            <span aria-hidden="true" className="ml-1.5 text-[var(--muted)]">
              ·
            </span>
          )}
        </span>
      ))}
    </p>
  );
}

export function Stack() {
  return (
    <>
      <h1 className="sr-only">Stack tecnológico</h1>
      <Window
        title="Stack principal"
        active
        className="flex min-w-0 flex-[3_1_300px] flex-col md:flex-[3_1_480px]"
      >
        <ul className="flex flex-col divide-y divide-[var(--border)] py-1 sm:py-2">
          {coreStack.map((tech) => (
            <li
              key={tech.name}
              className="flex items-start gap-4 py-5 first:pt-2 last:pb-2 sm:gap-5 sm:py-6"
            >
              {/* alt vacío: el nombre ya está escrito al lado */}
              <Image
                src={tech.icon}
                alt=""
                width={48}
                height={48}
                className="h-11 w-11 shrink-0 sm:h-12 sm:w-12"
              />
              <div className="min-w-0">
                <p className="text-lg font-semibold text-[var(--fg)] sm:text-xl">
                  {tech.name}
                </p>
                <p className="mt-1 font-sans text-sm text-[var(--muted)]">
                  {tech.detail}
                </p>
                <UsedIn names={tech.uses} />
              </div>
            </li>
          ))}
        </ul>
      </Window>

      <Window
        title="También trabajé con"
        className="flex min-w-0 flex-[2_1_280px] flex-col md:flex-[2_1_340px]"
      >
        <div className="flex flex-col divide-y divide-[var(--border)]">
          {techGroups.map((group) => (
            <section key={group.label} className="py-4 first:pt-1 last:pb-1">
              <h2 className="text-sm font-medium text-[var(--accent)]">
                {group.label}
              </h2>
              {group.detail && (
                <p className="mt-1 font-sans text-[15px] text-[var(--muted)]">
                  {group.detail}
                </p>
              )}
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {group.techs.map((tech) => (
                  <li
                    key={tech.name}
                    className="glass-card inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-2.5 py-1 text-sm text-[var(--fg)]"
                  >
                    {tech.icon && (
                      <Image
                        src={tech.icon}
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4 shrink-0"
                      />
                    )}
                    {tech.name}
                  </li>
                ))}
              </ul>
              <UsedIn names={group.techs.map((tech) => tech.name)} />
            </section>
          ))}
        </div>
      </Window>
    </>
  );
}
