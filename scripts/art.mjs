// Puts a finished illustration into a project, recoloured to a style's tokens and credited in
// assets/README.md. Every piece comes from an illustrator's openly licensed set (all CC0):
//   doodle   Open Doodles by Pablo Stanley: 33 scenes of people (registry/art/open-doodles/)
//   person   a portrait from DiceBear: Open Peeps (Pablo Stanley), Notionists (Zoish) or Lorelei (Lisa Wischofsky)
//   emoji    Microsoft's Fluent Emoji (flat), MIT: about 1,500 animals, foods, sports, objects and
//            people, for mascots, rewards, badges and the things a screen is about
//
//   npm run art -- --list
//   npm run art -- --find <words>                         emoji names, e.g. --find frog
//   npm run art -- <slug> <style> doodle <name> [file]
//   npm run art -- <slug> <style> person <seed> [file] [--set open-peeps|notionists|lorelei] [--no-bg]
//   npm run art -- <slug> <style> emoji <name> [file] [--native]
// Emoji are redrawn in the style's colours (ink, accent and white, keeping their light and shade)
// so they look made for the style; --native keeps Microsoft's colours.
// The seed is any word (a name works): the same seed always gives the same face. Portraits sit
// on a circle of the style's soft accent (always light, so line art reads on dark styles too);
// --no-bg leaves it out.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOODLES = path.join(ROOT, 'registry', 'art', 'open-doodles');
const argv = process.argv.slice(2);
const flag = (name) => {
  const i = argv.indexOf(`--${name}`);
  return i < 0 ? undefined : argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true;
};
const pos = argv.filter((a, i) => !a.startsWith('--') && !(i > 0 && argv[i - 1] === '--set'));
const doodles = (await fs.readdir(DOODLES)).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)).sort();
const emoji = () => {
  try {
    return createRequire(import.meta.url)('@iconify-json/fluent-emoji-flat/icons.json').icons;
  } catch {
    console.error('Emoji need the Fluent Emoji package. Run `npm install` first.');
    process.exit(1);
  }
};

if (argv.includes('--find')) {
  const words = pos.map((w) => w.toLowerCase());
  const hits = Object.keys(emoji())
    .filter((n) => !/-(light|medium-light|medium|medium-dark|dark)$/.test(n) && words.every((w) => n.includes(w)))
    .sort((a, b) => a.length - b.length || a.localeCompare(b));
  console.log(hits.length ? hits.slice(0, 60).join('\n') : `No emoji matches "${words.join(' ')}". Try a plainer word (dog, ball, cake, bike).`);
  process.exit(0);
}
if (argv.includes('--list') || pos.length < 4) {
  if (!argv.includes('--list')) console.error('Usage: npm run art -- <slug> <style> doodle|person|emoji <name-or-seed> [file] [--set …] [--native]\n');
  console.log(`doodle  (Open Doodles, scenes of people): ${doodles.join(', ')}`);
  console.log('person  (portraits; --set open-peeps (default, hand-drawn), notionists (line art), lorelei (soft, rounded)): any seed word, e.g. a name');
  console.log('emoji   (Fluent Emoji: animals for mascots, sport, food, objects, rewards): npm run art -- --find <word> to look one up');
  process.exit(argv.includes('--list') ? 0 : 1);
}
const [slug, styleId, kind, seed, fileArg] = pos;

