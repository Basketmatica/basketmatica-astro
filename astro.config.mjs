// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { unified } from '@astrojs/markdown-remark';

const SIGLAS = [
  'FGA', 'FGM', 'FTA', 'FTM', 'ORB', 'DRB', 'REB', 'AST', 'STL', 'BLK', 'BLKA',
  'TOV', 'PTS', 'PF', 'FD', 'MP', 'POS', 'DFGM', 'DFGA',
];
const KATEX_MACROS = {
  ...Object.fromEntries(SIGLAS.map((s) => [`\\${s}`, `\\mathrm{${s}}`])),
  '\\twoPA': '\\mathrm{2PA}',
  '\\threePA': '\\mathrm{3PA}',
  '\\threePM': '\\mathrm{3PM}',
};

// Fuentes desde los paquetes @fontsource (sin peticiones externas). La variante «latin» va primero:
// es la única que se precarga (ver BaseLayout).
const LATIN = ['U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC',
  'U+0304', 'U+0308', 'U+0329', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193', 'U+2212',
  'U+2215', 'U+FEFF', 'U+FFFD'];
const LATIN_EXT = ['U+0100-02BA', 'U+02BD-02C5', 'U+02C7-02CC', 'U+02CE-02D7', 'U+02DD-02FF', 'U+0304',
  'U+0308', 'U+0329', 'U+1D00-1DBF', 'U+1E00-1E9F', 'U+1EF2-1EFF', 'U+2020', 'U+20A0-20AB',
  'U+20AD-20C0', 'U+2113', 'U+2C60-2C7F', 'U+A720-A7FF'];

/**
 * Las dos variantes (latin y latin-ext) de un fichero de @fontsource.
 * @param {string} pkg @param {string} family @param {string} weight @param {'normal' | 'italic'} [style]
 */
const faces = (pkg, family, weight, style = 'normal') =>
  [['latin', LATIN], ['latin-ext', LATIN_EXT]].map(([subset, unicodeRange]) => ({
    src: [`${pkg}/files/${family}-${subset}-${weight.includes(' ') ? 'wght' : weight}-${style}.woff2`],
    weight,
    style,
    unicodeRange,
  }));

/** @param {string} cssVariable @param {string} name @param {string[]} fallbacks @param {any} variants */
const font = (cssVariable, name, fallbacks, variants) =>
  ({ provider: fontProviders.local(), cssVariable, name, fallbacks, options: { variants } });

// Marca como «caption» los párrafos que son solo una cursiva (pies de figura en Markdown). Con CSS
// no se puede: `em:only-child` también atrapa cualquier cursiva suelta dentro de una frase.
function rehypeCaptions() {
  /** @param {any} node */
  const walk = (node) => {
    if (node.tagName === 'p') {
      const rest = node.children.filter((/** @type {any} */ c) => !(c.type === 'text' && !c.value.trim()));
      if (rest.length === 1 && rest[0].tagName === 'em') {
        node.properties = { ...node.properties, className: ['caption'] };
      }
    }
    node.children?.forEach(walk);
  };
  return walk;
}

// https://astro.build/config
export default defineConfig({
  // Estático, GitHub Pages, dominio apex, sin `base`.
  output: 'static',
  site: 'https://basketmatica.com',
  // URLs heredadas (blog anterior): se mantienen para no romper enlaces entrantes ni posicionamiento.
  redirects: {
    '/categoria/analisis/':    '/articulos/analisis/',
    '/categoria/casos-de-uso/': '/articulos/casos-de-uso/',
    '/categoria/equipos/':     '/articulos/equipos/',
    '/categoria/eventos/':     '/articulos/eventos/',
    '/categoria/herramientas/': '/articulos/herramientas/',
    '/categoria/jugadores/':   '/articulos/jugadores/',
    '/generador-reportes-nba/': '/herramientas/generador-reportes-nba/',
    '/2025/06/20/generador-de-reportes-de-la-nba/': '/herramientas/generador-reportes-nba/',
    '/2024/09/08/glosario-de-basketball-analytics/': '/glosario/',
    // URL propia y estable para la suscripción (perfil de X, firmas, hilos). Debe coincidir con
    // NEWSLETTER_URL de src/consts.ts; si cambia de plataforma, se cambia solo aquí.
    '/newsletter/': 'https://basketmatica.beehiiv.com',
  },
  trailingSlash: 'always',
  // Astro 7 usa 'jsx' por defecto, que borra el espacio cuando entre un texto y un enlace solo hay
  // un salto de línea. Con true se conserva, como hasta Astro 6.
  compressHTML: true,
  integrations: [mdx(), sitemap()],
  fonts: [
    font('--font-display', 'Space Grotesk', ['system-ui', 'sans-serif'],
      faces('@fontsource-variable/space-grotesk', 'space-grotesk', '300 700')),
    font('--font-body', 'Source Serif 4', ['Georgia', 'serif'], [
      ...faces('@fontsource-variable/source-serif-4', 'source-serif-4', '200 900'),
      ...faces('@fontsource-variable/source-serif-4', 'source-serif-4', '200 900', 'italic'),
    ]),
    font('--font-mono', 'IBM Plex Mono', ['ui-monospace', 'monospace'], [
      ...faces('@fontsource/ibm-plex-mono', 'ibm-plex-mono', '400'),
      ...faces('@fontsource/ibm-plex-mono', 'ibm-plex-mono', '500'),
    ]),
  ],
  markdown: {
    shikiConfig: { theme: 'github-light', wrap: true },
    // Procesador remark/rehype clásico (Astro 7 usa Sätteri por defecto, sin estos plugins).
    processor: unified({
      // Fórmulas $$…$$ renderizadas en build (KaTeX), sin JS en cliente.
      remarkPlugins: [remarkMath],
      // Notación única de siglas (leyenda en el glosario). Las fórmulas usan \FGA, \MP…
      rehypePlugins: [[rehypeKatex, { macros: KATEX_MACROS }], rehypeCaptions],
    }),
  },
});
