// Fills in the visual side of a project's research, so agents don't have to guess it.
// For each competitor in projects/<slug>/research/research.json:
//   - screenshots its website at phone and desktop size into research/images/
//   - measures the website's colours, its accent (the colour of its buttons) and fonts from its real CSS
//   - samples the dominant colours of its app screenshots (store or in-app images)
// Measurements go in brand.measured. brand.colors and brand.fonts are filled from them only
// when empty (website first, since it carries the real accent; app colours if there's no website),
// so an agent's own choices are never overwritten.
//   npm run capture -- <slug>          -> competitors without a website screenshot yet
//   npm run capture -- <slug> --all    -> every competitor again
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith('--'));
const all = args.includes('--all');
if (!slug) {
  console.error('Usage: npm run capture -- <slug> [--all]');
  process.exit(1);
}
const dir = path.join(ROOT, 'projects', slug, 'research');
const file = path.join(dir, 'research.json');
let research;
try {
  research = JSON.parse(await fs.readFile(file, 'utf8'));
} catch (err) {
  console.error(`Can't read projects/${slug}/research/research.json: ${err.message}`);
  process.exit(1);
}

let playwright;
try {
  playwright = await import('playwright');
} catch {
  console.error('Capture needs Playwright. Run `npm install` first.');
  process.exit(1);
}
let browser;
try {
  browser = await playwright.chromium.launch();
} catch {
  try {
    browser = await playwright.chromium.launch({ channel: 'chrome' });
  } catch {
    console.error('No browser found. Install Google Chrome, or run `npx playwright install chromium`.');
    process.exit(1);
  }
}

const UA = `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${browser.version()} Safari/537.36`;
const DEVICES = [
  { id: 'phone', viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  { id: 'desktop', viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
];
const contexts = {};
for (const d of DEVICES) {
  const { id, ...opts } = d;
  contexts[id] = await browser.newContext({ ...opts, userAgent: UA, locale: 'en-GB' });
}

// Colours that cover the most of the page, and fonts that set the most text.
function measurePage() {
  const hex = (c) => {
    const m = c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);
    if (!m || (m[4] !== undefined && Number(m[4]) < 0.5)) return null;
    return '#' + [m[1], m[2], m[3]].map((n) => Math.round(Number(n)).toString(16).padStart(2, '0')).join('');
  };
  const colors = new Map();
  const accents = new Map();
  const fonts = new Map();
  // How colourful a colour is: greys and near-blacks score low, brand accents high.
  const chroma = (h) => {
    const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    return Math.max(...v) - Math.min(...v);
  };
  const add = (map, key, weight) => key && map.set(key, (map.get(key) || 0) + weight);
  const nodes = [...document.querySelectorAll('body, body *')].slice(0, 4000);
  for (const node of nodes) {
    const r = node.getBoundingClientRect();
    if (!r.width || !r.height || r.top > 3000) continue;
    const cs = getComputedStyle(node);
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    const bg = hex(cs.backgroundColor);
    add(colors, bg, Math.min(r.width * r.height, 1440 * 900));
    if (bg && chroma(bg) > 80 && node.matches('a, button, [role="button"], input[type="submit"]')) add(accents, bg, r.width * r.height);
    const text = [...node.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join('');
    if (text) {
      add(colors, hex(cs.color), text.length * 400);
      const family = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
      if (!/^(-apple-system|system-ui|sans-serif|serif|monospace|BlinkMacSystemFont|Arial|Helvetica)$/i.test(family) && !/icon|awesome|symbols|glyph/i.test(family)) add(fonts, family, text.length);
    }
  }
  const top = (map) => [...map.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k);
  return { colors: top(colors), accent: top(accents)[0] || null, fonts: top(fonts).slice(0, 3) };
}

// The most common colours in an image, bucketed so near-identical shades count together.
function sampleImage(dataUrl) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const w = 120;
      const h = Math.max(1, Math.round((image.height / image.width) * w));
      const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image, 0, 0, w, h);
      const px = ctx.getImageData(0, 0, w, h).data;
      const counts = new Map();
      for (let i = 0; i < px.length; i += 4) {
        const key = [0, 1, 2].map((j) => Math.min(255, Math.round(px[i + j] / 24) * 24));
        const k = '#' + key.map((n) => n.toString(16).padStart(2, '0')).join('');
        counts.set(k, (counts.get(k) || 0) + 1);
      }
      resolve([...counts.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k));
    };
    image.onerror = () => resolve([]);
    image.src = dataUrl;
  });
}

