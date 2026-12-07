// Checks that generated mockups follow the format in AGENTS.md, so the canvas
// renders them and every style stays consistent.
//   node scripts/check.mjs            -> check every project
//   node scripts/check.mjs <slug>     -> check one project
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const styleIndex = JSON.parse(await fs.readFile(path.join(ROOT, 'styles', 'index.json'), 'utf8'));
const styleIds = new Set(styleIndex.styles.map((s) => s.id));
// Every style, shared or a project's own, defines exactly these token names.
const CONTRACT = tokenNames(await fs.readFile(path.join(ROOT, 'styles', styleIndex.styles[0].id, 'tokens.css'), 'utf8'));

const only = process.argv[2];
const slugs = only
  ? [only]
  : (await fs.readdir(path.join(ROOT, 'projects'), { withFileTypes: true }))
      .filter((e) => e.isDirectory())
      .map((e) => e.name);

let problems = 0;
let screensChecked = 0;
let stalePreviews = 0;
const unreviewed = [];
const fail = (where, msg) => {
  problems++;
  console.log(`  ✗ ${where}: ${msg}`);
};

// CSS that a screen writes itself: <style> blocks, style="" attributes and SVG paint attributes.
function authoredCss(html) {
  const parts = [];
  for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) parts.push(m[1]);
  for (const m of html.matchAll(/\s(?:style|fill|stroke|stop-color|flood-color|color)\s*=\s*"([^"]*)"/gi)) parts.push(m[1]);
  return parts.join('\n');
}

// baseHref and tokensHref are the exact stylesheet links the screen must use; any other
// style's tokens.css is forbidden.
function checkScreen(where, html, baseHref, tokensHref) {
  if (!/^\s*<!doctype html>/i.test(html)) fail(where, 'must start with <!doctype html>');
  if (!/<meta[^>]+name="viewport"/i.test(html)) fail(where, 'missing <meta name="viewport">');
  if (!html.includes(`href="${baseHref}"`)) fail(where, `must link ${baseHref}`);
  if (!html.includes(`href="${tokensHref}"`)) fail(where, `must link ${tokensHref}`);
  for (const m of html.matchAll(/href="([^"]*tokens\.css)"/g)) {
    if (m[1] !== tokensHref) fail(where, `links other tokens (${m[1]}); use only ${tokensHref}`);
  }
  if (/<link[^>]+fonts\.googleapis/i.test(html)) fail(where, 'loads its own fonts; fonts come from the style tokens only');
  if (/<script[^>]+src=/i.test(html)) fail(where, 'loads an external script; screens are static HTML and CSS');

  const css = authoredCss(html);
  const literal = css.match(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/i);
  if (literal) fail(where, `uses a colour literal "${literal[0]}"; use var(--color-*) tokens, currentColor or color-mix() of tokens`);
  const font = css.match(/font-family\s*:\s*(?!\s*(?:var\(|inherit))[^;}"]+/i);
  if (font) fail(where, `sets its own font "${font[0].trim()}"; use var(--font-display|body|mono)`);
}

// registry/components: copy-paste components for screens (npm run component). They follow the
// screen rules, rendered in the Swiss tokens, so whatever an agent copies from them passes too.
if (!only) {
  console.log('registry');
  const reg = path.join(ROOT, 'registry');
  let index = { components: [] };
  try {
    index = JSON.parse(await fs.readFile(path.join(reg, 'index.json'), 'utf8'));
  } catch (e) {
    fail('registry/index.json', `missing or not valid JSON (${e.message})`);
  }
  const listed = new Set(index.components.map((c) => c.id));
  const files = (await fs.readdir(path.join(reg, 'components')).catch(() => [])).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));
  for (const id of files) if (!listed.has(id)) fail(`registry/components/${id}.html`, 'not listed in registry/index.json');
  for (const c of index.components) {
    const where = `registry/components/${c.id}.html`;
    if (!ID.test(c.id || '') || !c.name || !c.category || !c.description) fail('registry/index.json', `entry ${JSON.stringify(c.id)} needs id, name, category and description`);
    if (!(c.frame?.width > 0 && c.frame?.height > 0)) fail('registry/index.json', `"${c.id}" needs a frame { width, height }`);
    for (const dep of c.uses || []) if (!listed.has(dep)) fail('registry/index.json', `"${c.id}" uses "${dep}", which is not a component`);
    const html = await fs.readFile(path.join(reg, 'components', `${c.id}.html`), 'utf8').catch(() => null);
    if (html === null) {
      fail(where, 'file missing');
      continue;
    }
    checkScreen(where, html, '../../styles/base.css', '../../styles/swiss/tokens.css');
    if (!html.includes(`/* ---- component: ${c.id} ---- */`)) fail(where, `missing its "/* ---- component: ${c.id} ---- */" CSS block, which npm run component prints`);
    if (!html.includes('<!-- example -->')) fail(where, 'has no <!-- example --> markup');
    for (const m of html.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/gi)) {
      const file = path.resolve(path.join(reg, 'components'), m[1]);
      if (!file.startsWith(path.join(reg, 'art') + path.sep)) fail(where, `image "${m[1]}" must come from registry/art/`);
      else if (!(await fs.access(file).then(() => true, () => false))) fail(where, `image "${m[1]}" does not exist`);
    }
  }
}

