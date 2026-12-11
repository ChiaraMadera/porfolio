import Image from "next/image";
import { Window } from "@/components/desktop/Window";
import { coreStack, learning, moreStack, type Tech } from "@/data/stack";

function TechIcon({ tech, size }: { tech: Tech; size: number }) {
  return (
    <figure className="flex flex-col items-center gap-2">
      {/* alt vacío: el nombre ya está escrito debajo */}
      <Image src={tech.icon} alt="" width={size} height={size} />
      <figcaption className="text-xs text-[var(--muted)]">{tech.name}</figcaption>
    </figure>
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
              className="flex items-center gap-4 py-5 first:pt-2 last:pb-2 sm:gap-5 sm:py-6"
            >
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
                {tech.detail && (
                  <p className="mt-1 font-sans text-sm text-[var(--muted)]">
                    {tech.detail}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Window>

      <Window
        title="También trabajé con"
        className="flex min-w-0 flex-[2_1_280px] flex-col md:flex-[2_1_340px]"
      >
        <div className="grid grid-cols-3 gap-x-3 gap-y-6 pb-5 pt-2 md:flex-1 md:content-start">
          {moreStack.map((tech) => (
            <TechIcon key={tech.name} tech={tech} size={44} />
          ))}
        </div>
        <p className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-3.5 text-[13px]">
          <span className="text-[var(--yellow)]">aprendiendo →</span>
          <Image src={learning.tech.icon} alt="" width={28} height={28} />
          <span className="font-sans text-[var(--muted)]">
            {learning.tech.name} — {learning.note}
          </span>
        </p>
      </Window>
    </>
  );
}
