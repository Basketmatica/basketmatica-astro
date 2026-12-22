// Clustering: tres perfiles distintos dentro de una misma posición (los de los bases del artículo).
// La nube de puntos es un esquema, no los datos del modelo.
import { M, eyebrow, headline, hexagon, random, signature, text, type Cover, type Palette } from './kit';

export const clustering: Cover = {
  alt: 'Nube de jugadores separada en tres grupos: generadores ofensivos de élite, directores defensivos y arquitectos del triple',
  draw(c: Palette) {
    const groups = [
      { name: 'Generadores de élite', color: c.data, cx: 940, cy: 210 },
      { name: 'Arquitectos del triple', color: c.brand, cx: 700, cy: 330 },
      { name: 'Directores defensivos', color: c.inkSoft, cx: 940, cy: 480 },
    ];
    const next = random(5);
    // Box-Muller: puntos concentrados en el centro de cada grupo.
    const normal = () => Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next());
    let cloud = '';
    for (const g of groups) {
      cloud += `<ellipse cx="${g.cx}" cy="${g.cy}" rx="150" ry="112" fill="${g.color}" opacity=".12"/>`
        + `<ellipse cx="${g.cx}" cy="${g.cy}" rx="150" ry="112" fill="none" stroke="${g.color}" stroke-width="2" stroke-dasharray="6 8"/>`;
      for (let i = 0; i < 26; i++) {
        const x = g.cx + Math.max(-2.2, Math.min(2.2, normal())) * 52;
        const y = g.cy + Math.max(-2.2, Math.min(2.2, normal())) * 38;
        cloud += hexagon(x, y, 11, `fill="${g.color}"`);
      }
    }
    const legend = groups
      .map((g, i) => hexagon(M + 14, 420 + i * 52, 14, `fill="${g.color}"`)
        + text(M + 44, 430 + i * 52, g.name, { size: 29, weight: 700, fill: c.strong }))
      .join('');
    return eyebrow(c, 'CLUSTERING · BASES DE LA NBA')
      + headline(c, ['Más allá', 'de la posición'], 220, 66)
      + legend
      + cloud
      + signature(c);
  },
};