for (const slug of slugs) {
  console.log(`projects/${slug}`);
  const dir = path.join(ROOT, 'projects', slug);
  if (!ID.test(slug)) fail(slug, 'folder name must be lowercase-kebab-case');

  let manifest;
  try {
    manifest = JSON.parse(await fs.readFile(path.join(dir, 'manifest.json'), 'utf8'));
  } catch (e) {
    fail('manifest.json', `missing or not valid JSON (${e.message})`);
    continue;
  }

  if (typeof manifest.title !== 'string' || !manifest.title) fail('manifest.json', '"title" must be a non-empty string');
  if (typeof manifest.idea !== 'string' || !manifest.idea) fail('manifest.json', '"idea" must be a non-empty string');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(manifest.created || '')) fail('manifest.json', '"created" must be YYYY-MM-DD');
  // A project can start with research alone; screens and styles come with the mockups.
  const hasResearch = await fs.access(path.join(dir, 'research', 'research.json')).then(() => true, () => false);
  const noMockups = !manifest.screens?.length && !manifest.styles?.length;
  if (!(hasResearch && noMockups)) {
    if (!Array.isArray(manifest.screens) || manifest.screens.length === 0) fail('manifest.json', '"screens" must be a non-empty array');
    if (!Array.isArray(manifest.styles) || manifest.styles.length === 0) fail('manifest.json', '"styles" must be a non-empty array');
  }
  // A research-only project needs no brief yet; the brief comes with the mockups.
  if (!(hasResearch && noMockups)) {
    try {
      await fs.access(path.join(dir, 'brief.md'));
    } catch {
      fail(slug, 'missing brief.md');
    }
  }

  const screens = Array.isArray(manifest.screens) ? manifest.screens : [];
  const styles = Array.isArray(manifest.styles) ? manifest.styles : [];
  for (const s of screens) {
    if (!s || !ID.test(s.id || '') || typeof s.name !== 'string') fail('manifest.json', `bad screen entry ${JSON.stringify(s)}; needs { "id": "kebab-case", "name": "Label" }`);
  }
  // A project's own styles (made from its research) live in projects/<slug>/styles/.
  const projectStyles = await checkProjectStyles(slug, dir);
  for (const st of styles) {
    if (!styleIds.has(st) && !projectStyles.has(st)) fail('manifest.json', `unknown style "${st}"; pick from styles/index.json or this project's styles/index.json`);
  }

  for (const st of styles) {
    if (!styleIds.has(st) && !projectStyles.has(st)) continue;
    const tokensHref = projectStyles.has(st) ? `../styles/${st}/tokens.css` : `../../../styles/${st}/tokens.css`;
    for (const s of screens) {
      if (!s || !ID.test(s.id || '')) continue;
      const ok = await checkScreenFile(path.join(dir, st), s.id, `${st}/${s.id}.html`, '../../../styles/base.css', tokensHref);
      if (!ok) fail(`${st}/${s.id}.html`, 'file missing');
    }
  }

  // The visual review (docs/guides/review.md) must be newer than every screen it looked at.
  let newestScreen = 0;
  for (const st of styles) for (const s of screens) newestScreen = Math.max(newestScreen, (await fs.stat(path.join(dir, st, `${s?.id}.html`)).catch(() => null))?.mtimeMs || 0);
  const reviewed = (await fs.stat(path.join(dir, 'review.md')).catch(() => null))?.mtimeMs || 0;
  if (newestScreen && reviewed < newestScreen) unreviewed.push(slug);

  if (screens.length && !hasResearch) console.log(`  · made without research, so it uses the shared styles only; the full workflow starts with research (see "The workflow" in AGENTS.md)`);
  await checkBorrowedNames(slug, dir, manifest.created);
  await checkConcepts(slug, dir);
  await checkRiffs(slug, dir, projectStyles, screens);
  await checkMoodboard(slug, dir, projectStyles);
  await checkAssetCredits(dir);
  await checkDeepDives(slug, path.join(dir, 'deep-dives'), projectStyles);
  const research = hasResearch ? await checkResearch(slug, path.join(dir, 'research'), projectStyles) : null;
  if (projectStyles.size) checkStylesAgainstResearch(projectStyles, research, await otherProjectFonts(slug, manifest.created));

  // Explore's links back to the research: "answers" are pattern ids, "styleNotes" say why each style is shown.
  if (manifest.answers !== undefined) {
    const ids = new Set((research?.patterns || []).map((p) => p.id));
    if (!Array.isArray(manifest.answers)) fail('manifest.json', '"answers" must be an array of research pattern ids');
    else for (const id of manifest.answers) if (!ids.has(id)) fail('manifest.json', `"answers" names "${id}", which is not a pattern id in research/research.json`);
  }
  for (const st of Object.keys(manifest.styleNotes || {})) {
    if (!styles.includes(st)) fail('manifest.json', `"styleNotes" has "${st}", which is not in "styles"`);
  }
}

