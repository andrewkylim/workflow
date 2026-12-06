// Proposes accent colours for a project's direction styles that stand apart from every competitor.
// Reads the competitors' accents from research.json (brand.colors and brand.measured.accent),
// then lists candidate accents by hue that are
//   - far from every competitor accent (the same distance the checker enforces), and
//   - readable: white text on the accent and the accent on a light background (or the reverse for dark)
//     reach 4.5:1 contrast.
//   npm run palette -- <slug>
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slug = process.argv[2];
if (!slug) {
  console.error('Usage: npm run palette -- <slug>');
  process.exit(1);
}
let research;
try {
  research = JSON.parse(await fs.readFile(path.join(ROOT, 'projects', slug, 'research', 'research.json'), 'utf8'));
} catch (err) {
  console.error(`Can't read projects/${slug}/research/research.json: ${err.message}`);
  process.exit(1);
}

const MIN_DISTANCE = 80; // keep in step with checkStylesAgainstResearch in check.mjs
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const dist = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
const chroma = (h) => Math.max(...rgb(h)) - Math.min(...rgb(h));
const lum = (h) => {
  const [r, g, b] = rgb(h).map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
function hsl(h, s, l) {
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  return hex([0, 8, 4].map((n) => 255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)))));
}
const HUES = [
  [0, 'red'], [15, 'vermilion'], [25, 'clay'], [35, 'amber'], [48, 'ochre'], [60, 'olive'], [90, 'leaf'],
  [130, 'green'], [160, 'jade'], [175, 'teal'], [190, 'petrol'], [205, 'ocean'], [220, 'blue'], [235, 'cobalt'],
  [255, 'indigo'], [275, 'violet'], [295, 'plum'], [320, 'magenta'], [340, 'rose'],
];

// Competitor accents: colourful brand colours plus the measured button colour.
const accents = [];
for (const c of research.competitors || []) {
  const own = [...(c.brand?.colors || []), c.brand?.measured?.accent].filter((h) => /^#[0-9a-f]{6}$/i.test(h || '') && chroma(h) > 80);
  for (const h of new Set(own.map((x) => x.toLowerCase()))) accents.push({ hex: h, who: c.name });
}
// Earlier projects' direction accents: a new product shouldn't reuse a past project's look either.
let created = '';
try {
  created = JSON.parse(await fs.readFile(path.join(ROOT, 'projects', slug, 'manifest.json'), 'utf8')).created || '';
} catch {}
for (const other of await fs.readdir(path.join(ROOT, 'projects')).catch(() => [])) {
  if (other === slug) continue;
  const when = JSON.parse(await fs.readFile(path.join(ROOT, 'projects', other, 'manifest.json'), 'utf8').catch(() => '{}')).created || '';
  if (created && when > created) continue;
  const index = JSON.parse(await fs.readFile(path.join(ROOT, 'projects', other, 'styles', 'index.json'), 'utf8').catch(() => '{}'));
  for (const st of index.styles || []) {
    if (st.role !== 'direction') continue;
    const css = await fs.readFile(path.join(ROOT, 'projects', other, 'styles', st.id, 'tokens.css'), 'utf8').catch(() => '');
    const h = css.match(/--color-accent\s*:\s*(#[0-9a-f]{6})/i)?.[1];
    if (h) accents.push({ hex: h.toLowerCase(), who: `${other}/${st.id} (past project)` });
  }
}
console.log(`Competitor and past project accents (${accents.length}):`);
for (const a of accents) console.log(`  ${a.hex}  ${a.who}`);
const fonts = [...new Set((research.competitors || []).flatMap((c) => c.brand?.fonts || []))];
if (fonts.length) console.log(`\nCompetitor fonts (don't use as a direction's display font): ${fonts.join(', ')}`);

function candidates(onLight) {
  const rows = [];
  for (const [h, name] of HUES) {
    // The most vivid colour of this hue that is readable and clear of every competitor:
    // highest saturation first, then the lightness closest to the readable limit.
    let best = null;
    search: for (const s of [0.75, 0.65, 0.55, 0.45]) {
      for (const l of onLight ? [0.42, 0.38, 0.34, 0.3, 0.26] : [0.55, 0.6, 0.65, 0.7]) {
        const c = hsl(h, s, l);
        const ok = onLight ? contrast(c, '#ffffff') >= 4.5 : contrast(c, '#121212') >= 4.5;
        if (!ok) continue;
        const near = accents.reduce((m, a) => (dist(c, a.hex) < m.d ? { d: dist(c, a.hex), who: a.who, hex: a.hex } : m), { d: Infinity });
        if (near.d < MIN_DISTANCE) continue;
        best = { c, near };
        break search;
      }
    }
    if (best) rows.push({ name, ...best });
  }
  return rows;
}

for (const [label, onLight] of [['light backgrounds (white text on the accent)', true], ['dark backgrounds (accent text on near-black)', false]]) {
  console.log(`\nAccents for ${label}:`);
  for (const r of candidates(onLight)) {
    const near = Number.isFinite(r.near.d) ? `nearest competitor ${r.near.who} ${r.near.hex}, distance ${Math.round(r.near.d)}` : 'no competitor accents';
    console.log(`  ${r.c}  ${r.name.padEnd(10)} ${near}`);
  }
}
console.log(`\nPick one per direction, by the feeling it needs (docs/guides/direction.md, section 3). Every colour above passes the checker's distance rule (${MIN_DISTANCE}).`);
