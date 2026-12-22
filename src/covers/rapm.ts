// RAPM: la matriz de quintetos (esquema) que se resuelve en estimaciones con intervalo (datos reales).
// Fuente: basketmatica-rapm-acb, outputs/tablas/rapm_ventana_2023_2026.csv (intervalos al 90 %).
import { M, eyebrow, hexField, num, random, signature, text, type Cover, type Palette } from './kit';

const TOP: [name: string, rapm: number, low: number, high: number][] = [
  ['Juani Marcos', 7.26, 5.01, 9.58],
  ['Matt Costello', 7.11, 4.82, 9.45],
  ['Edy Tavares', 6.88, 4.96, 8.72],
  ['Tyler Kalinoski', 6.78, 3.94, 9.4],
  ['Kameron Taylor', 5.64, 3.31, 7.97],
  ['Facu Campazzo', 5.35, 3.38, 7.36],
];

const CELL = 24;
const GAP = 5;
const COLS = 6;
const ROWS = 13;
const BLOCK = COLS * (CELL + GAP);

/** Un bloque de columnas (ataque o defensa): tres jugadores en pista por fila. */
function block(x: number, y: number, color: string, off: string, seed: number): string {
  const next = random(seed);
  let out = '';
  for (let row = 0; row < ROWS; row++) {
    const on = new Set<number>();
    while (on.size < 3) on.add(Math.floor(next() * COLS));
    for (let col = 0; col < COLS; col++) {
      const fill = on.has(col) ? color : off;
      out += `<rect x="${x + col * (CELL + GAP)}" y="${y + row * (CELL + GAP)}" width="${CELL}" height="${CELL}" rx="4" fill="${fill}"/>`;
    }
  }
  return out;
}

export const rapm: Cover = {
  alt: 'Matriz de quintetos y, al lado, los seis mejores RAPM de la ACB entre 2023/24 y 2025/26 con su intervalo al 90 %: '
    + TOP.map(([name, v]) => `${name} ${num(v, 1)}`).join(', '),
  draw(c: Palette) {
    const top = 150;
    const x = (v: number) => 790 + v * 29;
    let chart = `<line x1="${x(0)}" x2="${x(0)}" y1="${top - 12}" y2="${top + 368}" stroke="${c.muted}" stroke-width="2" stroke-dasharray="4 6"/>`;
    TOP.forEach(([name, v, low, high], i) => {
      const y = top + 20 + i * 65;
      const first = i === 0;
      chart += text(764, y + 11, name, { size: 32, weight: first ? 700 : 500, fill: c.strong, anchor: 'end' })
        + `<line x1="${x(low)}" x2="${x(high)}" y1="${y}" y2="${y}" stroke="${c.data}" stroke-opacity=".5" stroke-width="12" stroke-linecap="round"/>`
        + `<circle cx="${x(v)}" cy="${y}" r="${first ? 13 : 11}" fill="${first ? c.strong : c.data}"/>`
        + text(1140, y + 10, `+${num(v, 1)}`, { size: 28, fill: c.inkSoft, anchor: 'end' });
    });
    [0, 5, 10].forEach((v) => {
      chart += text(x(v), top + 402, String(v), { size: 20, fill: c.inkSoft, anchor: 'middle' });
    });

    const right = M + BLOCK + 26;
    return hexField(1200, 0, 520, c.strong, 0.12)
      + eyebrow(c, 'RAPM · ACB 2023/24 – 2025/26')
      + block(M, top, c.data, c.empty, 7)
      + block(right, top, c.inkSoft, c.empty, 23)
      + text(M, top + ROWS * (CELL + GAP) + 30, 'ataque', { size: 22, fill: c.dataInk })
      + text(right, top + ROWS * (CELL + GAP) + 30, 'defensa', { size: 22, fill: c.inkSoft })
      + `<path d="M${right + BLOCK + 14} 320 l24 26 -24 26" fill="none" stroke="${c.data}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`
      + chart
      + text(M, 624, '28.936 tramos de quinteto', { size: 28, weight: 700, fill: c.strong })
      + text(x(0), 588, 'puntos por 100 posesiones', { size: 20, fill: c.inkSoft })
      + signature(c);
  },
};
