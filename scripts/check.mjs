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

function checkScreen(where, html, styleId, otherStyles) {
  if (!/^\s*<!doctype html>/i.test(html)) fail(where, 'must start with <!doctype html>');
  if (!/<meta[^>]+name="viewport"/i.test(html)) fail(where, 'missing <meta name="viewport">');
  if (!html.includes('href="../../../styles/base.css"')) fail(where, 'must link ../../../styles/base.css');
  if (!html.includes(`href="../../../styles/${styleId}/tokens.css"`)) fail(where, `must link ../../../styles/${styleId}/tokens.css`);
  for (const other of otherStyles) {
    if (html.includes(`styles/${other}/tokens.css`)) fail(where, `links another style's tokens (${other})`);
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
    const others = [...styleIds].filter((x) => x !== st);
    for (const s of screens) {
      if (!s || !ID.test(s.id || '')) continue;
      const rel = `${st}/${s.id}.html`;
      let html;
      try {
        html = await fs.readFile(path.join(dir, st, `${s.id}.html`), 'utf8');
      } catch {
        fail(rel, 'file missing');
        continue;
      }
      screensChecked++;
      checkScreen(rel, html, st, others);
      // Previews are optional (they need a browser to draw), so only warn.
      const htmlTime = (await fs.stat(path.join(dir, st, `${s.id}.html`))).mtimeMs;
      for (const device of ['phone', 'desktop']) {
        const t = (await fs.stat(path.join(dir, st, `${s.id}.${device}.jpg`)).catch(() => null))?.mtimeMs;
        if (!t || t < htmlTime) stalePreviews++;
      }
    }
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
