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
        title="~/stack/principal"
        active
        className="flex flex-[3_1_480px] flex-col"
      >
        <ul className="flex flex-1 flex-col justify-center divide-y divide-[var(--border)]">
          {coreStack.map((tech) => (
            <li
              key={tech.name}
              className="flex items-center gap-5 py-6 first:pt-2 last:pb-2"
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
                  <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
                    {tech.detail}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Window>

      <Window title="~/stack/también" className="flex flex-[2_1_340px] flex-col">
        <div className="grid flex-1 grid-cols-3 content-center gap-x-3 gap-y-6 pb-5 pt-2">
          {moreStack.map((tech) => (
            <TechIcon key={tech.name} tech={tech} size={48} />
          ))}
        </div>
        <p className="mt-auto flex items-center gap-2.5 border-t border-[var(--border)] pt-3.5 text-[13px]">
          <span className="text-[var(--yellow)]">aprendiendo →</span>
          <Image src={learning.tech.icon} alt="" width={28} height={28} />
          <span className="text-[var(--muted)]">
            {learning.tech.name} — {learning.note}
          </span>
        </p>
      </Window>
    </>
  );
}
