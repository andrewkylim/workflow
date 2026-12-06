// Phosphor icons as inline SVG for screens. They draw in currentColor, so they take the colour of
// the text around them and pass the checker. Use the weight your style's style.md names.
//   npm run icon -- --find <words>                       icons whose name matches, e.g. --find calendar
//   npm run icon -- <name> [<name> …] [--weight bold] [--size 20]
// Weights: thin, light, regular (default), bold, fill, duotone.
import { WEIGHTS, findIcons, iconSvg } from './icons.mjs';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i < 0 ? fallback : args[i + 1];
};
const words = args.filter((a, i) => !a.startsWith('--') && !['--size', '--weight'].includes(args[i - 1]));

if (args.includes('--find')) {
  const hits = findIcons(words).slice(0, 40);
  console.log(hits.length ? hits.join('\n') : `No icon matches "${words.join(' ')}". Try a plainer or related word (home → house, settings → gear).`);
  process.exit(0);
}
if (!words.length) {
  console.error(`Usage: npm run icon -- --find <words>   or   npm run icon -- <name> [<name> …] [--weight ${WEIGHTS.join('|')}] [--size 24]`);
  process.exit(1);
}
const weight = opt('weight', 'regular');
if (!WEIGHTS.includes(weight)) {
  console.error(`--weight must be one of ${WEIGHTS.join(', ')}`);
  process.exit(1);
}
for (const name of words) {
  const svg = iconSvg(name, { size: opt('size', '24'), weight });
  console.log(svg || `<!-- no icon "${name}"; try npm run icon -- --find ${name.split('-')[0]} -->`);
}
