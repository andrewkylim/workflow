// Remix two styles: one style's layouts and components with another's colours (and, with
// --type, its fonts). Screens use only tokens, so a remix is the first style's screens pointed
// at new tokens: no screen is rewritten. It adds the remix as a project style and an Explore row.
//   npm run remix -- <slug> <layout-style> <colour-style> [new-id] [--type]
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const takeType = args.includes('--type');
const [slug, layoutId, colourId, newArg] = args.filter((a) => !a.startsWith('--'));
if (!slug || !layoutId || !colourId) {
  console.error('Usage: npm run remix -- <slug> <layout-style> <colour-style> [new-id] [--type]');
  process.exit(1);
}
const dir = path.join(ROOT, 'projects', slug);
const newId = newArg || `${layoutId}-x-${colourId}`;
const read = (f) => fs.readFile(f, 'utf8').catch(() => null);

// A style is the project's own or a shared one.
async function style(id) {
  const own = path.join(dir, 'styles', id);
  const shared = path.join(ROOT, 'styles', id);
  const css = (await read(path.join(own, 'tokens.css'))) ?? (await read(path.join(shared, 'tokens.css')));
  if (css === null) {
    console.error(`No style "${id}" in projects/${slug}/styles/ or styles/.`);
    process.exit(1);
  }
  const md = (await read(path.join(own, 'style.md'))) ?? (await read(path.join(shared, 'style.md'))) ?? '';
  const index = JSON.parse((await read(path.join(dir, 'styles', 'index.json'))) || '{"styles":[]}').styles;
  const sharedIndex = JSON.parse(await read(path.join(ROOT, 'styles', 'index.json'))).styles;
  const entry = index.find((s) => s.id === id) || sharedIndex.find((s) => s.id === id) || { id, name: id };
  return { css, md, entry, own: index.some((s) => s.id === id) };
}
const L = await style(layoutId);
const C = await style(colourId);

// The layout style's tokens with the colour style's colours (and fonts, with --type).
const values = (css, prefix) => Object.fromEntries([...css.matchAll(new RegExp(`(--${prefix}[a-z0-9-]*)\\s*:\\s*([^;]+);`, 'g'))].map((m) => [m[1], m[2].trim()]));
let css = L.css;
const swap = (prefix) => {
  const from = values(C.css, prefix);
  css = css.replace(new RegExp(`(--${prefix}[a-z0-9-]*)(\\s*:\\s*)([^;]+);`, 'g'), (all, name, sep) => (name in from ? `${name}${sep}${from[name]};` : all));
};
swap('color-');
if (takeType) {
  swap('font-');
  const imports = (s) => s.match(/^@import[^\n]*\n/gm) || [];
  for (const line of imports(css)) css = css.replace(line, '');
  css = imports(C.css).join('') + css;
}
css = `/* Remix: ${L.entry.name}'s layouts with ${C.entry.name}'s colours${takeType ? ' and fonts' : ''} (npm run remix). */\n` + css;

const sd = path.join(dir, 'styles', newId);
await fs.mkdir(sd, { recursive: true });
await fs.writeFile(path.join(sd, 'tokens.css'), css);
const name = `${L.entry.name} × ${C.entry.name}`;
await fs.writeFile(
  path.join(sd, 'style.md'),
  `# ${name}\n\nA remix: ${L.entry.name}'s layouts, components and Signature, with ${C.entry.name}'s colours${takeType ? ' and type' : ''}. Follow ${L.entry.name}'s rules below; take colour${takeType ? ' and type' : ''} only from this style's tokens.\n\n**Remix of:** \`${layoutId}\` (layout) and \`${colourId}\` (colour${takeType ? ', type' : ''}).\n\n---\n\n${L.md.replace(/^# .*\n/, '')}`,
);

// The project's style index.
const indexFile = path.join(dir, 'styles', 'index.json');
const index = JSON.parse((await read(indexFile)) || '{"styles":[]}');
const swatch = (n) => values(css, 'color-')[`--color-${n}`];
const fonts = takeType ? C.entry.fonts : L.entry.fonts;
index.styles = index.styles.filter((s) => s.id !== newId);
index.styles.push({
  id: newId,
  name,
  summary: `${L.entry.name}'s layouts with ${C.entry.name}'s colours${takeType ? ' and type' : ''}.`,
  swatches: ['bg', 'surface', 'text', 'accent', 'accent-soft'].map(swatch).filter((h) => /^#[0-9a-f]{6}$/i.test(h || '')),
  ...(fonts ? { fonts } : {}),
  role: 'remix',
  from: [layoutId, colourId],
  why: `Remixed on request from ${L.entry.name} and ${C.entry.name}.`,
  basis: L.entry.basis || [],
});
await fs.writeFile(indexFile, JSON.stringify(index, null, 2) + '\n');

// The layout style's screens, pointed at the new tokens. Previews are redrawn by npm run thumbs.
const src = path.join(dir, layoutId);
const out = path.join(dir, newId);
await fs.mkdir(out, { recursive: true });
let copied = 0;
for (const f of await fs.readdir(src).catch(() => [])) {
  if (!f.endsWith('.html')) continue;
  const html = (await read(path.join(src, f))).replace(/href="[^"]*tokens\.css"/, `href="../styles/${newId}/tokens.css"`).replace(/<title>([^<·]*)·[^<]*<\/title>/, `<title>$1· ${name}</title>`);
  await fs.writeFile(path.join(out, f), html);
  copied++;
}

// An Explore row, under the layout style.
const manifestFile = path.join(dir, 'manifest.json');
const manifest = JSON.parse(await read(manifestFile));
manifest.styles = (manifest.styles || []).filter((s) => s !== newId);
const at = manifest.styles.indexOf(layoutId);
manifest.styles.splice(at < 0 ? manifest.styles.length : at + 1, 0, newId);
manifest.styleNotes = { ...(manifest.styleNotes || {}), [newId]: `Remix: ${L.entry.name}'s layouts with ${C.entry.name}'s colours${takeType ? ' and type' : ''}.` };
await fs.writeFile(manifestFile, JSON.stringify(manifest, null, 2) + '\n');

console.log(`Made style ${newId} (${name}) and ${copied} screen(s) in projects/${slug}/${newId}/.`);
console.log(`Next: npm run check -- ${slug}, npm run thumbs -- ${slug}, then look at every screen: new colours${takeType ? ' and fonts' : ''} in old layouts can break contrast or overflow. Fix in projects/${slug}/${newId}/ only.`);
