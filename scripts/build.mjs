// Builds a static copy of the canvas into dist/ for hosting (Cloudflare Pages, Netlify, etc).
// Same layout as the repo, plus the JSON files the local server would otherwise generate.
//   npm run build
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readProjects, readStyles } from './serve.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

await fs.rm(DIST, { recursive: true, force: true });
for (const dir of ['app', 'styles', 'projects']) {
  await fs.cp(path.join(ROOT, dir), path.join(DIST, dir), { recursive: true });
}
await fs.copyFile(path.join(ROOT, 'app', 'index.html'), path.join(DIST, 'index.html'));

const projects = await readProjects();
await fs.mkdir(path.join(DIST, 'api'), { recursive: true });
await fs.writeFile(path.join(DIST, 'api', 'projects.json'), JSON.stringify(projects));
await fs.writeFile(path.join(DIST, 'api', 'styles.json'), await readStyles());
// A fixed version: a hosted copy never changes under the viewer, so the canvas never reloads.
await fs.writeFile(path.join(DIST, 'api', 'version.json'), JSON.stringify({ version: Date.now() }));

console.log(`Built dist/ with ${projects.length} project(s).`);
