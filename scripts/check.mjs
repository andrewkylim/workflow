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
  if (!Array.isArray(manifest.screens) || manifest.screens.length === 0) fail('manifest.json', '"screens" must be a non-empty array');
  if (!Array.isArray(manifest.styles) || manifest.styles.length === 0) fail('manifest.json', '"styles" must be a non-empty array');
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

if (stalePreviews) {
  console.log(`\n! ${stalePreviews} preview image(s) missing or older than their screen. Run: npm run thumbs${only ? ` -- ${only}` : ''}`);
}
if (problems) {
  console.log(`\n${problems} problem(s) across ${screensChecked} screen file(s).`);
  process.exit(1);
}
console.log(`\nAll good: ${screensChecked} screen file(s) in ${slugs.length} project(s).`);
