// Prints a registry component (registry/components/<id>.html) ready to paste into a screen: its
// CSS, the CSS of every component it uses, and its example markup. Everything is built on the
// style tokens, so it takes on whichever style's tokens.css the screen links.
//   npm run component -- --list
//   npm run component -- <id> [<id> …]
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'registry', 'components');
const { components } = JSON.parse(await fs.readFile(path.join(ROOT, 'registry', 'index.json'), 'utf8'));
const byId = Object.fromEntries(components.map((c) => [c.id, c]));
const ids = process.argv.slice(2).filter((a) => !a.startsWith('--'));

if (process.argv.includes('--list') || !ids.length) {
  if (!process.argv.includes('--list')) console.error('Usage: npm run component -- <id> [<id> …]   or   npm run component -- --list\n');
  let cat = '';
  for (const c of components) {
    if (c.category !== cat) console.log(`\n${(cat = c.category)}`);
    console.log(`  ${c.id.padEnd(16)}${c.description}`);
  }
  process.exit(ids.length || process.argv.includes('--list') ? 0 : 1);
}

const unknown = ids.filter((id) => !byId[id]);
if (unknown.length) {
  console.error(`No component ${unknown.map((u) => `"${u}"`).join(', ')}. npm run component -- --list shows them all.`);
  process.exit(1);
}

// Every component asked for plus what they use, dependencies first, each once.
const order = [];
const visit = (id) => {
  if (order.includes(id)) return;
  for (const dep of byId[id].uses || []) visit(dep);
  order.push(id);
};
ids.forEach(visit);

const css = (html, id) => html.match(new RegExp(`/\\* ---- component: ${id} ---- \\*/\\n([\\s\\S]*?)/\\* ---- end ---- \\*/`))?.[1].trim() || '';
const files = Object.fromEntries(await Promise.all(order.map(async (id) => [id, await fs.readFile(path.join(DIR, `${id}.html`), 'utf8')])));

console.log('/* Paste into the screen\'s <style>. Every var() here is defined for every style: the --color-* tokens\n   come from the style\'s tokens.css, and --color-accent-ink (the accent dark enough to read as text)\n   from styles/base.css. */');
for (const id of order) console.log(`\n/* ${byId[id].name}${ids.includes(id) ? '' : ` (used by ${ids.filter((x) => (byId[x].uses || []).includes(id)).join(', ') || 'a dependency'})`} */\n${css(files[id], id)}`);

for (const id of ids) {
  const html = files[id];
  const examples = [...html.matchAll(/<p class="reg-label">([^<]*)<\/p>\s*<!-- example -->\n([\s\S]*?)<!-- \/example -->/g)];
  console.log(`\n<!-- ${byId[id].name}: example markup. Swap in the brief's content; images point at the registry's demo art, so replace them with your project's assets. -->`);
  for (const [, label, markup] of examples) console.log(`\n<!-- ${label} -->\n${markup.trim()}`);
}
