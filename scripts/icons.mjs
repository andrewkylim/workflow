// Phosphor icons (MIT, via @iconify-json/ph): one family in six weights, so each style picks the
// weight that suits it (style.md says which) and screens never mix icon sets. Shared by
// npm run icon and the registry generator.
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
export const WEIGHTS = ['thin', 'light', 'regular', 'bold', 'fill', 'duotone'];

let data;
function icons() {
  if (!data) {
    try {
      data = require('@iconify-json/ph/icons.json').icons;
    } catch {
      console.error('Icons need the Phosphor package. Run `npm install` first.');
      process.exit(1);
    }
  }
  return data;
}

// Base names (the regular weight), without the weight suffixes.
export function iconNames() {
  const suffix = new RegExp(`-(${WEIGHTS.filter((w) => w !== 'regular').join('|')})$`);
  return Object.keys(icons()).filter((n) => !suffix.test(n) || !icons()[n.replace(suffix, '')]);
}

export function iconSvg(name, { size = 24, weight = 'regular', className = `icon icon-${name}` } = {}) {
  if (!WEIGHTS.includes(weight)) throw new Error(`weight must be one of ${WEIGHTS.join(', ')}`);
  const icon = icons()[weight === 'regular' ? name : `${name}-${weight}`];
  if (!icon) return null;
  return `<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 256 256" aria-hidden="true">${icon.body}</svg>`;
}

// Names containing every word, exact matches first.
export function findIcons(words) {
  const terms = words.map((w) => w.toLowerCase());
  const score = (n) => terms.reduce((s, w) => s + (n === w ? 5 : n.split('-').includes(w) ? 3 : n.includes(w) ? 1 : 0), 0);
  return iconNames()
    .map((n) => [n, score(n)])
    .filter(([, s]) => s > 0)
    .sort((a, b) => b[1] - a[1] || a[0].length - b[0].length || a[0].localeCompare(b[0]))
    .map(([n]) => n);
}
