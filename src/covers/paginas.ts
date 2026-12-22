// Portadas de las páginas (glosario y archivo) y la de reserva de cada categoría, para que un
// artículo sin portada propia ni imagen no salga nunca vacío.
import { H, M, W, eyebrow, headline, hexField, hexagon, mark, signature, text, type Cover, type Palette } from './kit';

export const glossary: Cover = {
  alt: 'Siglas de métricas de baloncesto dentro de un panal de hexágonos',
  draw(c: Palette) {
    const rows = [
      ['eFG%', 'OffRtg', 'USG%', '3PR'],
      ['AST%', 'TS%', 'PER', 'DefRtg'],
      ['TOV%', 'RAPM', 'FTR', 'OBPM'],
      ['ORB%', 'PIE', 'NetRtg', 'STL%'],
    ];
    /** Las destacadas en teja, en diagonal. */
    const highlighted = new Set(['TS%', 'RAPM', 'USG%', 'NetRtg']);
    let comb = '';
    rows.forEach((row, r) => {
      row.forEach((label, i) => {
        const x = 650 + i * 134 + (r % 2) * 67;
        const y = 137 + r * 117;
        const on = highlighted.has(label);
        comb += hexagon(x, y, 74, on ? `fill="${c.data}"` : `fill="${c.surface}" stroke="${c.muted}" stroke-width="3"`)
          + text(x, y + 11, label, { size: 30, weight: 700, fill: on ? c.onData : c.strong, anchor: 'middle' });
      });
    });
    return eyebrow(c, 'GLOSARIO')
      + headline(c, ['Las siglas', 'del juego,', 'explicadas'], 230, 66)
      + comb
      + mark(M, 578, 66, c.brand);
  },
};

export const archive: Cover = {
  alt: 'Un hilo de publicaciones encadenadas: el archivo de hilos de Basketmática',
  draw(c: Palette) {
    let thread = `<line x1="650" x2="650" y1="130" y2="560" stroke="${c.data}" stroke-width="6"/>`;
    [[92, [330, 390, 250]], [268, [390, 300, 360]], [444, [360, 410, 200]]].forEach(([y, widths]) => {
      const top = y as number;
      thread += `<rect x="706" y="${top}" width="430" height="146" rx="14" fill="${c.surface}" stroke="${c.muted}" stroke-width="2"/>`
        + (widths as number[])
          .map((w, i) => `<rect x="728" y="${top + 34 + i * 34}" width="${w}" height="13" rx="6" fill="${i ? c.muted : c.brand}"/>`)
          .join('')
        + hexagon(650, top + 44, 36, `fill="${c.bg}" stroke="${c.data}" stroke-width="6"`)
        + mark(628, top + 26, 44, c.brand);
    });
    return hexField(0, 675, 480, c.brand, 0.2)
      + eyebrow(c, 'ARCHIVO DE HILOS')
      + headline(c, ['Todos los hilos,', 'por tema'], 270, 58)
      + text(M, 420, 'De los fundamentos a los casos', { size: 28, fill: c.inkSoft })
      + text(M, 460, 'prácticos, para leer en orden', { size: 28, fill: c.inkSoft })
      + thread;
  },
};

export const categoryCover = (category: string): Cover => ({
  alt: `${category} en Basketmática`,
  draw(c: Palette) {
    return hexField(W / 2, H / 2, 720, c.brand, 0.3)
      + mark(W / 2 - 130, 130, 260, c.brand)
      + text(W / 2, 470, category, { size: 72, weight: 700, fill: c.brand, anchor: 'middle' })
      + text(W / 2, 530, 'Basketmática', { size: 30, fill: c.dataInk, anchor: 'middle', spacing: 2 })
      + signature(c);
  },
});
