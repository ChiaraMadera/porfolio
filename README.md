# Portfolio — Chiara Madera

Portfolio personal de **Chiara Madera**, Full Stack Developer Jr.  
Diseñado como un escritorio *tiling* inspirado en [Omarchy](https://omarchy.org) / Hyprland: ventanas organizadas por workspaces, navegación por teclado y contenido directo al grano.

**Sitio en vivo:** [chiara-madera.vercel.app](https://chiara-madera.vercel.app/)

[![Vista previa del portfolio](./public/og-image.png)](https://chiara-madera.vercel.app/)

## Qué ofrece el sitio

- **Navegación tipo escritorio:** cinco workspaces con rutas reales (`/`, `/stack`, `/proyectos`, `/formacion`, `/contacto`) accesibles desde la barra superior, el dock móvil o las teclas `1`–`5`.
- **Buscador rápido (`Ctrl/⌘ + K`):** modal filtrable sin tildes para saltar directo a cualquier sección, proyecto o descarga del CV.
- **Proyectos con demo:** vista destacada con video y resumen técnico por proyecto (`/proyectos/[slug]`), además del mosaico general.
- **Stack trazable:** la sección de tecnologías calcula automáticamente en qué proyectos se usó cada herramienta a partir de una única fuente de datos.
- **Descarga de CV y contacto rápido:** acceso directo al CV en PDF, copia de email al portapapeles con confirmación accesible y enlaces profesionales.

## Stack tecnológico

| Capa | Tecnologías |
|------|-------------|
| **Core** | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| **Estilos y movimiento** | Tailwind CSS 4, Motion (`motion/react`), Lucide React |
| **Tipografía** | Geist y Geist Mono (`next/font/google`) |
| **Deploy** | Vercel |

## Decisiones de arquitectura y calidad

- **Contenido desacoplado de la UI:** toda la información editable vive en `data/*.ts` (`profile`, `projects`, `stack`, `education`, `workspaces`). Agregar un proyecto actualiza automáticamente las rutas estáticas, el buscador, el sitemap y los usos del stack.
- **Rendimiento y prerenderizado:** generación estática (`generateStaticParams`) con `cacheComponents` y `partialPrefetching` de Next.js 16, imágenes optimizadas con `next/image`, videos con `faststart` y `aspect-video` para evitar saltos de layout (CLS).
- **Accesibilidad (WCAG 2.2 AA):** skip link al contenido principal, navegación completa por teclado, foco visible (`:focus-visible` y `focus-within`), regiones `aria-live`, `MotionConfig reducedMotion="user"`, contraste verificado y `color-scheme: dark`.
- **SEO técnico:** metadatos y `canonical` por página, Open Graph y Twitter Cards, `sitemap.xml` dinámico, `robots.txt` y datos estructurados `Person` en JSON-LD.

## Estructura del proyecto

```text
├── app/
│   ├── (desktop)/           # Rutas del escritorio y detalle dinámico /proyectos/[slug]
│   ├── globals.css          # Tokens visuales, superficies glass y estilos base
│   ├── layout.tsx           # Layout raíz, fuentes y JSON-LD
│   ├── robots.ts            # Generación de robots.txt
│   └── sitemap.ts           # Generación dinámica de sitemap.xml
├── components/
│   ├── desktop/             # Shell del escritorio (Waybar, Window, Launcher, MobileDock, Footer)
│   ├── icons/               # Mapa de íconos y chips reutilizables
│   └── workspaces/          # Vistas de cada sección (About, Stack, Projects, Education, Contact)
├── data/                    # Fuente única de datos del portfolio
├── hooks/                   # Atajos de teclado globales
├── lib/                     # Configuración del sitio y helpers de metadatos
└── public/                  # CV en PDF, íconos SVG, videos y posters
```

## Uso y autoría

El código está publicado con fines de referencia y evaluación técnica. El contenido personal (textos, fotografía, proyectos y CV) pertenece a **Chiara Madera** y no está autorizado para reutilización.

## Contacto

- **Portfolio:** [chiara-madera.vercel.app](https://chiara-madera.vercel.app/)
- **LinkedIn:** [linkedin.com/in/chiara-madera](https://www.linkedin.com/in/chiara-madera)
- **GitHub:** [github.com/ChiaraMadera](https://github.com/ChiaraMadera)
- **Email:** chiaramadera.jd@gmail.com
