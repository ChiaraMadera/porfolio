import { ASCII_LOGO } from "@/lib/logo";

// Cada celda de texto monoespaciado mide ~0.6 de ancho por 1 de alto
const CELL_W = 0.6;
const rows = ASCII_LOGO.split("\n");
const cols = Math.max(...rows.map((r) => r.length));

// Convierte cada "█" del ASCII en un rectángulo: queda nítido y centrado
const cells = rows.flatMap((row, y) =>
  [...row].flatMap((char, x) => (char === "█" ? [{ x, y }] : [])),
);

export function LogoMark({ height = 16 }: { height?: number }) {
  const viewW = cols * CELL_W;
  const viewH = rows.length;
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${viewW} ${viewH}`}
      height={height}
      width={(height * viewW) / viewH}
      fill="currentColor"
      shapeRendering="crispEdges"
      className="block"
    >
      {cells.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x * CELL_W} y={y} width={CELL_W + 0.02} height={1.02} />
      ))}
    </svg>
  );
}