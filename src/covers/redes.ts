// Impacto social y rendimiento: una red (esquema) y el R² de las tres regresiones del artículo.
import { eyebrow, hexagon, num, random, signature, text, type Cover, type Palette } from './kit';

const FITS: [label: string, r2: number][] = [['Visitas en Wikipedia', 0.2], ['Retuits', 0.1], ['«Me gusta»', 0.08]];

function network(c: Palette, cx: number, cy: number): string {
  const next = random(17);
  const nodes = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * 2 * Math.PI + next() * 0.3;
    const radius = 90 + next() * 110;
    return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle), r: 9 + next() * 13 };
  });
  let edges = '';
  nodes.forEach((n, i) => {
    const other = nodes[(i + 3) % nodes.length];
    edges += `<line x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}" stroke="${c.muted}" stroke-width="2.5"/>`;
    if (i % 3 === 0) edges += `<line x1="${n.x}" y1="${n.y}" x2="${other.x}" y2="${other.y}" stroke="${c.muted}" stroke-width="2"/>`;
  });
  const dots = nodes.map((n, i) => hexagon(n.x, n.y, n.r, `fill="${i % 4 === 0 ? c.data : c.brand}"`)).join('');
  // Balón en el centro.
  return edges + dots
    + `<circle cx="${cx}" cy="${cy}" r="56" fill="${c.data}" stroke="${c.bg}" stroke-width="6"/>`
    + `<path d="M${cx - 56} ${cy} h112 M${cx} ${cy - 56} v112 M${cx - 39} ${cy - 39} q42 39 0 78 M${cx + 39} ${cy - 39} q-42 39 0 78" fill="none" stroke="${c.onData}" stroke-width="3.5"/>`;
}

export const socialImpact: Cover = {
  alt: `Red social alrededor de un balón y lo que explica el rendimiento deportivo del impacto en redes: R² de ${FITS.map(([l, v]) => `${num(v, 2)} en ${l.toLowerCase()}`).join(', ')}`,
  draw(c: Palette) {
    const bars = FITS.map(([label, r2], i) => {
      const y = 280 + i * 100;
      return text(610, y, label, { size: 28, weight: 700, fill: c.strong })
        + text(1130, y, num(r2, 2), { size: 34, weight: 700, fill: c.dataInk, anchor: 'end' })
        + `<rect x="610" y="${y + 18}" width="520" height="20" rx="10" fill="${c.empty}"/>`
        + `<rect x="610" y="${y + 18}" width="${520 * r2}" height="20" rx="10" fill="${c.data}"/>`;
    }).join('');
    return eyebrow(c, 'REDES SOCIALES Y RENDIMIENTO')
      + network(c, 290, 385)
      + text(610, 190, '¿Cuánto explica el juego', { size: 36, weight: 700, fill: c.brand })
      + text(610, 232, 'la fama en redes?', { size: 36, weight: 700, fill: c.brand })
      + bars
      + text(610, 600, 'R² de cada regresión, de 0 a 1', { size: 22, fill: c.inkSoft })
      + signature(c);
  },
};
