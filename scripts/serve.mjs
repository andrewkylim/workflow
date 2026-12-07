// Zero-dependency local server for the mockup canvas.
// Serves the repo as static files, plus three small JSON endpoints:
//   GET /api/projects.json  -> every projects/<slug>/manifest.json, with its slug
//   GET /api/styles.json    -> styles/index.json
//   GET /api/version.json   -> a number that changes whenever a project or style file changes
// scripts/build.mjs writes the same three files into dist/ for static hosting.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT) || 4321;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.md': 'text/markdown; charset=utf-8',
};

async function screenFiles(dir) {
  const names = await fs.readdir(dir).catch(() => []);
  return names.filter((f) => f.endsWith('.html') || f.endsWith('.jpg'));
}

// projects/<slug>/deep-dives/<id>/flow.json plus the screens and previews in that folder.
async function readDeepDives(dir) {
  const dives = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true }).catch(() => [])) {
    if (!e.isDirectory()) continue;
    try {
      const flow = JSON.parse(await fs.readFile(path.join(dir, e.name, 'flow.json'), 'utf8'));
      dives.push({ id: e.name, ...flow, files: await screenFiles(path.join(dir, e.name)) });
    } catch {
      // No flow.json yet, or mid-write.
    }
  }
  return dives.sort((a, b) => a.id.localeCompare(b.id));
}

// projects/<slug>/research/research.json, if the project has research.
async function readResearch(dir) {
  try {
    return JSON.parse(await fs.readFile(path.join(dir, 'research', 'research.json'), 'utf8'));
  } catch {
    return null; // none yet, or mid-write
  }
}

// projects/<slug>/moodboard/moodboard.json, if the project has a mood board.
async function readMoodboard(dir) {
  try {
    return JSON.parse(await fs.readFile(path.join(dir, 'moodboard', 'moodboard.json'), 'utf8'));
  } catch {
    return null;
  }
}

// projects/<slug>/concepts/concepts.json plus the sketches in concepts/<concept-id>/, if the
// project has explored concepts (different takes on what the product is).
async function readConcepts(dir) {
  try {
    const data = JSON.parse(await fs.readFile(path.join(dir, 'concepts', 'concepts.json'), 'utf8'));
    const files = [];
    for (const c of data.concepts || []) files.push(...(await screenFiles(path.join(dir, 'concepts', String(c.id)))).map((f) => `${c.id}/${f}`));
    return { ...data, files };
  } catch {
    return null;
  }
}

// projects/<slug>/riffs/<set>/riff.json plus its variants: other ways one screen could work.
async function readRiffs(dir) {
  const sets = [];
  for (const e of await fs.readdir(path.join(dir, 'riffs'), { withFileTypes: true }).catch(() => [])) {
    if (!e.isDirectory()) continue;
    try {
      const riff = JSON.parse(await fs.readFile(path.join(dir, 'riffs', e.name, 'riff.json'), 'utf8'));
      sets.push({ id: e.name, ...riff, files: await screenFiles(path.join(dir, 'riffs', e.name)) });
    } catch {
      // No riff.json yet, or mid-write.
    }
  }
  return sets.sort((a, b) => a.id.localeCompare(b.id));
}

// projects/<slug>/styles/index.json: the project's own styles, made from its research.
async function readProjectStyles(dir) {
  try {
    return JSON.parse(await fs.readFile(path.join(dir, 'styles', 'index.json'), 'utf8')).styles || [];
  } catch {
    return [];
  }
}

export async function readProjects() {
  const dir = path.join(ROOT, 'projects');
  const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => []);
  const projects = [];
  for (const e of entries) {
    if (!e.isDirectory()) continue;
    try {
      const raw = await fs.readFile(path.join(dir, e.name, 'manifest.json'), 'utf8');
      // Which screens and preview images exist, as "<style>/<file>", so the canvas knows
      // what to load and what to show as a placeholder.
      const files = [];
      for (const sub of await fs.readdir(path.join(dir, e.name), { withFileTypes: true })) {
        if (!sub.isDirectory() || ['assets', 'concepts', 'deep-dives', 'moodboard', 'research', 'riffs', 'styles'].includes(sub.name)) continue;
        files.push(...(await screenFiles(path.join(dir, e.name, sub.name))).map((f) => `${sub.name}/${f}`));
      }
      projects.push({ slug: e.name, ...JSON.parse(raw), files, deepDives: await readDeepDives(path.join(dir, e.name, 'deep-dives')),
        research: await readResearch(path.join(dir, e.name)),
        moodboard: await readMoodboard(path.join(dir, e.name)),
        concepts: await readConcepts(path.join(dir, e.name)),
        riffs: await readRiffs(path.join(dir, e.name)),
        projectStyles: await readProjectStyles(path.join(dir, e.name)),
      });
    } catch {
      // No manifest yet, or it is mid-write: skip it until it parses.
    }
  }
  projects.sort((a, b) => String(b.created || '').localeCompare(String(a.created || '')) || a.slug.localeCompare(b.slug));
  return projects;
}

export async function readStyles() {
  return fs.readFile(path.join(ROOT, 'styles', 'index.json'), 'utf8');
}

export async function latestMtime(dir) {
  let latest = 0;
  const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => []);
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) latest = Math.max(latest, await latestMtime(p));
    else latest = Math.max(latest, (await fs.stat(p).catch(() => ({ mtimeMs: 0 }))).mtimeMs);
  }
  return latest;
}

function send(res, status, body, type) {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname === '/api/projects.json') {
      return send(res, 200, JSON.stringify(await readProjects()), MIME['.json']);
    }
    if (url.pathname === '/api/styles.json') {
      return send(res, 200, await readStyles(), MIME['.json']);
    }
    if (url.pathname === '/api/version.json') {
      const v = Math.max(await latestMtime(path.join(ROOT, 'projects')), await latestMtime(path.join(ROOT, 'styles')));
      return send(res, 200, JSON.stringify({ version: v }), MIME['.json']);
    }

    let rel = decodeURIComponent(url.pathname);
    if (rel === '/') rel = '/app/index.html';
    const file = path.resolve(ROOT, '.' + rel);
    if (!file.startsWith(ROOT + path.sep)) return send(res, 403, 'Forbidden', 'text/plain');
    const stat = await fs.stat(file).catch(() => null);
    if (!stat || !stat.isFile()) return send(res, 404, 'Not found', 'text/plain');
    send(res, 200, await fs.readFile(file), MIME[path.extname(file).toLowerCase()] || 'application/octet-stream');
  } catch (err) {
    send(res, 500, String(err), 'text/plain');
  }
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  server.on('error', (err) => {
    if (err.code !== 'EADDRINUSE') throw err;
    console.error(`Port ${PORT} is in use (another checkout's canvas?). Run on another port: PORT=${PORT + 1} npm run dev`);
    process.exit(1);
  });
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`Mockup canvas running at http://localhost:${PORT}`);
  });
}
