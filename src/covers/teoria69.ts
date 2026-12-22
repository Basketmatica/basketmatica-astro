// Teoría del 69: dos marcadores en carrera hacia la línea de los 69 puntos. Las curvas son un
// esquema (no son un partido real); el 83 % es el resultado del artículo.
import { M, eyebrow, hexField, hexagon, random, signature, text, type Cover, type Palette } from './kit';

const X0 = 90;
const X1 = 960;
const BASE = 560;
const GOAL = 200;
const STEPS = 34;

/** Marcador en escalera: canastas de 2, 3 y 1 puntos hasta sumar `end` en la posesión `last`. */
function scoreline(seed: number, end: number, last: number): number[] {
  const next = random(seed);
  const raw = Array.from({ length: last }, () => [0, 2, 2, 3, 1, 2, 3][Math.floor(next() * 7)]);
  const total = raw.reduce((a, b) => a + b, 0);
  let sum = 0;
  return [0, ...raw.map((v) => ((sum += v) * end) / total)];
}

export const first69: Cover = {
  alt: 'Dos marcadores en carrera hacia los 69 puntos: el que llega primero gana el 83 % de los partidos en Euroliga y Eurocup',
  draw(c: Palette) {
    const x = (step: number) => X0 + (step / STEPS) * (X1 - X0);
    const y = (score: number) => BASE - (score / 69) * (BASE - GOAL);
    const stairs = (values: number[]) =>
      values.map((v, i) => (i ? `H${x(i).toFixed(1)} V${y(v).toFixed(1)}` : `M${x(0)} ${y(v).toFixed(1)}`)).join(' ');
    const winner = scoreline(11, 69, 30);
    const loser = scoreline(29, 63, 30);
    return hexField(1200, 0, 520, c.brand, 0.2)
      + eyebrow(c, 'TEORÍA DEL 69')
      + `<line x1="${X0}" x2="1130" y1="${BASE}" y2="${BASE}" stroke="${c.muted}" stroke-width="2"/>`
      + `<line x1="${X0}" x2="1130" y1="${GOAL}" y2="${GOAL}" stroke="${c.brand}" stroke-width="4" stroke-dasharray="14 10"/>`
      + `<path d="${stairs(loser)}" fill="none" stroke="${c.muted}" stroke-width="9" stroke-linejoin="round"/>`
      + `<path d="${stairs(winner)}" fill="none" stroke="${c.data}" stroke-width="11" stroke-linejoin="round"/>`
      + hexagon(x(30), GOAL, 88, `fill="${c.data}" stroke="${c.bg}" stroke-width="8"`)
      + text(x(30), GOAL + 32, '69', { size: 92, weight: 700, fill: c.onData, anchor: 'middle' })
      + text(M, 624, 'El primero en llegar gana el 83 % de las veces', { size: 34, weight: 700, fill: c.brand })
      + text(M, 150, 'Euroliga y Eurocup, 2007 – 2025', { size: 24, fill: c.inkSoft })
      + signature(c);
  },
};
