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

const only = process.argv[2];
const slugs = only
  ? [only]
  : (await fs.readdir(path.join(ROOT, 'projects'), { withFileTypes: true }))
      .filter((e) => e.isDirectory())
      .map((e) => e.name);

let problems = 0;
let screensChecked = 0;
let stalePreviews = 0;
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
  try {
    await fs.access(path.join(dir, 'brief.md'));
  } catch {
    fail(slug, 'missing brief.md');
  }

  const screens = Array.isArray(manifest.screens) ? manifest.screens : [];
  const styles = Array.isArray(manifest.styles) ? manifest.styles : [];
  for (const s of screens) {
    if (!s || !ID.test(s.id || '') || typeof s.name !== 'string') fail('manifest.json', `bad screen entry ${JSON.stringify(s)}; needs { "id": "kebab-case", "name": "Label" }`);
  }
  for (const st of styles) {
    if (!styleIds.has(st)) fail('manifest.json', `unknown style "${st}"; pick from styles/index.json`);
  }

  for (const st of styles) {
    if (!styleIds.has(st)) continue;
    for (const s of screens) {
      if (!s || !ID.test(s.id || '')) continue;
      const ok = await checkScreenFile(path.join(dir, st), s.id, `${st}/${s.id}.html`, '../../../styles/base.css', `../../../styles/${st}/tokens.css`);
      if (!ok) fail(`${st}/${s.id}.html`, 'file missing');
    }
  }

  await checkDeepDives(slug, path.join(dir, 'deep-dives'));
  const research = hasResearch ? await checkResearch(slug, path.join(dir, 'research')) : null;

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

// Reads and checks one screen; returns false if the file doesn't exist.
async function checkScreenFile(folder, id, rel, baseHref, tokensHref) {
  let html;
  try {
    html = await fs.readFile(path.join(folder, `${id}.html`), 'utf8');
  } catch {
    return false;
  }
  screensChecked++;
  checkScreen(rel, html, baseHref, tokensHref);
  // Previews are optional (they need a browser to draw), so only warn.
  const htmlTime = (await fs.stat(path.join(folder, `${id}.html`))).mtimeMs;
  for (const device of ['phone', 'desktop']) {
    const t = (await fs.stat(path.join(folder, `${id}.${device}.jpg`)).catch(() => null))?.mtimeMs;
    if (!t || t < htmlTime) stalePreviews++;
  }
  return true;
}

function tokenNames(css) {
  return new Set([...css.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
}

// projects/<slug>/deep-dives/<id>/: flow.json, brief.md, a forked tokens.css and the screens.
async function checkDeepDives(slug, divesDir) {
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
    if (!styleIds.has(flow.fromStyle)) fail(at('flow.json'), `"fromStyle" must be a style in styles/index.json`);
    if (!Array.isArray(flow.sections) || flow.sections.length === 0) fail(at('flow.json'), '"sections" must be a non-empty array');
    try {
      await fs.access(path.join(dd, 'brief.md'));
    } catch {
      fail(at(''), 'missing brief.md');
    }

    // The forked tokens must keep every token name of the style they came from.
    try {
      const fork = tokenNames(await fs.readFile(path.join(dd, 'tokens.css'), 'utf8'));
      if (styleIds.has(flow.fromStyle)) {
        const source = tokenNames(await fs.readFile(path.join(ROOT, 'styles', flow.fromStyle, 'tokens.css'), 'utf8'));
        const missing = [...source].filter((t) => !fork.has(t));
        if (missing.length) fail(at('tokens.css'), `missing tokens ${missing.join(', ')}`);
      }
    } catch {
      fail(at('tokens.css'), `missing; copy styles/${flow.fromStyle}/tokens.css here`);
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
async function checkResearch(slug, rd) {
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
    if (!styleIds.has(id)) fail(where, `visualLandscape.recommendStyles has "${id}", which is not in styles/index.json`);
  }
  if (!list(r.implications, 'implications').length) warn('no implications yet: the hand-off to the mockups is empty');

  const inbox = (await fs.readdir(path.join(rd, 'inbox')).catch(() => [])).filter((f) => !f.startsWith('.'));
  if (inbox.length) console.log(`  · ${inbox.length} file(s) waiting in research/inbox/. Ask the agent to file them.`);
  return r;
}

if (stalePreviews) {
  console.log(`\n! ${stalePreviews} preview image(s) missing or older than their screen. Run: npm run thumbs${only ? ` -- ${only}` : ''}`);
}
if (problems) {
  console.log(`\n${problems} problem(s) across ${screensChecked} screen file(s).`);
  process.exit(1);
}
console.log(`\nAll good: ${screensChecked} screen file(s) in ${slugs.length} project(s).`);
