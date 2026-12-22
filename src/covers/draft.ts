// Fábrica de talento: un hexágono por cada elegido en primera ronda del Draft (cifras del artículo).
import { eyebrow, hexagon, signature, text, type Cover, type Palette } from './kit';

const PICKS: [university: string, picks: number][] = [
  ['Kentucky', 55],
  ['Duke', 53],
  ['Kansas', 36],
  ['Washington', 17],
  ['LSU', 16],
  ['Memphis', 16],
  ['Utah', 13],
  ['Oklahoma State', 10],
  ['Georgia', 8],
];

const R = 13;
const STEP = 25;

export const draft: Cover = {
  alt: `Elegidos en primera ronda del Draft de la NBA por universidad: ${PICKS.map(([u, n]) => `${u} ${n}`).join(', ')}`,
  draw(c: Palette) {
    let rows = '';
    PICKS.forEach(([university, picks], i) => {
      const y = 148 + i * 53;
      const color = i === 0 ? c.data : c.muted;
      // Panal de dos filas: cada columna son dos elegidos.
      for (let n = 0; n < picks; n++) {
        const x = 340 + Math.floor(n / 2) * STEP + (n % 2) * (STEP / 2);
        rows += hexagon(x, y + (n % 2) * 20, R, `fill="${color}"`);
      }
      const end = 340 + Math.ceil(picks / 2) * STEP + 14;
      rows += text(306, y + 19, university, { size: 27, weight: i === 0 ? 700 : 500, fill: c.strong, anchor: 'end' })
        + text(end, y + 20, String(picks), { size: 28, weight: 700, fill: i === 0 ? c.dataInk : c.inkSoft });
    });
    return eyebrow(c, 'DRAFT NBA · ELEGIDOS EN 1.ª RONDA', 92) + rows + signature(c);
  },
};
