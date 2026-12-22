// LeBron y Kareem: puntos acumulados de temporada regular, temporada a temporada.
// Totales de basketball-reference; el último de LeBron es el del 7-feb-2023, cuando pasa el récord.
import { eyebrow, hexField, hexagon, num, signature, text, type Cover, type Palette } from './kit';

const KAREEM = [2361, 2596, 2822, 2292, 2191, 1949, 2275, 2152, 1600, 1903, 2034, 2095, 1818, 1722, 1717, 1735, 1846, 1366, 1165, 748];
const RECORD = 38_387;
const PASSED = 38_390;
const LEBRON = [1654, 2175, 2478, 2132, 2250, 2304, 2258, 2111, 1683, 2036, 2089, 1743, 1920, 1954, 2251, 1505, 1698, 1126, 1695];

const cumulative = (values: number[]) => values.map((_, i) => values.slice(0, i + 1).reduce((a, b) => a + b, 0));

const X0 = 170;
const X1 = 970;
const Y0 = 150;
const Y1 = 560;
const x = (season: number) => X0 + ((season - 1) / 19) * (X1 - X0);
const y = (points: number) => Y1 - (points / 40_000) * (Y1 - Y0);
const path = (values: number[]) => values.map((v, i) => `${i ? 'L' : 'M'}${x(i + 1).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');

export const lebron: Cover = {
  alt: `Puntos acumulados por temporada de LeBron James y Kareem Abdul-Jabbar: en 2023, en su vigésima temporada, LeBron pasa los ${num(RECORD)} puntos de Kareem`,
  draw(c: Palette) {
    const kareem = cumulative(KAREEM);
    const king = [...cumulative(LEBRON), PASSED];
    let grid = '';
    for (const v of [0, 10_000, 20_000, 30_000]) {
      grid += `<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}" stroke="${v ? c.line : c.brand}" stroke-width="2"/>`
        + text(X0 - 16, y(v) + 7, num(v), { size: 20, fill: c.inkSoft, anchor: 'end' });
    }
    return hexField(1200, 0, 480, c.brand, 0.2)
      + eyebrow(c, 'PUNTOS ACUMULADOS EN TEMPORADA REGULAR', 92)
      + grid
      + `<line x1="${X0}" x2="${X1}" y1="${y(RECORD)}" y2="${y(RECORD)}" stroke="${c.brand}" stroke-width="3" stroke-dasharray="10 8"/>`
      + text(X0, y(RECORD) - 16, `Récord de Kareem: ${num(RECORD)}`, { size: 26, weight: 700, fill: c.brand })
      + `<path d="${path(kareem)}" fill="none" stroke="${c.muted}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`
      + `<path d="${path(king)}" fill="none" stroke="${c.data}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>`
      + text(x(9) - 20, y(kareem[8]) - 22, 'Kareem Abdul-Jabbar', { size: 28, weight: 700, fill: c.inkSoft, anchor: 'end' })
      + text(x(11) + 20, y(king[10]) + 58, 'LeBron James', { size: 34, weight: 700, fill: c.dataInk })
      + hexagon(x(20), y(PASSED), 27, `fill="${c.data}" stroke="${c.bg}" stroke-width="5"`)
      + text(x(20) + 42, y(PASSED) + 14, '2023', { size: 44, weight: 700, fill: c.brand })
      + text(X0, Y1 + 40, '1.ª temporada', { size: 22, fill: c.inkSoft })
      + text(X1, Y1 + 40, '20.ª', { size: 22, fill: c.inkSoft, anchor: 'middle' })
      + signature(c);
  },
};
