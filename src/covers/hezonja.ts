// Hezonja, MVP: su camiseta y la curva de valoración de cuatro temporadas (cifras del artículo).
import { eyebrow, hexField, hexagon, num, signature, text, type Cover, type Palette } from './kit';

const PIR: [season: string, value: number][] = [['22-23', 10.6], ['23-24', 11.2], ['24-25', 14.1], ['25-26', 18.8]];

/** Camiseta de baloncesto de 300 × 390 con la esquina superior izquierda en (x, y). */
function jersey(c: Palette, x: number, y: number): string {
  const body = `M${x + 52} ${y} h46 c0 78 104 78 104 0 h46 c-6 62 8 108 52 118 v272 h-300 v-272 c44 -10 58 -56 52 -118 z`;
  return `<path d="${body}" fill="${c.surface}" stroke="${c.brand}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M${x + 98} ${y} c0 78 104 78 104 0" fill="none" stroke="${c.data}" stroke-width="16"/>`
    + `<path d="M${x + 10} ${y + 352} h280" stroke="${c.data}" stroke-width="12"/>`
    + text(x + 150, y + 152, 'HEZONJA', { size: 40, weight: 700, fill: c.brand, anchor: 'middle', spacing: 3 })
    + text(x + 150, y + 315, '11', { size: 170, weight: 700, fill: c.brand, anchor: 'middle' });
}

export const hezonja: Cover = {
  alt: `Camiseta con el 11 de Hezonja junto a su valoración media por temporada: ${PIR.map(([s, v]) => `${num(v, 1)} en ${s}`).join(', ')}`,
  draw(c: Palette) {
    const x = (i: number) => 525 + i * 170;
    const y = (v: number) => 560 - (v / 20) * 370;
    const points = PIR.map(([, v], i) => `${x(i)} ${y(v).toFixed(1)}`);
    let chart = `<path d="M${x(0)} 560 L${points.join(' L')} L${x(3)} 560 Z" fill="${c.data}" opacity=".16"/>`
      + `<line x1="${x(0) - 30}" x2="${x(3) + 30}" y1="560" y2="560" stroke="${c.muted}" stroke-width="2"/>`
      + `<path d="M${points.join(' L')}" fill="none" stroke="${c.data}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>`;
    PIR.forEach(([season, v], i) => {
      const last = i === PIR.length - 1;
      chart += hexagon(x(i), y(v), last ? 24 : 16, `fill="${last ? c.brand : c.data}" stroke="${c.bg}" stroke-width="4"`)
        + text(x(i), y(v) - (last ? 40 : 30), num(v, 1), { size: last ? 62 : 36, weight: 700, fill: last ? c.brand : c.strong, anchor: 'middle' })
        + text(x(i), 596, season, { size: 26, fill: c.inkSoft, anchor: 'middle' });
    });
    return hexField(0, 0, 560, c.brand, 0.18)
      + eyebrow(c, 'VALORACIÓN MEDIA · MVP LIGA ENDESA 25/26', 88)
      + jersey(c, 80, 160)
      + chart
      + signature(c);
  },
};
