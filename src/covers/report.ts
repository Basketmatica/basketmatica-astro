// Generadores de reportes: se escribe un nombre y sale el informe. La hoja reproduce la primera
// página del informe de ejemplo que se descarga en la web (public/files), con sus cifras.
// La hoja es un PDF: sigue siendo clara también en la portada oscura.
import { M, PALETTES, hexField, mark, text, type Cover, type Palette } from './kit';

/** Percentil frente a la liga; `style` marca las métricas de estilo de juego, sin juicio. */
type Bar = [label: string, percentile: number, style?: boolean];

interface Report {
  alt: string;
  eyebrow: string;
  league: string;
  season: string;
  player: string;
  bio: string;
  headline: string;
  stats: [value: string, label: string][];
  left: Bar[];
  right: Bar[];
}

const PAGE = { x: 630, y: 46, w: 460, h: 620 };
const P = PALETTES.light;

function bar(x: number, y: number, [label, percentile, style]: Bar): string {
  const track = 96;
  const width = Math.max(4, (percentile / 100) * track);
  const color = percentile >= 65 ? P.teal : percentile >= 35 ? '#B3A78F' : P.clay;
  const fill = style
    ? `<rect x="${x + 72}" y="${y - 8}" width="${width}" height="8" fill="none" stroke="${P.inkSoft}" stroke-width="1.5"/>`
    : `<rect x="${x + 72}" y="${y - 8}" width="${width}" height="8" fill="${color}"/>`;
  return text(x, y, label, { size: 13, weight: 700, fill: P.ink })
    + `<rect x="${x + 72}" y="${y - 8}" width="${track}" height="8" fill="${P.line}"/>${fill}`
    + `<rect x="${x + 72 + track / 2}" y="${y - 11}" width="1.5" height="14" fill="${P.inkSoft}"/>`
    + text(x + 194, y, String(percentile), { size: 13, fill: P.inkSoft, anchor: 'end' });
}

/** Líneas grises en lugar de párrafos: la portada no necesita texto que no se va a leer. */
const lines = (x: number, y: number, widths: number[], gap = 14) =>
  widths.map((w, i) => `<rect x="${x}" y="${y + i * gap}" width="${w}" height="6" rx="3" fill="${P.muted}" opacity=".7"/>`).join('');

function page(r: Report, sheet: string): string {
  const { x, y, w, h } = PAGE;
  const left = x + 30;
  const inner = w - 60;
  const box = (inner - 4 * 8) / 5;
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${sheet}" stroke="${P.muted}" stroke-width="1.5"/>`
    + text(left, y + 42, `INFORME DE SCOUTING · ${r.league.toUpperCase()} · ${r.season}`, { size: 12, weight: 700, fill: P.teal, spacing: 1.5 })
    + text(left, y + 82, r.player, { size: 36, weight: 700, fill: P.brand })
    + text(left, y + 106, r.bio, { size: 15, fill: P.inkSoft })
    + mark(x + w - 78, y + 62, 48, P.brand)
    + `<rect x="${left}" y="${y + 122}" width="${inner}" height="40" rx="4" fill="${P.court}"/>`
    + text(left + 12, y + 147, r.headline, { size: 14, weight: 700, fill: P.courtInk });
  r.stats.forEach(([value, label], i) => {
    const bx = left + i * (box + 8);
    out += `<rect x="${bx}" y="${y + 174}" width="${box}" height="62" rx="5" fill="${P.bg}" stroke="${P.line}"/>`
      + text(bx + box / 2, y + 204, value, { size: 23, weight: 700, fill: P.ink, anchor: 'middle' })
      + text(bx + box / 2, y + 224, label, { size: 11, weight: 700, fill: P.inkSoft, anchor: 'middle' });
  });
  out += text(left, y + 270, 'Frente a la liga', { size: 18, weight: 700, fill: P.brand })
    + `<rect x="${left}" y="${y + 280}" width="${inner}" height="2" fill="${P.teal}"/>`;
  r.left.forEach((b, i) => (out += bar(left, y + 306 + i * 23, b)));
  r.right.forEach((b, i) => (out += bar(left + 206, y + 306 + i * 23, b)));
  out += text(left, y + 486, 'Lectura', { size: 18, weight: 700, fill: P.brand })
    + `<rect x="${left}" y="${y + 495}" width="${inner}" height="2" fill="${P.teal}"/>`
    + lines(left, y + 510, [inner, inner - 24, inner - 8]);
  [P.teal, P.clay, P.ball].forEach((color, i) => {
    const bw = (inner - 16) / 3;
    const bx = left + i * (bw + 8);
    out += `<rect x="${bx}" y="${y + 558}" width="${bw}" height="3" fill="${color}"/>`
      + lines(bx + 4, y + 572, [bw - 16, bw - 34, bw - 24], 12);
  });
  return out;
}

