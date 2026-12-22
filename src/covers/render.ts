// SVG → PNG con resvg y fuentes propias: sale igual en local y en CI (sin fuentes del sistema).
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { H, PALETTES, W, type Cover, type Theme } from './kit';

const FONTS = ['latin-500', 'latin-700', 'latin-ext-500', 'latin-ext-700'].map((f) =>
  join(process.cwd(), `src/covers/fonts/space-grotesk-${f}-normal.ttf`),
);

/** `height` menor que H recorta por arriba y por abajo (tarjeta social de 1200×630). */
export function renderCover(cover: Cover, theme: Theme, { width = W, height = H } = {}): Buffer {
  const palette = PALETTES[theme];
  const top = (H - height) / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${height}" viewBox="0 ${top} ${W} ${height}">`
    + `<rect width="${W}" height="${H}" fill="${palette.bg}"/>${cover.draw(palette)}</svg>`;
  return new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: 'Space Grotesk' },
  }).render().asPng();
}
