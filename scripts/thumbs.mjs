// Renders a small preview image of every screen at phone and desktop size, so the canvas
// can show the whole grid cheaply (phones can't hold 30 live pages in memory).
// Previews sit next to the screens as <screen>.phone.jpg and <screen>.desktop.jpg and are
// committed, so viewing and deploying never need a browser. Only stale ones are redrawn.
//   npm run thumbs            -> every project
//   npm run thumbs -- <slug>  -> one project
//   npm run thumbs -- --all   -> redraw everything, even if up to date
import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Same sizes as the canvas frames (app/canvas.js). Scale keeps previews small: about 360px wide.
const DEVICES = [
  { id: 'phone', width: 390, height: 844, scale: 0.5 },
  { id: 'desktop', width: 1440, height: 900, scale: 0.25 },
];

const args = process.argv.slice(2);
const force = args.includes('--all');
const only = args.find((a) => !a.startsWith('--'));

let playwright;
try {
  playwright = await import('playwright');
} catch {
  console.error('Previews need Playwright. Run `npm install` first.');
  process.exit(1);
}

async function launch() {
  try {
    return await playwright.chromium.launch();
  } catch {
    // Playwright's own browser isn't downloaded: use an installed Google Chrome instead.
    try {
      return await playwright.chromium.launch({ channel: 'chrome' });
    } catch {
      console.error('No browser found. Install Google Chrome, or run `npx playwright install chromium`.');
      process.exit(1);
    }
  }
}

const mtime = async (p) => (await fs.stat(p).catch(() => null))?.mtimeMs ?? 0;

// Serve the repo over HTTP so screens load their CSS and fonts exactly as on the canvas.
const server = http.createServer(async (req, res) => {
  const file = path.resolve(ROOT, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(ROOT + path.sep)) return res.writeHead(403).end();
  let body;
  try {
    body = await fs.readFile(file);
  } catch {
    return res.writeHead(404).end();
  }
  const text = { '.html': 'text/html', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' }[path.extname(file).toLowerCase()];
  const image = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif' }[path.extname(file).toLowerCase()];
  res.writeHead(200, { 'Content-Type': text ? `${text}; charset=utf-8` : image || 'application/octet-stream' }).end(body);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const slugs = only
  ? [only]
  : (await fs.readdir(path.join(ROOT, 'projects'), { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name);

const baseCss = await mtime(path.join(ROOT, 'styles', 'base.css'));
const jobs = [];
for (const slug of slugs) {
  let manifest;
  try {
    manifest = JSON.parse(await fs.readFile(path.join(ROOT, 'projects', slug, 'manifest.json'), 'utf8'));
  } catch {
    console.warn(`skip ${slug}: no valid manifest.json`);
    continue;
  }
  for (const style of manifest.styles || []) {
    // A project's own style (projects/<slug>/styles/<id>/) or a shared one.
    const tokenFile = (await mtime(path.join(ROOT, 'projects', slug, 'styles', style, 'tokens.css'))) || (await mtime(path.join(ROOT, 'styles', style, 'tokens.css')));
    // A redrawn picture in the style's assets makes its screens stale too.
    const assetDir = path.join(ROOT, 'projects', slug, 'assets', style);
    const assets = await Promise.all((await fs.readdir(assetDir).catch(() => [])).map((f) => mtime(path.join(assetDir, f))));
    const tokens = Math.max(tokenFile, ...assets);
    for (const screen of manifest.screens || []) {
      const html = path.join(ROOT, 'projects', slug, style, `${screen.id}.html`);
      const source = await mtime(html);
      if (!source) continue;
      await addJobs(`projects/${slug}/${style}`, screen.id, Math.max(source, tokens, baseCss));
    }
  }

  // Concepts: phone sketches of each concept's store listing and core screen, in one shared style.
  try {
    const c = JSON.parse(await fs.readFile(path.join(ROOT, 'projects', slug, 'concepts', 'concepts.json'), 'utf8'));
    const tokens = await mtime(path.join(ROOT, 'styles', String(c.style), 'tokens.css'));
    for (const k of c.concepts || []) {
      const folder = `projects/${slug}/concepts/${k.id}`;
      for (const id of ['listing', k.core?.id].filter(Boolean)) {
        const source = await mtime(path.join(ROOT, folder, `${id}.html`));
        if (source) await addJobs(folder, id, Math.max(source, tokens, baseCss), DEVICES.filter((d) => d.id === 'phone'));
      }
    }
  } catch {
    // No concepts.
  }

  // Riffs: phone sketches of other ways one screen could work.
  for (const e of await fs.readdir(path.join(ROOT, 'projects', slug, 'riffs'), { withFileTypes: true }).catch(() => [])) {
    if (!e.isDirectory()) continue;
    const folder = `projects/${slug}/riffs/${e.name}`;
    try {
      const r = JSON.parse(await fs.readFile(path.join(ROOT, folder, 'riff.json'), 'utf8'));
      const tokens = (await mtime(path.join(ROOT, 'projects', slug, 'styles', String(r.style), 'tokens.css'))) || (await mtime(path.join(ROOT, 'styles', String(r.style), 'tokens.css')));
      for (const v of r.variants || []) {
        const source = await mtime(path.join(ROOT, folder, `${v.id}.html`));
        if (source) await addJobs(folder, v.id, Math.max(source, tokens, baseCss), DEVICES.filter((d) => d.id === 'phone'));
      }
    } catch {
      // No riff.json yet.
    }
  }

  // Deep dives: every screen in each flow, against the dive's own forked tokens.
  const divesDir = path.join(ROOT, 'projects', slug, 'deep-dives');
  for (const e of await fs.readdir(divesDir, { withFileTypes: true }).catch(() => [])) {
    if (!e.isDirectory()) continue;
    const folder = `projects/${slug}/deep-dives/${e.name}`;
    let flow;
    try {
      flow = JSON.parse(await fs.readFile(path.join(ROOT, folder, 'flow.json'), 'utf8'));
    } catch {
      continue;
    }
    const tokens = await mtime(path.join(ROOT, folder, 'tokens.css'));
    for (const screen of (flow.sections || []).flatMap((s) => s.screens || [])) {
      const source = await mtime(path.join(ROOT, folder, `${screen.id}.html`));
      if (source) await addJobs(folder, screen.id, Math.max(source, tokens, baseCss));
    }
  }
}

async function addJobs(folder, id, newestInput, devices = DEVICES) {
  for (const d of devices) {
    const out = path.join(ROOT, folder, `${id}.${d.id}.jpg`);
    if (!force && (await mtime(out)) > newestInput) continue;
    jobs.push({ url: `${base}/${folder}/${id}.html`, out, d });
  }
}

if (jobs.length === 0) {
  console.log('Previews are up to date.');
  server.close();
  process.exit(0);
}

const browser = await launch();
const contexts = {};
for (const d of DEVICES) {
  contexts[d.id] = await browser.newContext({ viewport: { width: d.width, height: d.height }, deviceScaleFactor: d.scale });
}

// A few pages at once keeps it quick without hammering the font CDN.
const queue = [...jobs];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const page = await contexts[job.d.id].newPage();
      try {
        await page.goto(job.url, { waitUntil: 'networkidle', timeout: 30000 });
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: job.out, type: 'jpeg', quality: 80 });
        console.log(`✓ ${path.relative(ROOT, job.out)}`);
      } catch (err) {
        console.warn(`✗ ${path.relative(ROOT, job.out)}: ${err.message.split('\n')[0]}`);
      } finally {
        await page.close();
      }
    }
  }),
);

await browser.close();
server.close();
console.log(`\nDrew ${jobs.length} preview(s).`);