// Keep colours that are visibly different from each other.
function distinct(colors, n = 5) {
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const out = [];
  for (const c of colors) {
    if (out.every((o) => rgb(o).reduce((s, v, i) => s + Math.abs(v - rgb(c)[i]), 0) > 60)) out.push(c);
    if (out.length === n) break;
  }
  return out;
}

await fs.mkdir(path.join(dir, 'images'), { recursive: true });
const sampler = await contexts.desktop.newPage();
let captured = 0;

for (const c of research.competitors || []) {
  c.brand ||= {};
  c.screenshots ||= [];
  const hasSite = c.screenshots.some((s) => s.source === 'site');

  if (c.url && (all || !hasSite)) {
    let measured = null;
    for (const d of DEVICES) {
      const page = await contexts[d.id].newPage();
      const rel = `images/${c.id}-site-${d.id}.jpg`;
      try {
        await page.goto(c.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForTimeout(2500); // let fonts, hero images and cookie banners settle
        // Clear a cookie banner by declining it (never accepting), so it doesn't cover the screenshot.
        const decline = page.getByRole('button', { name: /^(reject( all)?|decline( all)?|deny|only necessary|necessary only|use necessary cookies only|reject non-essential)$/i });
        if (await decline.count().catch(() => 0)) {
          await decline.first().click({ timeout: 2000 }).catch(() => {});
          await page.waitForTimeout(800);
        }
        await page.screenshot({ path: path.join(dir, rel), type: 'jpeg', quality: 75 });
        if (!c.screenshots.some((s) => s.file === rel)) c.screenshots.push({ file: rel, source: 'site', device: d.id, caption: 'Website' });
        if (d.id === 'desktop') measured = await page.evaluate(measurePage);
        console.log(`✓ ${c.name}: website (${d.id})`);
        captured++;
      } catch (err) {
        console.warn(`✗ ${c.name}: ${d.id} website failed (${err.message.split('\n')[0]})`);
      } finally {
        await page.close();
      }
    }
    if (measured) {
      // Main background first, then the accent, then the rest by area.
      const [first, ...rest] = measured.colors;
      const site = distinct(measured.accent ? [first, measured.accent, ...rest] : measured.colors);
      c.brand.measured = { ...c.brand.measured, site, accent: measured.accent, fonts: measured.fonts };
    }
  }

  // App colours from store and in-app screenshots.
  const appShots = c.screenshots.filter((s) => s.source !== 'site');
  if (appShots.length && (all || !c.brand.measured?.app)) {
    const counts = new Map();
    for (const s of appShots) {
      try {
        const bytes = await fs.readFile(path.join(dir, s.file));
        const type = s.file.endsWith('.png') ? 'image/png' : s.file.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
        const top = await sampler.evaluate(sampleImage, `data:${type};base64,${bytes.toString('base64')}`);
        top.slice(0, 12).forEach((k, i) => counts.set(k, (counts.get(k) || 0) + (12 - i)));
      } catch {}
    }
    const app = distinct([...counts.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k));
    if (app.length) {
      c.brand.measured = { ...c.brand.measured, app };
      console.log(`✓ ${c.name}: app colours from ${appShots.length} screenshot(s)`);
    }
  }

  if (!c.brand.colors?.length) c.brand.colors = c.brand.measured?.site || c.brand.measured?.app || [];
  if (!c.brand.fonts?.length && c.brand.measured?.fonts?.length) c.brand.fonts = c.brand.measured.fonts;
}

await browser.close();
await fs.writeFile(file, JSON.stringify(research, null, 2) + '\n');
console.log(`\nCaptured ${captured} website screenshot(s). Updated research/research.json.`);
