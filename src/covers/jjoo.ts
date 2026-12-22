// JJOO: una medalla por cada torneo olímpico masculino de 1936 a 2020 (el alcance del artículo).
import { M, eyebrow, hexField, signature, text, type Cover, type Palette } from './kit';

const YEARS = [1936, 1948, 1952, 1956, 1960, 1964, 1968, 1972, 1976, 1980, 1984, 1988, 1992, 1996, 2000, 2004, 2008, 2012, 2016, 2020];
/** Oros que no fueron para Estados Unidos. */
const OTHERS: Record<number, string> = { 1972: 'URSS', 1980: 'YUG', 1988: 'URSS', 2004: 'ARG' };

export const olympics: Cover = {
  alt: 'Oro olímpico masculino de 1936 a 2020: 16 para Estados Unidos, dos para la URSS, uno para Yugoslavia y uno para Argentina',
  draw(c: Palette) {
    let medals = '';
    YEARS.forEach((year, i) => {
      const x = 123 + (i % 10) * 106;
      const y = 238 + Math.floor(i / 10) * 184;
      const other = OTHERS[year];
      medals += `<path d="M${x - 30} ${y - 70} h22 l16 42 h-22 z M${x + 30} ${y - 70} h-22 l-16 42 h22 z" fill="${c.brand}" opacity="${other ? 0.4 : 1}"/>`
        + `<circle cx="${x}" cy="${y}" r="42" fill="${other ? c.surface : c.data}" stroke="${other ? c.muted : c.dataInk}" stroke-width="4"/>`
        + (other
          ? text(x, y + 8, other, { size: 22, weight: 700, fill: c.inkSoft, anchor: 'middle' })
          : `<circle cx="${x}" cy="${y}" r="29" fill="none" stroke="${c.onData}" stroke-width="2" opacity=".55"/>`
            + text(x, y + 9, 'USA', { size: 23, weight: 700, fill: c.onData, anchor: 'middle' }))
        + text(x, y + 76, String(year), { size: 24, fill: c.inkSoft, anchor: 'middle' });
    });
    return hexField(0, 675, 480, c.brand, 0.18)
      + eyebrow(c, 'ORO OLÍMPICO MASCULINO · 1936 – 2020', 92)
      + medals
      + text(M, 624, 'Estados Unidos: 16 oros en 19 participaciones', { size: 34, weight: 700, fill: c.brand })
      + signature(c);
  },
};
