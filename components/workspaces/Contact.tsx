"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, FileDown, Mail } from "lucide-react";
import { Window } from "@/components/desktop/Window";
import { profile } from "@/data/profile";

const cardStyle =
  "glass-card flex items-center gap-3.5 rounded-lg border border-[var(--border)] px-4 py-4 text-[var(--fg)] transition-colors hover:border-[var(--accent)]";

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5 shrink-0 text-[var(--accent)]"
    >
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.58 9.58 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5 shrink-0 text-[var(--accent)]"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Si el navegador bloquea clipboard, el enlace mailto sigue disponible
    }
  }

  const availability: { label: string; value: string; highlight?: boolean }[] = [
    { label: "estado", value: `● ${profile.status}`, highlight: true },
    { label: "modalidad", value: profile.modality },
    { label: "idiomas", value: profile.languages },
    { label: "zona horaria", value: `${profile.location} (${profile.timezone})` },
  ];

  return (
    <>
      <Window
        title="Contacto"
        active
        className="flex min-w-0 flex-[3_1_300px] flex-col md:flex-[3_1_480px]"
      >
        <div className="flex flex-col gap-6 py-2 sm:py-4">
          <div>
            <h1 className="text-3xl font-semibold text-[var(--fg)] sm:text-4xl">
              ¿Hablamos?
            </h1>
            <p className="mt-2 font-sans text-[15px] leading-relaxed text-[var(--muted)]">
              Si tenés una propuesta, una consulta o querés charlar sobre un
              proyecto, escribime por el canal que prefieras.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <li className={`${cardStyle} justify-between`}>
              <a
                href={`mailto:${profile.links.email}`}
                aria-label={`Enviar email a ${profile.links.email}`}
                title="Email"
                className="flex min-w-0 flex-1 items-center gap-3.5"
              >
                <Mail
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[var(--accent)]"
                />
                <span className="truncate text-sm text-[var(--fg)]">
                  {profile.links.email}
                </span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copiar dirección de email"
                className={`inline-flex h-7 shrink-0 items-center gap-1 rounded border px-2 text-xs transition-colors ${
                  copied
                    ? "border-[var(--green)] text-[var(--green)]"
                    : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--fg)]"
                }`}
              >
                {copied ? (
                  <>
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>copiado</span>
                  </>
                ) : (
                  <>
                    <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>copiar</span>
                  </>
                )}
              </button>
              {/* Fuera del botón: si no, su aria-label tapa el aviso y nunca se anuncia */}
              <span role="status" aria-live="polite" className="sr-only">
                {copied ? "Email copiado" : ""}
              </span>
            </li>

            <li>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Perfil de LinkedIn"
                title="LinkedIn"
                className={cardStyle}
              >
                <LinkedInIcon />
                <span className="text-sm text-[var(--fg)]">LinkedIn</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-auto h-4 w-4 text-[var(--muted)]"
                />
              </a>
            </li>

            <li>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`GitHub: ${profile.links.githubHandle}`}
                title="GitHub"
                className={cardStyle}
              >
                <GitHubIcon />
                <span className="truncate text-sm text-[var(--fg)]">
                  {profile.links.githubHandle}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-auto h-4 w-4 text-[var(--muted)]"
                />
              </a>
            </li>

            <li>
              <a
                href={profile.links.cv}
                download
                aria-label="Descargar CV en PDF"
                title="Descargar CV"
                className={cardStyle}
              >
                <FileDown
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[var(--accent)]"
                />
                <span className="text-sm text-[var(--fg)]">
                  Chiara_Madera.pdf
                </span>
                <Download
                  aria-hidden="true"
                  className="ml-auto h-4 w-4 text-[var(--muted)]"
                />
              </a>
            </li>
          </ul>
        </div>
      </Window>

      <Window
        title="Disponibilidad"
        className="flex min-w-0 flex-[2_1_280px] flex-col md:flex-[2_1_300px]"
      >
        <dl className="flex flex-col gap-4 py-2 text-sm sm:py-4">
          {availability.map((item) => (
            <div
              key={item.label}
              className="border-b border-[var(--border)] pb-3 last:border-b-0 last:pb-0"
            >
              <dt className="text-xs text-[var(--muted)]">{item.label}</dt>
              <dd
                className={`mt-1 text-sm sm:text-base ${
                  item.highlight
                    ? "font-medium text-[var(--green)]"
                    : "text-[var(--fg)]"
                }`}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </Window>
    </>
  );
}