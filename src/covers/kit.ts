// Piezas comunes de las portadas: lienzo, colores de marca, texto, hexágonos y logo.
// Las portadas son SVG rasterizado en el build (render.ts), así que aquí no valen variables CSS:
// estos hex siguen a tokens.css, con el fondo oscuro un punto más claro para que la portada se despegue.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const W = 1200;
export const H = 675;
/** Zona segura horizontal; en vertical, las tarjetas sociales recortan 22 px arriba y abajo. */
export const M = 70;

/** Cada portada se genera dos veces, para el tema claro y el oscuro de la web. */
export const THEMES = ['light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

const light = {
  bg: '#F4EFE5',
  surface: '#FBF8F0',
  line: '#E2D8C4',
  /** Celdas apagadas. */
  empty: '#E2D8C4',
  /** El resto de una serie, frente a la que se destaca en teja. */
  muted: '#C9BCA3',
  ink: '#221A10',
  inkSoft: '#6E5E46',
  /** Nombres y cifras principales dentro de un gráfico. */
  strong: '#583C14',
  brand: '#583C14',
  data: '#C8853A',
  dataInk: '#8E5C25',
  /** Texto encima de un relleno teja. */
  onData: '#1B140D',
  court: '#1B140D',
  courtInk: '#EFE8DA',
  teal: '#1F8A74',
  clay: '#A0392E',
  ball: '#E8772E',
};

export type Palette = typeof light;

export const PALETTES: Record<Theme, Palette> = {
  light,
  dark: {
    ...light,
    bg: '#1B140D',
    surface: '#261D13',
    line: '#3A2F22',
    empty: '#2A2018',
    muted: '#5E5444',
    ink: '#EFE8DA',
    inkSoft: '#B9AA90',
    strong: '#EFE8DA',
    brand: '#E6C48C',
    data: '#D9974A',
    dataInk: '#E0A45C',
  },
};

export interface Cover {
  /** Descripción para lectores de pantalla y tarjetas sociales. */
  alt: string;
  /** Contenido SVG sobre un lienzo de W × H, ya pintado con el fondo de la paleta. */
  draw: (c: Palette) => string;
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** Número en formato español, con punto de millar también en los de cuatro cifras. */
export const num = (n: number, decimals = 0) =>
  n.toLocaleString('es-ES', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: true });

interface TextStyle {
  size: number;
  weight?: 500 | 700;
  fill: string;
  anchor?: 'start' | 'middle' | 'end';
  spacing?: number;
}

export function text(x: number, y: number, value: string, s: TextStyle): string {
  return `<text x="${x}" y="${y}" font-family="Space Grotesk" font-size="${s.size}" font-weight="${s.weight ?? 500}" `
    + `fill="${s.fill}" text-anchor="${s.anchor ?? 'start'}" letter-spacing="${s.spacing ?? 0}">${escape(value)}</text>`;
}

/** Hexágono con vértice arriba (como el balón del logo). */
export function hexagon(cx: number, cy: number, r: number, attrs: string): string {
  const points = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  });
  return `<polygon points="${points.join(' ')}" ${attrs}/>`;
}

/** Trama de hexágonos que se desvanece al alejarse de (fx, fy). */
export function hexField(fx: number, fy: number, reach: number, color: string, opacity = 0.16): string {
  const r = 26;
  const stepX = Math.sqrt(3) * r;
  let out = '';
  for (let row = 0, y = 0; y <= H + r; row++, y = row * r * 1.5) {
    for (let x = row % 2 ? stepX / 2 : 0; x <= W + r; x += stepX) {
      const fade = 1 - Math.hypot(x - fx, y - fy) / reach;
      if (fade > 0) {
        out += hexagon(x, y, r - 3, `fill="none" stroke="${color}" stroke-width="1.5" opacity="${(fade * opacity).toFixed(3)}"`);
      }
    }
  }
  return out;
}

const MARK = readFileSync(join(process.cwd(), 'src/assets/brand/logo-mark.png')).toString('base64');

/** El balón de hexágonos del logo, teñido. */
export function mark(x: number, y: number, width: number, color: string): string {
  const id = `tint-${color.slice(1)}`;
  return `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">`
    + `<feFlood flood-color="${color}" result="c"/><feComposite in="c" in2="SourceAlpha" operator="in"/></filter>`
    + `<image x="${x}" y="${y}" width="${width}" height="${((width * 127) / 151).toFixed(1)}" `
    + `href="data:image/png;base64,${MARK}" filter="url(#${id})"/>`;
}

/** Rótulo de la portada, arriba a la izquierda. */
export const eyebrow = (c: Palette, value: string, y = 100) =>
  text(M, y, value, { size: 30, weight: 700, fill: c.dataInk, spacing: 2 });

/** Titular en varias líneas. */
export const headline = (c: Palette, lines: string[], y: number, size = 58) =>
  lines.map((l, i) => text(M, y + i * size * 1.14, l, { size, weight: 700, fill: c.brand })).join('');

/** El logo en la esquina inferior derecha. */
export const signature = (c: Palette) => mark(1076, 590, 58, c.brand);

/** Generador determinista (mulberry32): los dibujos salen iguales en todos los builds. */
export function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
