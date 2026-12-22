// Excel: una hoja de cálculo cuyas celdas coloreadas dibujan media pista (esquema sin cifras).
import { eyebrow, mark, text, type Cover, type Palette } from './kit';

const COLS = 16;
const ROWS = 11;
const CW = 64;
const CH = 43;
const LEFT = 111;
const TOP = 182;

/** Qué es cada celda de la pista; el aro está abajo, en el centro. */
function zone(col: number, row: number): 'line' | 'paint' | 'hoop' | 'floor' {
  // Distancias en anchos de celda desde el centro de la celda al aro.
  const dx = col + 0.5 - COLS / 2;
  const dy = (ROWS - 1 - (row + 0.5)) * (CH / CW);
  const toHoop = Math.hypot(dx, dy);
  const toFreeThrow = Math.hypot(dx, dy - 3);
  if (toHoop < 0.8) return 'hoop';
  if (Math.abs(toHoop - 6.8) < 0.45 || (Math.abs(Math.abs(dx) - 6.5) < 0.5 && dy < 2)) return 'line';
  if (Math.abs(toFreeThrow - 1.6) < 0.45 && dy > 3) return 'line';
  if (Math.abs(dx) < 2.6 && dy < 3) return 'paint';
  return 'floor';
}

export const spreadsheet: Cover = {
  alt: 'Hoja de cálculo cuyas celdas coloreadas dibujan una media pista de baloncesto',
  draw(c: Palette) {
    const head = (x: number, y: number, w: number, h: number, label: string) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c.empty}" stroke="${c.muted}"/>`
      + text(x + w / 2, y + h / 2 + 7, label, { size: 19, weight: 700, fill: c.inkSoft, anchor: 'middle' });
    let grid = head(LEFT - 46, TOP - 34, 46, 34, '');
    for (let col = 0; col < COLS; col++) grid += head(LEFT + col * CW, TOP - 34, CW, 34, String.fromCharCode(65 + col));
    for (let row = 0; row < ROWS; row++) {
      grid += head(LEFT - 46, TOP + row * CH, 46, CH, String(row + 1));
      for (let col = 0; col < COLS; col++) {
        const z = zone(col, row);
        const fill = z === 'line' ? c.data : z === 'hoop' ? c.brand : z === 'paint' ? c.data : c.surface;
        grid += `<rect x="${LEFT + col * CW}" y="${TOP + row * CH}" width="${CW}" height="${CH}" fill="${fill}" `
          + `fill-opacity="${z === 'paint' ? 0.35 : 1}" stroke="${c.line}" stroke-width="1.5"/>`;
      }
    }
    return eyebrow(c, 'EXCEL APLICADO AL BALONCESTO', 72)
      + `<rect x="${LEFT - 46}" y="94" width="${COLS * CW + 46}" height="42" rx="6" fill="${c.surface}" stroke="${c.muted}" stroke-width="2"/>`
      + text(LEFT - 24, 122, 'fx', { size: 22, weight: 700, fill: c.dataInk })
      + text(LEFT + 20, 122, '=MAX.SI.CONJUNTO(Stats[PER]; Stats[Año]; 2017)', { size: 22, fill: c.ink })
      + grid
      + mark(1080, 30, 54, c.brand);
  },
};
