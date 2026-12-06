// The Mood view: one project's mood board, from projects/<slug>/moodboard/moodboard.json
// (see docs/guides/moodboard.md). Visual first: a dense wall of images, palettes, type and
// words per board, captions only on hover. A "market" board is drawn automatically from the
// research (logos, measured palettes, fonts, screens) so every direction is seen against it.

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'style' && typeof v === 'object') for (const [p, val] of Object.entries(v)) node.style.setProperty(p, val);
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== null && v !== false) node.setAttribute(k, v);
  }
  for (const c of children.flat(Infinity)) if (c != null && c !== false) node.append(c);
  return node;
}

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

// Google Fonts named by type pins, project styles and competitors, loaded once so every
// specimen is set in its real face.
function loadFonts(families) {
  document.getElementById('mood-fonts')?.remove();
  const list = [...new Set(families.filter(Boolean).map(cap))];
  if (!list.length) return;
  const q = list.map((f) => `family=${encodeURIComponent(f).replace(/%20/g, '+')}:wght@400;700`).join('&');
  document.head.append(el('link', { id: 'mood-fonts', rel: 'stylesheet', href: `https://fonts.googleapis.com/css2?${q}&display=swap` }));
}

// Pins drawn from research.json: what the market already looks like.
function marketPins(research) {
  const pins = [];
  for (const c of research?.competitors || []) {
    if (c.brand?.logo) pins.push({ id: `m-${c.id}-logo`, kind: 'brand', src: c.brand.logo, caption: c.name });
    if (c.brand?.colors?.length) pins.push({ id: `m-${c.id}-pal`, kind: 'palette', colors: c.brand.colors.slice(0, 5), caption: `${c.name}'s colours` });
    if (c.brand?.fonts?.[0]) pins.push({ id: `m-${c.id}-type`, kind: 'type', font: c.brand.fonts[0], sample: c.name, caption: `${c.name} sets type in ${cap(c.brand.fonts[0])}` });
    for (const s of (c.screenshots || []).filter((x) => x.source !== 'site').slice(0, 2)) {
      pins.push({ id: `m-${c.id}-${s.file}`, kind: 'screen', src: s.file, caption: `${c.name}: ${s.caption || s.moment || ''}` });
    }
  }
  return pins;
}

export function renderMood(pane, project, styles) {
  const m = project.moodboard;
  const moodBase = `/projects/${project.slug}/moodboard/`;
  const researchBase = `/projects/${project.slug}/research/`;
  const styleFor = (id) => (project.projectStyles || []).find((x) => x.id === id) || styles[id];
  const own = m.pins || [];
  const market = marketPins(project.research);
  const boards = [...(m.boards || [])].sort((a, b) => (a.id === 'shared' ? -1 : b.id === 'shared' ? 1 : 0));
  if (market.length) boards.push({ id: 'market', name: 'The market today', feeling: ['what we stand apart from'], note: 'Drawn from the research: competitors’ logos, measured colours, fonts and screens.' });
  const pinsOf = (id) => (id === 'market' ? market : own.filter((p) => p.board === id));

  loadFonts([
    ...own.filter((p) => p.kind === 'type').map((p) => p.font),
    ...market.filter((p) => p.kind === 'type').map((p) => p.font),
    ...(project.projectStyles || []).flatMap((s) => s.fonts || []),
  ]);

  // Image pins size themselves once loaded: landscape 2×2, portrait 1×3, square 2×2.
  const sizeTo = (fig, img) => {
    const r = img.naturalWidth / img.naturalHeight;
    fig.classList.add(r > 1.25 ? 'land' : r < 0.8 ? 'port' : 'sq');
  };

  const pin = (p, i) => {
    const src = p.src ? researchBase + p.src : p.file ? moodBase + p.file : null;
    const text = el(
      'figcaption',
      {},
      p.caption ? el('span', {}, p.caption) : null,
      p.credit ? el('a', { href: p.source || '#', target: '_blank', rel: 'noopener', class: 'mb-credit' }, p.credit) : null,
    );
    const cls = `mb-pin mb-${p.kind}${p.size === 'l' || (i === 0 && p.kind === 'photo') ? ' big' : ''}`;
    if (p.kind === 'palette') {
      return el('figure', { class: cls, tabindex: '0' }, el('div', { class: 'mb-swatches' }, (p.colors || []).map((c) => el('span', { style: { background: c } }, el('i', {}, c)))), text);
    }
    if (p.kind === 'type') {
      return el('figure', { class: cls, tabindex: '0' }, el('p', { class: 'mb-specimen', style: { 'font-family': `"${cap(p.font)}", serif` } }, p.sample || 'Aa'), el('p', { class: 'mb-font' }, cap(p.font)), text);
    }
    if (p.kind === 'copy') {
      return el('figure', { class: cls, tabindex: '0' }, el('blockquote', {}, p.text), text);
    }
    if (!src) return el('figure', { class: cls, tabindex: '0' }, el('a', { href: p.source, target: '_blank', rel: 'noopener', class: 'mb-link' }, p.caption || p.source));
    const img = el('img', { src, alt: p.caption || '', loading: 'lazy' });
    const fig = el('figure', { class: cls, tabindex: '0' }, img, text);
    if (p.kind !== 'brand') img.addEventListener('load', () => sizeTo(fig, img), { once: true });
    return fig;
  };

  // A board's kit: the style it became (swatches and fonts), when there is one.
  const kit = (b) => {
    const st = styleFor(b.id);
    if (!st) return null;
    const [display, body] = st.fonts || [];
    return el(
      'div',
      { class: 'mb-kit' },
      el('div', { class: 'mb-kit-swatches' }, (st.swatches || []).map((c) => el('i', { style: { background: c }, title: c }))),
      display ? el('span', { style: { 'font-family': `"${display}", serif` } }, display) : null,
      body ? el('span', { class: 'mb-kit-body', style: { 'font-family': `"${body}", sans-serif` } }, body) : null,
    );
  };

  const sections = boards.map((b) =>
    el(
      'section',
      { class: `mb-board${b.id === 'market' ? ' mb-market' : ''}`, 'data-board': b.id, id: `board-${b.id}` },
      el(
        'header',
        { class: 'mb-head' },
        el('div', {}, el('h2', {}, b.name || styleFor(b.id)?.name || b.id), b.feeling?.length ? el('p', { class: 'mb-feeling' }, b.feeling.join(' · ')) : null, b.note ? el('p', { class: 'mb-note' }, b.note) : null),
        kit(b),
      ),
      el('div', { class: 'mb-wall' }, pinsOf(b.id).map(pin)),
    ),
  );

  const filter = (id) => {
    for (const s of sections) s.hidden = id !== 'all' && s.dataset.board !== id;
    for (const c of tabs.querySelectorAll('button')) c.classList.toggle('on', c.dataset.board === id);
    pane.scrollTop = 0;
  };
  const tabs = el(
    'nav',
    { class: 'mb-tabs' },
    el('button', { 'data-board': 'all', class: 'on', onclick: () => filter('all') }, 'All'),
    boards.map((b) => el('button', { 'data-board': b.id, onclick: () => filter(b.id) }, b.name || b.id)),
  );

  pane.replaceChildren(
    el(
      'div',
      { class: 'mb-page' },
      el('header', { class: 'mb-top' }, el('h1', {}, m.title || project.title), m.summary ? el('p', {}, m.summary) : null),
      tabs,
      sections,
    ),
  );
}