// The style's colours, from the project's own style or the shared one.
let css = '';
for (const f of [path.join(ROOT, 'projects', slug, 'styles', styleId, 'tokens.css'), path.join(ROOT, 'styles', styleId, 'tokens.css')]) css ||= await fs.readFile(f, 'utf8').catch(() => '');
if (!css) {
  console.error(`No tokens.css for style "${styleId}" in projects/${slug}/styles/ or styles/.`);
  process.exit(1);
}
const tok = Object.fromEntries([...css.matchAll(/--color-([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\b/g)].map((m) => [m[1], m[2].toLowerCase()]));
const mix = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
const accent = tok.accent;
const ink = tok.text;
const lum = (c) => (parseInt(c.slice(1, 3), 16) * 0.3 + parseInt(c.slice(3, 5), 16) * 0.59 + parseInt(c.slice(5, 7), 16) * 0.11) / 255;
// The circle behind a portrait: the soft accent, or a light tint of the accent when that is dark.
const softTok = tok['accent-soft'] || mix(accent, '#ffffff', 0.8);
const soft = lum(softTok) > 0.6 ? softTok : mix(accent, '#ffffff', 0.78);

let svg;
let credit;
const name = (fileArg || `${kind}-${seed}`).toLowerCase().replace(/\.svg$/, '').replace(/[^a-z0-9-]+/g, '-');

if (kind === 'doodle') {
  if (!doodles.includes(seed)) {
    console.error(`No doodle "${seed}". Choose from: ${doodles.join(', ')}`);
    process.exit(1);
  }
  // Open Doodles use three colours: black line, a pink and a darker pink.
  svg = (await fs.readFile(path.join(DOODLES, `${seed}.svg`), 'utf8'))
    .replace(/#FF5678/gi, accent)
    .replace(/#CF536D/gi, mix(accent, ink, 0.3))
    .replace(/#000000/g, ink)
    .replace(/<\?xml[^>]*>\s*/, '')
    .replace(/<!-- Generator:[^>]*-->\s*/, '');
  credit = 'Open Doodles by Pablo Stanley (opendoodles.com), CC0';
} else if (kind === 'emoji') {
  const icon = emoji()[seed];
  if (!icon) {
    console.error(`No emoji "${seed}". Look one up with npm run art -- --find ${seed.split('-')[0]}`);
    process.exit(1);
  }
  let body = icon.body;
  if (!argv.includes('--native')) {
    // Each colour keeps its place in the emoji's own light and shade, around the style's accent: the
    // emoji's middle tone becomes the accent, darker tones lean towards ink, lighter ones towards white.
    // On a dark style the text is light, so shadows come from whichever of text and background is darker.
    const dark = [ink, tok.bg].filter(Boolean).sort((x, y) => lum(x) - lum(y))[0];
    const full = (c) => (c.length === 4 ? '#' + [...c.slice(1)].map((d) => d + d).join('') : c).toLowerCase();
    const tones = [...new Set((body.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi) || []).map(full))].map(lum).filter((l) => l >= 0.16 && l <= 0.97);
    const lo = Math.min(...tones);
    const hi = Math.max(...tones);
    // A light accent (a yellow) has little room above it, so its highlights lighten less.
    const lift = Math.min(0.75, Math.max(0.3, 1.5 * (1 - lum(accent))));
    const mid = tones.reduce((a, b) => a + b, 0) / (tones.length || 1);
    body = body.replace(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi, (c) => {
      const l = lum(full(c));
      if (l < 0.16) return dark;
      if (l > 0.97) return '#ffffff';
      if (l < mid) return mix(dark, accent, 0.62 + 0.38 * ((l - lo) / (mid - lo || 1)));
      return mix(accent, '#ffffff', lift * ((l - mid) / (hi - mid || 1)));
    });
  }
  svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 32 32">${body}</svg>`;
  credit = `Fluent Emoji by Microsoft (github.com/microsoft/fluentui-emoji), MIT${argv.includes('--native') ? '' : ', recoloured'}`;
} else if (kind === 'person') {
  const { createAvatar } = await import('@dicebear/core').catch(() => {
    console.error('Portraits need DiceBear. Run `npm install` first.');
    process.exit(1);
  });
  const hex = (c) => c.replace('#', '');
  const set = flag('set') || 'open-peeps';
  const styles = { 'open-peeps': 'Open Peeps by Pablo Stanley', notionists: 'Notionists by Zoish', lorelei: 'Lorelei by Lisa Wischofsky' };
  if (!styles[set]) {
    console.error(`--set must be one of ${Object.keys(styles).join(', ')}`);
    process.exit(1);
  }
  const style = await import(`@dicebear/${set}`);
  const opts = { seed, ...(!argv.includes('--no-bg') ? { backgroundColor: [hex(soft)], backgroundType: ['solid'], radius: 50 } : {}) };
  if (set === 'open-peeps') {
    // Friendly faces only, and no masks, eyepatches or other props unless asked for.
    Object.assign(opts, { clothingColor: [hex(accent)], face: ['calm', 'cheeky', 'cute', 'driven', 'explaining', 'smile', 'smileBig', 'smileLOL', 'smileTeethGap'], maskProbability: 0, accessoriesProbability: 0 });
  }
  if (set === 'notionists') Object.assign(opts, { gestureProbability: 0, bodyIconProbability: 0 });
  svg = createAvatar(style, opts).toString();
  credit = `${styles[set]}, via DiceBear (dicebear.com), CC0`;
} else {
  console.error('Kind must be doodle, person or emoji. npm run art -- --list shows what there is.');
  process.exit(1);
}

svg = svg.replace(/<svg\b/, `<!-- registry art: ${credit} -->\n<svg`);
const dir = path.join(ROOT, 'projects', slug, 'assets', styleId);
await fs.mkdir(dir, { recursive: true });
await fs.writeFile(path.join(dir, `${name}.svg`), svg);

const readme = path.join(ROOT, 'projects', slug, 'assets', 'README.md');
let text = await fs.readFile(readme, 'utf8').catch(() => "# Assets\n\nImages used by the project's styles.\n");
const used = argv.filter((a) => a.startsWith('--')).map((a) => (flag(a.slice(2)) === true ? a : `${a} ${flag(a.slice(2))}`)).join(' ');
const line = `- \`${styleId}/${name}.svg\`: ${credit}. Made with \`npm run art -- ${slug} ${styleId} ${kind} ${seed} ${name}${used ? ' ' + used : ''}\`.`;
text = text.split('\n').filter((l) => !l.includes(`\`${styleId}/${name}.svg\``)).join('\n').replace(/\n*$/, '\n');
if (!/\n- [^\n]*\n$/.test(text)) text += '\n';
await fs.writeFile(readme, text + line + '\n');
console.log(`Saved projects/${slug}/assets/${styleId}/${name}.svg (${credit})`);
console.log(`Show it with <img src="../assets/${styleId}/${name}.svg" alt="…">, and look at it before you use it.`);
