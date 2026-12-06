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
        <div className="flex flex-1 flex-wrap items-center justify-center gap-10 py-6">
          {coreStack.map((tech) => (
            <TechIcon key={tech.name} tech={tech} size={96} />
          ))}
        </div>
      </Window>

      <Window title="~/stack/también" className="flex flex-[2_1_340px] flex-col">
        <div className="grid grid-cols-3 gap-x-3 gap-y-6 pb-5 pt-2">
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
