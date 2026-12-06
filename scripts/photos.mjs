// Finds openly licensed photos for a mood board and pins them, credit and licence included.
// Searches Openverse (api.openverse.org: Flickr, Wikimedia Commons and other open collections),
// downloads a 600px copy of each result into projects/<slug>/moodboard/images/, and adds a
// "photo" pin to moodboard.json. You then look at every new image and delete the pins that
// don't fit: a search returns what matches the words, not what matches the mood.
//   npm run photos -- <slug> <board> "<search words>" [count]
//   add --screens to keep only licences safe to crop into mockups (CC0, CC BY, public domain)
//   npm run photos -- <slug> --remove <pin-id> [<pin-id> …]   deletes pins and their files
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const forScreens = args.includes('--screens');
const [slug, boardId, query, countArg] = args.filter((a) => !a.startsWith('--'));

if (args.includes('--remove')) {
  const ids = new Set(args.slice(args.indexOf('--remove') + 1));
  const f = path.join(ROOT, 'projects', args[0], 'moodboard', 'moodboard.json');
  const b = JSON.parse(await fs.readFile(f, 'utf8'));
  for (const p of b.pins.filter((x) => ids.has(x.id))) {
    if (p.file) await fs.rm(path.join(path.dirname(f), p.file), { force: true });
    console.log(`- ${p.id}  ${p.caption || ''}`);
  }
  b.pins = b.pins.filter((x) => !ids.has(x.id));
  await fs.writeFile(f, JSON.stringify(b, null, 2) + '\n');
  process.exit(0);
}
if (!slug || !boardId || !query) {
  console.error('Usage: npm run photos -- <slug> <board> "<search words>" [count] [--screens]');
  process.exit(1);
}
const count = Math.min(20, Number(countArg) || 6);
const UA = { 'User-Agent': 'workflow-moodboard/0.1 (design research tool)' };

const dir = path.join(ROOT, 'projects', slug, 'moodboard');
const file = path.join(dir, 'moodboard.json');
let board;
try {
  board = JSON.parse(await fs.readFile(file, 'utf8'));
} catch {
  board = { title: '', created: new Date().toISOString().slice(0, 10), summary: '', boards: [], pins: [] };
}
board.boards ||= [];
board.pins ||= [];
if (!board.boards.some((b) => b.id === boardId)) board.boards.push({ id: boardId, name: boardId });
const have = new Set(board.pins.map((p) => p.openverse).filter(Boolean));

const params = new URLSearchParams({ q: query, page_size: '20', mature: 'false' });
if (forScreens) params.set('license', 'cc0,by,pdm');
else params.set('license_type', 'commercial');
const res = await fetch(`https://api.openverse.org/v1/images/?${params}`, { headers: UA });
if (!res.ok) {
  console.error(`Openverse search failed: ${res.status}. Try again in a minute, or with other words.`);
  process.exit(1);
}
const results = (await res.json()).results || [];

await fs.mkdir(path.join(dir, 'images'), { recursive: true });
const added = [];
for (const r of results) {
  if (added.length >= count) break;
  if (have.has(r.id)) continue;
  // Logos and brand marks aren't mood; skip anything that says it is one.
  if (/\blogo\b|\bbrand\b|\bicon\b/i.test(`${r.title} ${(r.tags || []).map((t) => t.name).join(' ')}`)) continue;
  // The 600px thumbnail, or the original when there's no thumbnail and it's a small JPEG.
  const jpeg = (x) => x?.ok && /^image\/jpe?g/.test(x.headers.get('content-type') || '');
  let img = await fetch(r.thumbnail, { headers: UA }).catch(() => null);
  if (!jpeg(img) && r.filesize && r.filesize < 2_500_000) img = await fetch(r.url, { headers: UA }).catch(() => null);
  if (!jpeg(img)) continue;
  const short = r.id.slice(0, 8);
  const rel = `images/${boardId}-${short}.jpg`;
  await fs.writeFile(path.join(dir, rel), Buffer.from(await img.arrayBuffer()));
  const licence = `CC ${r.license.toUpperCase()}${r.license_version ? ` ${r.license_version}` : ''}`.replace('CC PDM', 'Public domain').replace('CC CC0', 'CC0');
  const pin = {
    id: `${boardId}-${short}`,
    board: boardId,
    kind: 'photo',
    file: rel,
    caption: (r.title || query).replace(/<[^>]+>/g, '').trim(),
    credit: `${r.creator || 'Unknown'} · ${licence}`,
    source: r.foreign_landing_url,
    license: `cc-${r.license}`,
    openverse: r.id,
  };
  board.pins.push(pin);
  added.push(pin);
}

await fs.writeFile(file, JSON.stringify(board, null, 2) + '\n');
if (!added.length) console.log(`No new photos for "${query}". Try other words: a place, a material, a moment, not a product name.`);
for (const p of added) console.log(`+ ${p.id}  ${p.caption}  (${p.credit})`);
console.log(`\nAdded ${added.length} pin(s) to board "${boardId}". Open every new image in moodboard/images/ and delete the pins that don't fit, with their files.`);
if (!forScreens) console.log('Some are CC BY-SA: fine on the board. For photos you will crop into screens, search again with --screens.');
