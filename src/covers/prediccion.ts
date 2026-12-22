// Predicción de partidos: cien partidos y los que acierta el modelo (test accuracy 0,662).
import { M, eyebrow, headline, hexagon, signature, text, type Cover, type Palette } from './kit';

const HITS = 66;

export const prediction: Cover = {
  alt: `Cien partidos en una cuadrícula de hexágonos, ${HITS} marcados como acertados por un modelo Random Forest entrenado con seis temporadas de la NBA`,
  draw(c: Palette) {
    let grid = '';
    for (let i = 0; i < 100; i++) {
      const col = i % 10;
      const row = Math.floor(i / 10);
      const x = 640 + col * 46 + (row % 2) * 23;
      const y = 120 + row * 44;
      grid += hexagon(x, y, 23, i < HITS ? `fill="${c.data}"` : `fill="${c.empty}" stroke="${c.muted}" stroke-width="2"`);
    }
    return eyebrow(c, 'MACHINE LEARNING · NBA')
      + headline(c, ['¿Se puede', 'predecir', 'un partido?'], 214, 66)
      + text(M, 470, `Acierta ${HITS} de cada 100`, { size: 36, weight: 700, fill: c.dataInk })
      + text(M, 514, 'Random Forest, seis temporadas', { size: 26, fill: c.inkSoft })
      + grid
      + signature(c);
  },
};
