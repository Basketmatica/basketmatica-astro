// Fiabilidad: partidos que pide cada métrica, sobre un calendario en el que cada fila es una
// temporada de 34 partidos (datos reales). Fuente: la tabla del artículo, ACB 2016/17 – 2025/26,
// umbral de fiabilidad 0,5 traducido a un jugador típico.
import { M, eyebrow, headline, num, signature, text, type Cover, type Palette } from './kit';

const METRICS: [name: string, games: number][] = [
  ['AST%', 1.4],
  ['FTr', 7.5],
  ['TOV%', 11],
  ['TS%', 25],
  ['3P%', 69],
];

const SEASON = 34;
const CELL_W = 21;
const PITCH = 25.5;
const CELL_H = 30;
const LEFT = 196;

const format = (games: number) => num(games, Number.isInteger(games) ? 0 : 1);

/** Una temporada: 34 casillas, rellenas hasta `games` (la última, en la parte que toque). */
function season(y: number, games: number, c: Palette): string {
  return Array.from({ length: SEASON }, (_, i) => {
    const x = LEFT + i * PITCH;
    const fill = Math.min(Math.max(games - i, 0), 1);
    return `<rect x="${x}" y="${y}" width="${CELL_W}" height="${CELL_H}" rx="4" fill="${c.empty}"/>`
      + (fill > 0 ? `<rect x="${x}" y="${y}" width="${(CELL_W * fill).toFixed(1)}" height="${CELL_H}" rx="4" fill="${c.data}"/>` : '');
  }).join('');
}

export const reliability: Cover = {
  alt: 'Partidos que necesita un jugador típico de la ACB para que cada métrica diga más de él que del azar: '
    + METRICS.map(([name, games]) => `${name} ${format(games)}`).join(', ')
    + '. El 3P% pide dos temporadas de 34 partidos.',
  draw(c: Palette) {
    let rows = '';
    let y = 262;
    METRICS.forEach(([name, games]) => {
      const last = games > SEASON;
      const style = { size: 30, weight: 700 as const, fill: last ? c.dataInk : c.strong };
      rows += text(M, y + 25, name, style)
        + text(1130, y + 25, format(games), { ...style, anchor: 'end' });
      // Lo que no cabe en una temporada sigue en la fila de debajo.
      for (let left = games; left > 0; left -= SEASON) {
        rows += season(y, left, c);
        y += CELL_H + 5;
      }
      y += 11;
    });

    return eyebrow(c, 'FIABILIDAD · ACB 2016/17 – 2025/26', 80)
      + headline(c, ['¿Cuándo fiarse de un dato?'], 148, 54)
      + text(M, 196, 'Partidos hasta que pesa más el jugador que el azar', { size: 28, fill: c.inkSoft })
      + text(1130, 242, 'partidos', { size: 22, fill: c.inkSoft, anchor: 'end' })
      + rows
      + text(M, 632, 'Una casilla, un partido. Una fila, una temporada.', { size: 26, fill: c.inkSoft })
      + signature(c);
  },
};
