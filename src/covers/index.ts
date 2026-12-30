// Portadas generadas, por slug: el nombre del fichero del artículo (o de la herramienta o página).
// Orden de preferencia en la web: portada de aquí → heroImage del artículo → portada de la
// categoría. Cada una se genera en claro y en oscuro (ver kit.ts).
import { CATEGORY_NAMES, categorySlug } from '../lib/urls';
import { clustering } from './clustering';
import { draft } from './draft';
import { spreadsheet } from './excel';
import { reliability } from './fiabilidad';
import { hezonja } from './hezonja';
import { olympics } from './jjoo';
import type { Cover, Theme } from './kit';
import { lebron } from './lebron';
import { archive, categoryCover, glossary } from './paginas';
import { pythagorean } from './pitagorica';
import { prediction } from './prediccion';
import { rapm } from './rapm';
import { socialImpact } from './redes';
import { reportAcb, reportNba } from './report';
import { first69 } from './teoria69';

export { THEMES, type Theme } from './kit';

const categoryKey = (category: string) => `categoria-${categorySlug(category)}`;

export const covers: Record<string, Cover | undefined> = {
  // Artículos
  'analisis-del-impacto-social-y-su-relacion-con-el-rendimiento-deportivo-en-la-nba': socialImpact,
  'casos-de-uso-1-es-posible-predecir-resultados-de-la-nba-con-modelos-de-aprendizaje-automatico': prediction,
  'como-se-corono-lebron-james-como-maximo-anotador-de-la-historia': lebron,
  'cuanto-importa-anotar-primero-la-teoria-del-69-y-otras-claves-en-el-baloncesto-europeo': first69,
  'detras-de-los-jjoo-datos-e-historias-del-baloncesto-olimpico': olympics,
  'en-busca-de-la-fabrica-de-talento-analisis-de-los-picks-del-draft-de-distintas-universidades-de-la-ncaa': draft,
  'estabilizacion-metricas-acb': reliability,
  'expectativa-pitagorica-acb': pythagorean,
  'hezonja-mvp-2025-26': hezonja,
  'rapm-acb': rapm,
  'revolucionando-las-posiciones-del-baloncesto-cluster-para-la-clasificacion-de-jugadores-segun-sus-habilidades': clustering,
  'todoterreno-excel-aplicado-al-analisis-de-datos-en-el-baloncesto': spreadsheet,
  // Herramientas (el artículo de presentación del generador ACB comparte la suya)
  'generador-reportes-acb': reportAcb,
  'generador-reportes-nba': reportNba,
  // Páginas
  glosario: glossary,
  'archivo-basketmatica': archive,
  ...Object.fromEntries(CATEGORY_NAMES.map((name) => [categoryKey(name), categoryCover(name)])),
};

/** Portada que toca: la propia; sin ella ni imagen, la de la categoría. */
export function coverKey(slug: string, image?: unknown, category?: string): string | undefined {
  if (covers[slug]) return slug;
  return !image && category ? categoryKey(category) : undefined;
}

export const coverName = (key: string, theme: Theme, width = 1200) =>
  `${key}${theme === 'dark' ? '-dark' : ''}${width === 1200 ? '' : `-${width}`}`;
export const coverSrc = (key: string, theme: Theme, width = 1200) => `/portadas/${coverName(key, theme, width)}.webp`;
export const coverSrcSet = (key: string, theme: Theme) => `${coverSrc(key, theme, 600)} 600w, ${coverSrc(key, theme)} 1200w`;
/** Tarjeta social: siempre la clara. */
export const coverSocial = (key?: string) => (key && covers[key] ? `/portadas/${key}.png` : undefined);
