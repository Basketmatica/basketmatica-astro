// Expectativa pitagórica: cada punto es un equipo de una temporada; en la diagonal ganan justo lo
// que valen sus puntos. Datos del CSV que se descarga en la web.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { M, eyebrow, headline, hexagon, signature, text, type Cover, type Palette } from './kit';

const teams = readFileSync(join(process.cwd(), 'public/files/victorias-esperadas-acb-2017-2026.csv'), 'utf8')
  .trim()
  .split('\n')
  .slice(1)
  .map((line) => {
    const [season, team, wins, , expected, deviation] = line.split(',');
    return { season, team, wins: Number(wins), expected: Number(expected), deviation: Number(deviation) };
  });

const find = (season: string, team: string) => {
  const row = teams.find((t) => t.season === season && t.team === team);
  if (!row) throw new Error(`Portada de expectativa pitagórica: falta ${team} ${season} en el CSV`);
  return row;
};

// toFixed y no toLocaleString: -2,65 del CSV debe salir -2,6, como en el artículo.
const signed = (v: number) => `${v > 0 ? '+' : '−'}${Math.abs(v).toFixed(1).replace('.', ',')}`;
const MAX = Math.ceil(Math.max(...teams.map((t) => Math.max(t.wins, t.expected))) + 1);

const PLOT = { x: 600, y: 80, w: 460, h: 500 };
const x = (v: number) => PLOT.x + (v / MAX) * PLOT.w;
const y = (v: number) => PLOT.y + PLOT.h - (v / MAX) * PLOT.h;

export const pythagorean: Cover = {
  alt: `Victorias reales frente a victorias esperadas de ${teams.length} equipos-temporada de la ACB; destacan Manresa por encima y Granada por debajo en 2025/26`,
  draw(c: Palette) {
    const over = find('2025_26', 'Manresa');
    const under = find('2025_26', 'Granada');
    const dot = (t: typeof over) => hexagon(x(t.expected), y(t.wins), 15, `fill="${c.data}" stroke="${c.bg}" stroke-width="4"`);
    return eyebrow(c, 'EXPECTATIVA PITAGÓRICA')
      + headline(c, ['¿Suerte o', 'habilidad?'], 220, 70)
      + text(M, 400, `${teams.length} equipos-temporada de la ACB`, { size: 28, fill: c.inkSoft })
      + text(M, 440, '2017/18 – 2025/26', { size: 28, fill: c.inkSoft })
      + `<path d="M${PLOT.x} ${PLOT.y + PLOT.h} H${PLOT.x + PLOT.w}" stroke="${c.muted}" stroke-width="2"/>`
      + `<line x1="${x(0)}" y1="${y(0)}" x2="${x(MAX)}" y2="${y(MAX)}" stroke="${c.brand}" stroke-width="3" stroke-dasharray="10 8"/>`
      + teams.map((t) => `<circle cx="${x(t.expected).toFixed(1)}" cy="${y(t.wins).toFixed(1)}" r="6.5" fill="${c.muted}"/>`).join('')
      + dot(over)
      + dot(under)
      + text(x(over.expected) - 22, y(over.wins) - 14, `Manresa ${signed(over.deviation)}`, { size: 30, weight: 700, fill: c.dataInk, anchor: 'end' })
      + text(x(under.expected) + 24, y(under.wins) + 30, `Granada ${signed(under.deviation)}`, { size: 30, weight: 700, fill: c.dataInk })
      + text(PLOT.x + 14, PLOT.y + 24, 'victorias reales', { size: 22, fill: c.inkSoft })
      + text(PLOT.x + PLOT.w, PLOT.y + PLOT.h + 36, 'victorias que valen sus puntos', { size: 22, fill: c.inkSoft, anchor: 'end' })
      + text(M, 620, 'En la línea: ganan lo que dicen sus puntos', { size: 22, fill: c.inkSoft })
      + signature(c);
  },
};
