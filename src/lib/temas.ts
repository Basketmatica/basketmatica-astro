// Icono de cada tema del archivo de hilos. hilos.ts guarda el tema como emoji y aquí se traduce
// a los iconos de la web.
import type { IconName } from '../components/Icon.astro';

const ICONS: Record<string, IconName> = {
  '🏀': 'ball',
  '🛡️': 'shield',
  '🧠': 'chart',
  '💻': 'cpu',
  '⚕️': 'pulse',
};

export const temaIcon = (emoji: string): IconName => ICONS[emoji] ?? 'book';