function report(r: Report): Cover {
  return {
    alt: r.alt,
    draw(c: Palette) {
      const cx = PAGE.x + PAGE.w / 2;
      const cy = PAGE.y + PAGE.h / 2;
      // En oscuro la hoja se apaga un poco para no deslumbrar.
      const sheet = c.bg === P.bg ? P.surface : P.courtInk;
      const chip = (x: number, width: number, label: string, solid = false) =>
        `<rect x="${x}" y="452" width="${width}" height="52" rx="26" fill="${solid ? c.brand : 'none'}" stroke="${c.brand}" stroke-width="2"/>`
        + text(x + width / 2, 486, label, { size: 22, weight: 700, fill: solid ? c.bg : c.brand, anchor: 'middle' });
      return hexField(0, 675, 520, c.brand, 0.2)
        + text(M, 130, r.eyebrow, { size: 28, weight: 700, fill: c.dataInk, spacing: 3 })
        + text(M, 196, 'Escribe un nombre', { size: 46, weight: 700, fill: c.brand })
        + text(M, 250, 'y descarga el informe', { size: 46, weight: 700, fill: c.brand })
        + `<rect x="${M}" y="306" width="450" height="92" rx="46" fill="${c.surface}" stroke="${c.brand}" stroke-width="3"/>`
        + `<circle cx="${M + 50}" cy="349" r="15" fill="none" stroke="${c.brand}" stroke-width="5"/>`
        + `<path d="M${M + 61} 360 l13 13" stroke="${c.brand}" stroke-width="5" stroke-linecap="round"/>`
        + text(M + 94, 364, r.player, { size: 36, weight: 700, fill: c.ink })
        + `<rect x="${M + 108 + r.player.length * 20}" y="330" width="4" height="44" fill="${c.data}"/>`
        + chip(M, 214, 'PDF · 2 páginas', true)
        + chip(M + 230, 172, 'Percentiles')
        + `<g transform="rotate(5 ${cx} ${cy}) translate(46 4)"><rect x="${PAGE.x}" y="${PAGE.y}" width="${PAGE.w}" height="${PAGE.h}" rx="6" fill="${sheet}" stroke="${P.muted}" stroke-width="1.5"/></g>`
        + `<g transform="rotate(-2.5 ${cx} ${cy})">${page(r, sheet)}</g>`
        + mark(M, 578, 66, c.brand);
    },
  };
}

export const reportAcb = report({
  alt: 'Buscador con el nombre de Facu Campazzo junto a su informe de scouting en PDF, con estadísticas y percentiles frente a la liga',
  eyebrow: 'SCOUTING EN PDF · ACB',
  league: 'Liga Endesa',
  season: '2026-27',
  player: 'Facu Campazzo',
  bio: 'Base · Real Madrid · #7',
  headline: 'Base generador de juego con alta eficiencia ofensiva',
  stats: [['19:00', 'MIN'], ['10,9', 'PTS'], ['1,9', 'REB'], ['6,1', 'AST'], ['14,2', 'VAL']],
  left: [['Puntos/40', 80], ['TS%', 79], ['USG%', 70, true], ['3PAr', 84, true], ['FTr', 25, true], ['STL%', 85], ['BLK%', 16]],
  right: [['AST%', 99], ['TOV%', 21], ['AST/BP', 96], ['ORB%', 56], ['DRB%', 4]],
});

export const reportNba = report({
  alt: 'Buscador con el nombre de Santi Aldama junto a su informe de scouting en PDF, con estadísticas y percentiles frente a la liga',
  eyebrow: 'SCOUTING EN PDF · NBA',
  league: 'NBA',
  season: '2026-27',
  player: 'Santi Aldama',
  bio: 'Alero / ala-pívot · Dallas Mavericks · #34',
  headline: 'Alero eficiente en rol secundario',
  stats: [['16,5', 'MIN'], ['7,4', 'PTS'], ['3,6', 'REB'], ['1,3', 'AST'], ['0,5', 'REC']],
  left: [['Puntos/36', 54], ['TS%', 77], ['USG%', 47, true], ['3PAr', 50, true], ['FTr', 35, true], ['STL%', 46], ['BLK%', 32]],
  right: [['AST%', 38], ['TOV%', 34], ['AST/TO', 22], ['REB%', 74]],
});