// Images in a screen must be the project's own files in projects/<slug>/assets/ (drawn SVG or generated art),
// never a link to the web, so the mockup stays the same wherever it is opened.
async function checkImages(where, html, folder) {
  const projectDir = path.join(ROOT, 'projects', path.relative(path.join(ROOT, 'projects'), folder).split(path.sep)[0]);
  const assets = path.join(projectDir, 'assets') + path.sep;
  const refs = [
    ...[...html.matchAll(/<(?:img|source|image)\b[^>]*?\s(?:src|srcset|href|xlink:href)\s*=\s*"([^"]+)"/gi)].map((m) => m[1].split(/\s+/)[0]),
    ...[...authoredCss(html).matchAll(/url\(\s*['"]?([^'")]+)/gi)].map((m) => m[1]),
  ];
  for (const ref of refs) {
    if (ref.startsWith('#')) continue; // an SVG reference to something in the same file
    if (/^(?:[a-z]+:)?\/\//i.test(ref) || ref.startsWith('data:')) {
      fail(where, `image "${ref.slice(0, 60)}" must be a file in projects/<slug>/assets/, not a link or data URL`);
      continue;
    }
    const file = path.resolve(folder, ref.split(/[?#]/)[0]);
    if (!file.startsWith(assets)) fail(where, `image "${ref}" must be inside this project's assets/ folder`);
    else if (!(await fs.access(file).then(() => true, () => false))) fail(where, `image "${ref}" does not exist`);
  }
}

// projects/<slug>/concepts/concepts.json: different takes on what the product is, each with
// names, a pitch, its riskiest assumption and two phone sketches (store listing and core screen)
// in one shared style. See docs/guides/concepts.md.
async function checkConcepts(slug, dir) {
  const cd = path.join(dir, 'concepts');
  let c;
  try {
    c = JSON.parse(await fs.readFile(path.join(cd, 'concepts.json'), 'utf8'));
  } catch (err) {
    if (err.code !== 'ENOENT') fail('concepts/concepts.json', `not valid JSON (${err.message})`);
    return;
  }
  console.log(`projects/${slug}/concepts`);
  const where = 'concepts/concepts.json';
  const warn = (msg) => console.log(`  · ${msg}`);
  if (!styleIds.has(c.style)) fail(where, `"style" must be a shared style in styles/index.json (concepts are sketched in one plain style)`);
  const list = Array.isArray(c.concepts) ? c.concepts : [];
  if (list.length < 3) warn(`${list.length} concept(s); explore at least 3 different takes on the product`);
  const research = JSON.parse(await fs.readFile(path.join(dir, 'research', 'research.json'), 'utf8').catch(() => '{}'));
  const patterns = new Set((research.patterns || []).map((p) => p.id));
  const ids = new Set();
  for (const k of list) {
    const who = `concept "${k?.id || '?'}"`;
    if (!ID.test(k?.id || '')) {
      fail(where, `${who}: needs a kebab-case "id"`);
      continue;
    }
    if (ids.has(k.id)) fail(where, `${who}: id used twice`);
    ids.add(k.id);
    if (!Array.isArray(k.names) || !k.names.length) fail(where, `${who}: "names" must list name candidates, the pick first`);
    else if (k.names.length < 3) warn(`${who} has ${k.names.length} name(s); give three candidates`);
    for (const field of ['pitch', 'for', 'builtAround', 'risk']) if (typeof k[field] !== 'string' || !k[field]) fail(where, `${who}: "${field}" must be a non-empty string`);
    for (const id of k.answers || []) if (!patterns.has(id)) fail(where, `${who}: "answers" names "${id}", which is not a pattern id in research/research.json`);
    if (!ID.test(k.core?.id || '') || k.core.id === 'listing' || typeof k.core?.name !== 'string') fail(where, `${who}: "core" must be { "id": "kebab-case", "name": "Label" }, not "listing"`);
    const tokensHref = `../../../../styles/${c.style}/tokens.css`;
    for (const id of ['listing', k.core?.id].filter(Boolean)) {
      const ok = await checkScreenFile(path.join(cd, k.id), id, `concepts/${k.id}/${id}.html`, '../../../../styles/base.css', tokensHref, ['phone']);
      if (!ok) fail(`concepts/${k.id}/${id}.html`, 'file missing');
    }
  }
  if (c.chosen !== undefined && !ids.has(c.chosen)) fail(where, `"chosen" must be one of the concept ids`);
  if (!c.chosen) warn('no "chosen" concept; say which one goes forward to the mood board and styles, and why');
  const builtAround = list.map((k) => String(k.builtAround || '').toLowerCase());
  if (new Set(builtAround).size < builtAround.length) warn('two concepts are built around the same thing; each should be a different take on the product');
}

// projects/<slug>/riffs/<set>/riff.json: 3 or 4 other ways one screen could work, in one style,
// phone only. See "Riffs" in AGENTS.md.
async function checkRiffs(slug, dir, projectStyles, screens) {
  for (const e of await fs.readdir(path.join(dir, 'riffs'), { withFileTypes: true }).catch(() => [])) {
    if (!e.isDirectory()) continue;
    const rd = path.join(dir, 'riffs', e.name);
    const at = (f) => `riffs/${e.name}/${f}`;
    console.log(`projects/${slug}/riffs/${e.name}`);
    let r;
    try {
      r = JSON.parse(await fs.readFile(path.join(rd, 'riff.json'), 'utf8'));
    } catch (err) {
      fail(at('riff.json'), `missing or not valid JSON (${err.message})`);
      continue;
    }
    const own = projectStyles.has(r.style);
    if (!own && !styleIds.has(r.style)) fail(at('riff.json'), `"style" must be one of this project's styles or a shared style`);
    if (!screens.some((s) => s?.id === r.screen)) fail(at('riff.json'), `"screen" must be a screen id in manifest.json`);
    if (typeof r.question !== 'string' || !r.question) fail(at('riff.json'), '"question" must say what the riffs explore, e.g. "How should finding a game work?"');
    const variants = Array.isArray(r.variants) ? r.variants : [];
    if (variants.length < 3 || variants.length > 4) console.log(`  · ${variants.length} variant(s); riff 3 or 4 ways`);
    const ids = new Set();
    const tokensHref = own ? `../../styles/${r.style}/tokens.css` : `../../../../styles/${r.style}/tokens.css`;
    for (const v of variants) {
      if (!ID.test(v?.id || '') || typeof v.name !== 'string' || typeof v.idea !== 'string') {
        fail(at('riff.json'), `bad variant ${JSON.stringify(v)}; needs { "id", "name", "idea" }`);
        continue;
      }
      if (ids.has(v.id)) fail(at('riff.json'), `variant id "${v.id}" is used twice`);
      ids.add(v.id);
      const ok = await checkScreenFile(rd, v.id, at(`${v.id}.html`), '../../../../styles/base.css', tokensHref, ['phone']);
      if (!ok) fail(at(`${v.id}.html`), 'file missing');
    }
  }
}

// projects/<slug>/moodboard/moodboard.json: boards (one per direction, plus "shared") and pins.
async function checkMoodboard(slug, dir, projectStyles) {
  const md = path.join(dir, 'moodboard');
  let m;
  try {
    m = JSON.parse(await fs.readFile(path.join(md, 'moodboard.json'), 'utf8'));
  } catch (err) {
    if (err.code !== 'ENOENT') fail('moodboard/moodboard.json', `not valid JSON (${err.message})`);
    return;
  }
  console.log(`projects/${slug}/moodboard`);
  const where = 'moodboard/moodboard.json';
  const warn = (msg) => console.log(`  · ${msg}`);
  const HEX = /^#[0-9a-f]{6}$/i;
  const boards = Array.isArray(m.boards) ? m.boards : [];
  if (!boards.length) fail(where, '"boards" must list one board per direction, plus "shared" if you like');
  const boardIds = new Set();
  for (const b of boards) {
    // Boards come before the styles, so a board's style may not exist yet; once styles exist, ids must match.
    if (!ID.test(b?.id || '')) fail(where, `board ${JSON.stringify(b?.id)} needs a kebab-case "id"`);
    else if (projectStyles.size && b.id !== 'shared' && !projectStyles.has(b.id)) fail(where, `board "${b.id}" must be "shared" or a style id in styles/index.json`);
    if (boardIds.has(b?.id)) fail(where, `board "${b?.id}" is listed twice`);
    boardIds.add(b?.id);
  }
  for (const st of projectStyles.values()) if (st.role === 'direction' && !boardIds.has(st.id)) warn(`direction ${st.id} has no board; its colours and imagery should come from one`);
  const ids = new Set();
  const count = {};
  for (const p of Array.isArray(m.pins) ? m.pins : []) {
    const who = `pin "${p?.id || '?'}"`;
    if (!ID.test(p?.id || '')) fail(where, `${who}: needs a kebab-case "id"`);
    else if (ids.has(p.id)) fail(where, `${who}: id used twice`);
    ids.add(p?.id);
    if (!boardIds.has(p?.board)) fail(where, `${who}: "board" must be one of the boards`);
    count[p?.board] = (count[p?.board] || 0) + 1;
    const kinds = ['photo', 'texture', 'brand', 'screen', 'reference', 'palette', 'type', 'copy'];
    if (!kinds.includes(p?.kind)) fail(where, `${who}: "kind" must be ${kinds.join(', ')}`);
    if (['photo', 'texture', 'brand', 'screen'].includes(p?.kind) && !p.file) fail(where, `${who}: a ${p.kind} needs a "file" in moodboard/images/`);
    if (p?.file) {
      if (p.file.startsWith('/') || p.file.includes('..') || /^[a-z]+:/i.test(p.file)) fail(where, `${who}: "file" must be a path inside moodboard/, e.g. images/x.jpg`);
      else if (!(await fs.access(path.join(md, p.file)).then(() => true, () => false))) fail(where, `${who}: file moodboard/${p.file} does not exist`);
    }
    if (['photo', 'texture'].includes(p?.kind) && !['own', 'generated'].includes(p.license) && !(p.source && p.credit)) fail(where, `${who}: a downloaded photo needs "source" (the photo's page) and "credit" ("Photo by … on Unsplash")`);
    if (p?.kind === 'palette' && !(Array.isArray(p.colors) && p.colors.length && p.colors.every((c) => HEX.test(c)))) fail(where, `${who}: a palette needs "colors" as #rrggbb`);
    if (p?.kind === 'type' && !p.font) fail(where, `${who}: a type pin needs "font" (a Google Font name)`);
    if (p?.kind === 'copy' && !p.text) fail(where, `${who}: a copy pin needs "text"`);
  }
  const total = ids.size;
  if (total < 30) warn(`${total} pins; a board gives a direction something to draw from at 30 or more (see docs/guides/moodboard.md)`);
  for (const st of projectStyles.values()) if (st.role === 'direction' && boardIds.has(st.id) && (count[st.id] || 0) < 8) warn(`board ${st.id} has ${count[st.id] || 0} pins; aim for 8 or more`);
}

// Every file in projects/<slug>/assets/ says where it came from in assets/README.md.
async function checkAssetCredits(dir) {
  const ad = path.join(dir, 'assets');
  const files = [];
  const walk = async (d) => {
    for (const e of await fs.readdir(d, { withFileTypes: true }).catch(() => [])) {
      if (e.isDirectory()) await walk(path.join(d, e.name));
      else if (e.name !== 'README.md' && !e.name.startsWith('.')) files.push(path.relative(ad, path.join(d, e.name)));
    }
  };
  await walk(ad);
  if (!files.length) return;
  const readme = await fs.readFile(path.join(ad, 'README.md'), 'utf8').catch(() => '');
  const missing = files.filter((f) => !readme.includes(path.basename(f)));
  if (missing.length) console.log(`  · assets/README.md doesn't say where ${missing.join(', ')} came from (drawn, generated, or the photo's source and credit)`);

  // A hand-drawn SVG with a handful of shapes, or lines and no filled shapes, is almost always
  // a stick figure or a rough sketch, which makes a mockup look like a wireframe.
  const rough = [];
  for (const f of files.filter((x) => x.endsWith('.svg'))) {
    const svg = await fs.readFile(path.join(ad, f), 'utf8');
    if (svg.includes('registry art:')) continue;
    const shapes = svg.match(/<(path|circle|ellipse|rect|polygon|polyline|line)\b[^>]*>/g) || [];
    const filled = shapes.filter((s) => !/^<(line|polyline)\b/.test(s) && !/fill\s*[:=]\s*["']?none/.test(s));
    if (shapes.length < 10 || filled.length < 3) rough.push(f);
  }
  if (rough.length) console.log(`  · ${rough.join(', ')}: few shapes and little fill, so likely a stick figure or a rough sketch; use npm run art for people, scenes and mascots (see "Decide the imagery" in docs/guides/direction.md)`);
}

// People and places in a brief are invented for that product: one borrowed from an earlier
// project's brief means the content was copied, not written.
async function checkBorrowedNames(slug, dir, created) {
  const names = (text) => new Set(text.match(/\b[A-Z][a-z]+ [A-Z][a-z]+\b/g) || []);
  const mine = names(await fs.readFile(path.join(dir, 'brief.md'), 'utf8').catch(() => ''));
  if (!mine.size) return;
  for (const other of await fs.readdir(path.join(ROOT, 'projects')).catch(() => [])) {
    if (other === slug) continue;
    const when = JSON.parse(await fs.readFile(path.join(ROOT, 'projects', other, 'manifest.json'), 'utf8').catch(() => '{}')).created || '';
    if (created && when > created) continue;
    const theirs = names(await fs.readFile(path.join(ROOT, 'projects', other, 'brief.md'), 'utf8').catch(() => ''));
    const shared = [...mine].filter((n) => theirs.has(n));
    if (shared.length) console.log(`  · brief.md reuses ${shared.join(', ')} from projects/${other}; invent people and places for this product`);
  }
}

// Reads and checks one screen; returns false if the file doesn't exist.
async function checkScreenFile(folder, id, rel, baseHref, tokensHref, devices = ['phone', 'desktop']) {
  let html;
  try {
    html = await fs.readFile(path.join(folder, `${id}.html`), 'utf8');
  } catch {
    return false;
  }
  screensChecked++;
  checkScreen(rel, html, baseHref, tokensHref);
  await checkImages(rel, html, folder);
  // Previews are optional (they need a browser to draw), so only warn.
  const htmlTime = (await fs.stat(path.join(folder, `${id}.html`))).mtimeMs;
  for (const device of devices) {
    const t = (await fs.stat(path.join(folder, `${id}.${device}.jpg`)).catch(() => null))?.mtimeMs;
    if (!t || t < htmlTime) stalePreviews++;
  }
  return true;
}

function fontOf(css, role) {
  return css.match(new RegExp(`--font-${role}\\s*:\\s*["']?([^"',;]+)`))?.[1]?.trim();
}

// The fonts and accent of every earlier project's direction styles, to spot a style copied from a past project.
async function otherProjectFonts(slug, created) {
  const out = [];
  for (const other of await fs.readdir(path.join(ROOT, 'projects')).catch(() => [])) {
    if (other === slug) continue;
    const when = JSON.parse(await fs.readFile(path.join(ROOT, 'projects', other, 'manifest.json'), 'utf8').catch(() => '{}')).created || '';
    if (created && when > created) continue; // a later project copying this one is that project's warning
    const sd = path.join(ROOT, 'projects', other, 'styles');
    const index = JSON.parse(await fs.readFile(path.join(sd, 'index.json'), 'utf8').catch(() => '{}'));
    for (const st of index.styles || []) {
      if (st.role !== 'direction') continue;
      const css = await fs.readFile(path.join(sd, st.id, 'tokens.css'), 'utf8').catch(() => '');
      out.push({ at: `${other}/${st.id}`, display: fontOf(css, 'display'), body: fontOf(css, 'body'), accent: css.match(/--color-accent\s*:\s*(#[0-9a-f]{6})/i)?.[1] });
    }
  }
  return out;
}

function tokenNames(css) {
  return new Set([...css.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
}

// projects/<slug>/deep-dives/<id>/: flow.json, brief.md, a forked tokens.css and the screens.
async function checkDeepDives(slug, divesDir, projectStyles) {
  for (const e of await fs.readdir(divesDir, { withFileTypes: true }).catch(() => [])) {
    if (!e.isDirectory()) continue;
    const dd = path.join(divesDir, e.name);
    const at = (f) => `deep-dives/${e.name}/${f}`;
    console.log(`projects/${slug}/deep-dives/${e.name}`);
    if (!ID.test(e.name)) fail(at(''), 'folder name must be lowercase-kebab-case');

    let flow;
    try {
      flow = JSON.parse(await fs.readFile(path.join(dd, 'flow.json'), 'utf8'));
    } catch (err) {
      fail(at('flow.json'), `missing or not valid JSON (${err.message})`);
      continue;
    }
    if (typeof flow.name !== 'string' || !flow.name) fail(at('flow.json'), '"name" must be a non-empty string');
    const known = styleIds.has(flow.fromStyle) || projectStyles.has(flow.fromStyle);
    if (!known) fail(at('flow.json'), `"fromStyle" must be a style in styles/index.json or this project's styles`);
    if (!Array.isArray(flow.sections) || flow.sections.length === 0) fail(at('flow.json'), '"sections" must be a non-empty array');
    try {
      await fs.access(path.join(dd, 'brief.md'));
    } catch {
      fail(at(''), 'missing brief.md');
    }

    // The forked tokens must keep every token name of the style they came from.
    try {
      const fork = tokenNames(await fs.readFile(path.join(dd, 'tokens.css'), 'utf8'));
      if (known) {
        const missing = [...CONTRACT].filter((t) => !fork.has(t));
        if (missing.length) fail(at('tokens.css'), `missing tokens ${missing.join(', ')}`);
      }
    } catch {
      // A map under review (flow.json and brief.md only) doesn't need the fork yet.
      const hasScreens = (await fs.readdir(dd)).some((f) => f.endsWith('.html'));
      if (hasScreens) fail(at('tokens.css'), `missing; copy styles/${flow.fromStyle}/tokens.css here`);
      else console.log(`  · map only: copy the style's tokens.css here before generating screens`);
    }

    const ids = new Set();
    let notGenerated = 0;
    for (const section of Array.isArray(flow.sections) ? flow.sections : []) {
      if (!section || typeof section.name !== 'string' || !Array.isArray(section.screens)) {
        fail(at('flow.json'), `bad section ${JSON.stringify(section)}; needs { "id", "name", "screens": [] }`);
        continue;
      }
      for (const s of section.screens) {
        if (!s || !ID.test(s.id || '') || typeof s.name !== 'string') {
          fail(at('flow.json'), `bad screen entry ${JSON.stringify(s)}`);
          continue;
        }
        if (ids.has(s.id)) fail(at('flow.json'), `screen id "${s.id}" is used twice`);
        ids.add(s.id);
        const ok = await checkScreenFile(dd, s.id, at(`${s.id}.html`), '../../../../styles/base.css', 'tokens.css');
        if (!ok) notGenerated++;
      }
    }
    for (const link of Array.isArray(flow.links) ? flow.links : []) {
      if (!ids.has(link?.from) || !ids.has(link?.to)) fail(at('flow.json'), `link ${JSON.stringify(link)} must join two screen ids in this flow`);
    }
    if (notGenerated) console.log(`  · ${notGenerated} of ${ids.size} screen(s) not generated yet`);
  }
}

// projects/<slug>/research/: research.json plus the images it uses. Returns the parsed research.
async function checkResearch(slug, rd, projectStyles) {
  console.log(`projects/${slug}/research`);
  const at = (f) => `research/${f}`;
  let r;
  try {
    r = JSON.parse(await fs.readFile(path.join(rd, 'research.json'), 'utf8'));
  } catch (err) {
    fail(at('research.json'), `not valid JSON (${err.message})`);
    return null;
  }
  const where = at('research.json');
  const str = (v) => typeof v === 'string' && v.trim() !== '';
  const DATE = /^\d{4}-\d{2}-\d{2}$/;
  const HEX = /^#[0-9a-f]{6}$/i;
  const list = (v, name) => {
    if (v === undefined) return [];
    if (!Array.isArray(v)) fail(where, `"${name}" must be an array`);
    return Array.isArray(v) ? v : [];
  };
  const warn = (msg) => console.log(`  · ${msg}`);
  const fileExists = async (rel, what) => {
    if (!str(rel)) return fail(where, `${what}: missing file path`);
    if (rel.startsWith('/') || rel.includes('..')) return fail(where, `${what}: "${rel}" must be a path inside research/, e.g. images/x.jpg`);
    try {
      await fs.access(path.join(rd, rel));
    } catch {
      fail(where, `${what}: file research/${rel} does not exist`);
    }
  };

  for (const k of ['topic', 'question', 'summary']) if (!str(r[k])) fail(where, `"${k}" must be a non-empty string`);
  if (!DATE.test(r.created || '')) fail(where, '"created" must be YYYY-MM-DD');

  const sourceIds = new Set();
  for (const s of list(r.sources, 'sources')) {
    if (!ID.test(s?.id || '')) fail(where, `source ${JSON.stringify(s)} needs a kebab-case "id"`);
    else if (sourceIds.has(s.id)) fail(where, `source id "${s.id}" is used twice`);
    sourceIds.add(s?.id);
    if (!/^https?:\/\//.test(s?.url || '')) fail(where, `source "${s?.id}" needs an http(s) "url"`);
  }
  const cites = (ids, what) => {
    for (const id of list(ids, `${what}.sources`)) if (!sourceIds.has(id)) fail(where, `${what} cites "${id}", which is not in "sources"`);
  };

  const momentIds = new Set();
  for (const m of list(r.moments, 'moments')) {
    if (!ID.test(m?.id || '') || !str(m?.name)) fail(where, `bad moment ${JSON.stringify(m)}; needs { "id", "name" }`);
    momentIds.add(m?.id);
  }

  const competitorIds = new Set();
  const competitors = list(r.competitors, 'competitors');
  if (competitors.length === 0) fail(where, '"competitors" must list at least one product');
  for (const c of competitors) {
    const who = `competitor "${c?.id || c?.name || '?'}"`;
    if (!ID.test(c?.id || '')) fail(where, `${who} needs a kebab-case "id"`);
    else if (competitorIds.has(c.id)) fail(where, `${who}: id used twice`);
    competitorIds.add(c?.id);
    for (const k of ['name', 'oneLiner']) if (!str(c?.[k])) fail(where, `${who}: "${k}" must be a non-empty string`);
    if (!/^https?:\/\//.test(c?.url || '')) fail(where, `${who}: needs an http(s) "url"`);
    if (!['direct', 'adjacent', 'inspiration'].includes(c?.kind)) fail(where, `${who}: "kind" must be direct, adjacent or inspiration`);
    if (!DATE.test(c?.checked || '')) fail(where, `${who}: "checked" must be the YYYY-MM-DD date its facts were checked`);
    if (c?.position && !(c.position.x >= 0 && c.position.x <= 1 && c.position.y >= 0 && c.position.y <= 1)) fail(where, `${who}: "position" x and y must be between 0 and 1`);
    if (c?.brand?.logo) await fileExists(c.brand.logo, `${who} logo`);
    for (const col of list(c?.brand?.colors, `${who} brand.colors`)) if (!HEX.test(col)) fail(where, `${who}: brand colour "${col}" must be #rrggbb`);
    const shots = list(c?.screenshots, `${who} screenshots`);
    for (const s of shots) {
      await fileExists(s?.file, `${who} screenshot`);
      if (!['store', 'site', 'in-app'].includes(s?.source)) fail(where, `${who}: screenshot "${s?.file}" needs "source": store, site or in-app`);
      if (s?.moment !== undefined && !momentIds.has(s.moment)) fail(where, `${who}: screenshot "${s?.file}" has moment "${s.moment}", which is not in "moments"`);
    }
    cites(c?.sources, who);
    for (const q of [...list(c?.reviews?.praise, `${who} praise`), ...list(c?.reviews?.complaints, `${who} complaints`)]) {
      if (!str(q?.quote)) fail(where, `${who}: every review needs a "quote"`);
      cites([q?.source].filter(Boolean), `${who} review`);
    }
    if (!shots.length) warn(`${c?.name || c?.id} has no screenshots yet`);
    if (!(c?.sources || []).length) warn(`${c?.name || c?.id} cites no sources`);
  }
  if (r.axes && !(str(r.axes.x) && str(r.axes.y))) fail(where, '"axes" needs "x" and "y" labels');

  const patternIds = new Set();
  for (const p of list(r.patterns, 'patterns')) {
    if (!ID.test(p?.id || '')) fail(where, `pattern "${p?.title || '?'}" needs a kebab-case "id"`);
    else if (patternIds.has(p.id)) fail(where, `pattern id "${p.id}" is used twice`);
    patternIds.add(p?.id);
    if (!['table-stakes', 'gap', 'trend'].includes(p?.kind)) fail(where, `pattern "${p?.id}": "kind" must be table-stakes, gap or trend`);
    if (!str(p?.title)) fail(where, `pattern "${p?.id}" needs a "title"`);
    for (const id of list(p?.seenIn, `pattern ${p?.id} seenIn`)) if (!competitorIds.has(id)) fail(where, `pattern "${p?.id}" names competitor "${id}", which is not in "competitors"`);
    cites(p?.sources, `pattern "${p?.id}"`);
  }
  for (const x of list(r.references, 'references')) {
    if (!str(x?.title) || !/^https?:\/\//.test(x?.url || '')) fail(where, `reference ${JSON.stringify(x?.title)} needs a "title" and an http(s) "url"`);
    if (x?.image) await fileExists(x.image, `reference "${x.title}"`);
  }
  for (const id of r.visualLandscape?.recommendStyles || []) {
    if (!styleIds.has(id) && !projectStyles.has(id)) fail(where, `visualLandscape.recommendStyles has "${id}", which is not a shared or project style`);
  }

  // Teardown: design decisions seen in the market, each judged with evidence.
  const teardownIds = new Set();
  for (const t of list(r.teardown, 'teardown')) {
    const who = `teardown "${t?.id || t?.title || '?'}"`;
    if (!ID.test(t?.id || '')) fail(where, `${who} needs a kebab-case "id"`);
    else if (teardownIds.has(t.id) || patternIds.has(t.id)) fail(where, `${who}: id already used by another finding or pattern`);
    teardownIds.add(t?.id);
    if (!momentIds.has(t?.moment)) fail(where, `${who}: "moment" must be one of "moments"`);
    if (!['layout', 'component', 'flow', 'visual', 'copy'].includes(t?.aspect)) fail(where, `${who}: "aspect" must be layout, component, flow, visual or copy`);
    if (!['works', 'fails', 'mixed'].includes(t?.verdict)) fail(where, `${who}: "verdict" must be works, fails or mixed`);
    for (const k of ['title', 'observed', 'takeaway']) if (!str(t?.[k])) fail(where, `${who}: "${k}" must be a non-empty string`);
    for (const id of list(t?.seenIn, `${who} seenIn`)) if (!competitorIds.has(id)) fail(where, `${who} names competitor "${id}", which is not in "competitors"`);
    for (const f of list(t?.shots, `${who} shots`)) await fileExists(f, `${who} shot`);
    const evidence = list(t?.evidence, `${who} evidence`);
    if (!evidence.length) fail(where, `${who}: a verdict needs at least one piece of "evidence"`);
    for (const e of evidence) {
      if (!['review', 'article', 'convergence', 'judgement', 'in-app'].includes(e?.kind)) fail(where, `${who}: evidence "kind" must be review, article, convergence, judgement or in-app`);
      if (e?.kind === 'review' && !(str(e.quote) && e.source)) fail(where, `${who}: review evidence needs a "quote" and a "source"`);
      if (e?.kind === 'article' && !e.source) fail(where, `${who}: article evidence needs a "source"`);
      if (e?.kind !== 'review' && !str(e?.note) && !str(e?.quote)) fail(where, `${who}: ${e?.kind} evidence needs a "note"`);
      if (e?.source) cites([e.source], who);
    }
  }
  // Quality: the checker can't judge insight, but it can spot the signs of a shallow teardown.
  const findings = list(r.teardown, 'teardown');
  if (findings.length) {
    const guide = ' (see docs/guides/teardown.md)';
    if (findings.length < 15) warn(`only ${findings.length} teardown findings; aim for 15 to 25${guide}`);
    if (!findings.some((t) => t.verdict === 'fails' || t.verdict === 'mixed')) warn(`no teardown finding fails or is mixed: look for screens that don't serve their moment and for complaints that point at a screen${guide}`);
    const weak = findings.filter((t) => (t.evidence || []).every((e) => e.kind === 'judgement'));
    if (weak.length > findings.length / 3) warn(`${weak.length} of ${findings.length} findings rest only on judgement; back more with review, article or convergence evidence${guide}`);
    for (const t of findings) {
      if (/^\s*(consider|ensure|make sure|try to|think about)\b/i.test(t.takeaway || '')) warn(`teardown "${t.id}": the takeaway should be an instruction (what the screen does), not "${t.takeaway.split(' ').slice(0, 2).join(' ')}…"`);
      if ((t.observed || '').length < 60) warn(`teardown "${t.id}": "observed" is very short; name the elements, sizes and labels you saw`);
    }
    for (const m of momentIds) {
      const shotsHere = competitors.some((c) => (c.screenshots || []).some((s) => s.moment === m));
      if (shotsHere && !findings.some((t) => t.moment === m)) warn(`no teardown findings for the "${m}" moment, though it has screenshots`);
    }
  }
  for (const p of list(r.direction?.principles, 'direction.principles')) {
    if ((p?.basis || []).length === 1) warn(`principle "${p.id}" rests on one finding; a principle should draw on two or more (see docs/guides/direction.md)`);
  }

  for (const j of list(r.journeys, 'journeys')) {
    const who = `journey "${j?.id || '?'}"`;
    if (!ID.test(j?.id || '')) fail(where, `${who} needs a kebab-case "id"`);
    if (!competitorIds.has(j?.competitor)) fail(where, `${who}: "competitor" must be a competitor id`);
    if (!str(j?.name)) fail(where, `${who} needs a "name"`);
    const steps = list(j?.steps, `${who} steps`);
    if (steps.length < 2 || !steps.every(str)) fail(where, `${who}: "steps" must list at least two steps`);
    for (const i of list(j?.friction, `${who} friction`)) if (!(Number.isInteger(i) && i >= 0 && i < steps.length)) fail(where, `${who}: friction ${i} is not a step index (0 to ${steps.length - 1})`);
    cites(j?.sources, who);
  }
  // Direction: the design principles the screens follow, each resting on findings or patterns.
  const findingIds = new Set([...teardownIds, ...patternIds]);
  for (const p of list(r.direction?.principles, 'direction.principles')) {
    const who = `principle "${p?.id || '?'}"`;
    if (!ID.test(p?.id || '')) fail(where, `${who} needs a kebab-case "id"`);
    if (!str(p?.title)) fail(where, `${who} needs a "title"`);
    const basis = list(p?.basis, `${who} basis`);
    if (!basis.length) fail(where, `${who}: "basis" must name the teardown or pattern ids it rests on`);
    for (const id of basis) if (!findingIds.has(id)) fail(where, `${who}: basis "${id}" is not a teardown or pattern id`);
  }
  if (!list(r.implications, 'implications').length) warn('no implications yet: the hand-off to the mockups is empty');

  const inbox = (await fs.readdir(path.join(rd, 'inbox')).catch(() => [])).filter((f) => !f.startsWith('.'));
  if (inbox.length) console.log(`  · ${inbox.length} file(s) waiting in research/inbox/. Ask the agent to file them.`);
  return r;
}

// projects/<slug>/styles/: styles made from the project's research. Same token contract as shared styles.
async function checkProjectStyles(slug, dir) {
  const out = new Map();
  const sd = path.join(dir, 'styles');
  let index;
  try {
    index = JSON.parse(await fs.readFile(path.join(sd, 'index.json'), 'utf8'));
  } catch (err) {
    if (err.code !== 'ENOENT') fail('styles/index.json', `not valid JSON (${err.message})`);
    return out;
  }
  console.log(`projects/${slug}/styles`);
  for (const st of Array.isArray(index.styles) ? index.styles : []) {
    const who = `styles/${st?.id || '?'}`;
    if (!ID.test(st?.id || '')) {
      fail('styles/index.json', `style ${JSON.stringify(st?.name)} needs a kebab-case "id"`);
      continue;
    }
    if (styleIds.has(st.id)) fail('styles/index.json', `"${st.id}" is already a shared style; pick another id`);
    if (!st.name || !st.summary) fail('styles/index.json', `"${st.id}" needs a "name" and "summary"`);
    if (!['direction', 'control', 'remix'].includes(st.role)) fail('styles/index.json', `"${st.id}": "role" must be direction, control or remix`);
    if (st.role === 'remix' && !(Array.isArray(st.from) && st.from.length === 2)) fail('styles/index.json', `"${st.id}": a remix needs "from": [layout style, colour style] (made by npm run remix)`);
    if (!Array.isArray(st.swatches) || !st.swatches.every((c) => /^#[0-9a-f]{6}$/i.test(c))) fail('styles/index.json', `"${st.id}": "swatches" must be #rrggbb colours`);
    let css = '';
    try {
      css = await fs.readFile(path.join(sd, st.id, 'tokens.css'), 'utf8');
      const have = tokenNames(css);
      const missing = [...CONTRACT].filter((t) => !have.has(t));
      if (missing.length) fail(`${who}/tokens.css`, `missing tokens ${missing.join(', ')}`);
    } catch {
      fail(`${who}/tokens.css`, 'missing');
    }
    const md = await fs.readFile(path.join(sd, st.id, 'style.md'), 'utf8').catch(() => null);
    if (md === null) fail(`${who}/style.md`, 'missing');
    else if (st.role === 'direction') {
      if (!/^## Components/m.test(md)) console.log(`  · ${who}/style.md has no "## Components" section (see docs/guides/direction.md)`);
      else if (!/```html/.test(md)) console.log(`  · ${who}/style.md: components have no HTML snippets for screen agents to start from`);
      if (!/\*\*Colour from:?\*\*/.test(md)) console.log(`  · ${who}/style.md has no **Colour from:** line saying what in the product's world its colours come from (see docs/guides/direction.md)`);
      if (!/\*\*Signature:?\*\*/.test(md)) console.log(`  · ${who}/style.md has no **Signature:** line, the one element only this direction has (see docs/guides/direction.md)`);
      if (!/\*\*Icons:?\*\*[^\n]*\b(thin|light|regular|bold|fill|duotone)\b/.test(md)) console.log(`  · ${who}/style.md has no **Icons:** line naming its Phosphor weight (thin, light, regular, bold, fill or duotone), so screens may mix icon feels (see docs/guides/direction.md)`);
      if (st.wildcard && !/\*\*Borrowed from:?\*\*/.test(md)) console.log(`  · ${who}/style.md is the wildcard but has no **Borrowed from:** line naming the world it takes its form from (see docs/guides/direction.md)`);
    }
    if (st.wildcard !== undefined && (typeof st.wildcard !== 'boolean' || st.role !== 'direction')) fail('styles/index.json', `"${st.id}": "wildcard" must be true on one direction, or left out`);
    const accent = css.match(/--color-accent\s*:\s*(#[0-9a-f]{6})/i)?.[1];
    const display = fontOf(css, 'display');
    out.set(st.id, { ...st, accent, display, body: fontOf(css, 'body') });
  }
  // One of four directions is the wildcard: a form borrowed from a world unrelated to the product.
  const wild = [...out.values()].filter((s) => s.wildcard);
  if (wild.length > 1) fail('styles/index.json', `${wild.map((s) => s.id).join(', ')} are all marked "wildcard"; only one direction is`);
  if (!wild.length && [...out.values()].filter((s) => s.role === 'direction').length >= 4) console.log('  · no direction is the wildcard; make one of the four borrow its form from an unrelated world (see "The wildcard" in docs/guides/direction.md)');
  return out;
}

// Directions must not look like a competitor: no accent close to a competitor's, no shared display font.
function checkStylesAgainstResearch(projectStyles, research, otherFonts) {
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const dist = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
  const chroma = (h) => Math.max(...rgb(h)) - Math.min(...rgb(h));
  const warn = (msg) => console.log(`  · ${msg}`);
  // The colour and font rules below are only as good as the measurements they compare against.
  if (research && [...projectStyles.values()].some((s) => s.role === 'direction')) {
    const unmeasured = (research.competitors || []).filter((c) => c.url && !c.brand?.measured?.site).map((c) => c.name);
    if (unmeasured.length) warn(`websites not captured for ${unmeasured.join(', ')}: run npm run capture, so brand colours and fonts come from measurements, not memory`);
    if (!(research.competitors || []).some((c) => c.brand?.fonts?.length)) warn('no competitor has brand.fonts, so the display font rule had nothing to check against');
  }
  // Directions within one project must differ from each other too.
  const directions = [...projectStyles.values()].filter((s) => s.role === 'direction');
  for (let i = 0; i < directions.length; i++) {
    for (const o of directions.slice(i + 1)) {
      const d = directions[i];
      if (d.accent && o.accent && dist(d.accent, o.accent) < 60) warn(`styles/${d.id} and styles/${o.id} have close accents (${d.accent}, ${o.accent}); each direction needs its own`);
      if (d.display && d.display === o.display) warn(`styles/${d.id} and styles/${o.id} share the display font ${d.display}; each direction needs its own`);
    }
  }
  const knownIds = new Set([...(research?.teardown || []), ...(research?.patterns || []), ...(research?.direction?.principles || [])].map((x) => x.id));
  for (const st of projectStyles.values()) {
    const where = `styles/${st.id}`;
    for (const id of st.basis || []) if (!knownIds.has(id)) fail('styles/index.json', `"${st.id}": basis "${id}" is not a teardown, pattern or principle id`);
    if (st.role !== 'direction') continue;
    const same = otherFonts.find((o) => o.display && o.display === st.display && o.body === st.body);
    if (same) warn(`${where}: same fonts as ${same.at} (${st.display} and ${st.body}); choose type for this product's principles, not a past project's`);
    const near = st.accent && otherFonts.find((o) => o.accent && dist(o.accent, st.accent) < 60);
    if (near) warn(`${where}: --color-accent ${st.accent} is close to ${near.at}'s ${near.accent}; a new product's direction should come from its own research, not a past project's`);
    if (!research) continue;
    for (const c of research.competitors || []) {
      const accents = [...(c.brand?.colors || []), c.brand?.measured?.accent].filter((h) => /^#[0-9a-f]{6}$/i.test(h || '') && chroma(h) > 80);
      for (const h of accents) {
        if (st.accent && dist(st.accent, h) < 80) fail(`${where}/tokens.css`, `--color-accent ${st.accent} is too close to ${c.name}'s ${h}; a direction must stand apart`);
      }
      for (const f of c.brand?.fonts || []) {
        if (st.display && f.toLowerCase() === st.display.toLowerCase()) fail(`${where}/tokens.css`, `--font-display "${st.display}" is ${c.name}'s font; pick one no competitor uses`);
      }
    }
  }
}

if (stalePreviews) {
  console.log(`\n! ${stalePreviews} preview image(s) missing or older than their screen. Run: npm run thumbs${only ? ` -- ${only}` : ''}`);
}
if (unreviewed.length) {
  console.log(`\n! Screens changed since the last visual review in ${unreviewed.join(', ')}. Valid isn't the same as good: follow docs/guides/review.md.`);
}
if (problems) {
  console.log(`\n${problems} problem(s). Fix every one before committing or deploying: the canvas shows broken or missing content until you do.`);
  process.exit(1);
}
console.log(`\nAll good: ${screensChecked} screen file(s) in ${slugs.length} project(s).`);
