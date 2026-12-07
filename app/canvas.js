import { renderResearch } from './research.js';
import { renderMood } from './mood.js';

// The mockup canvas. Two layouts on one pan/zoom surface:
//   Explore: styles as rows, screens as columns, each screen at phone and desktop size.
//   Deep dive: one style's full UI as a flow map, sections as rows, with arrows between screens.

const DEVICES = [
  { id: 'phone', label: 'Phone', width: 390, height: 844 },
  { id: 'desktop', label: 'Desktop', width: 1440, height: 900 },
];
const MIN_ZOOM = 0.02;
const MAX_ZOOM = 4;

const $ = (id) => document.getElementById(id);
const viewport = $('viewport');
const world = $('world');
const projectSelect = $('project');
const researchPane = $('research');

let projects = [];
let styles = {};
let registry = { components: [] };
// A project's own style (made from its research) wins over a shared one with the same id.
const styleOf = (project, id) => (project.projectStyles || []).find((x) => x.id === id) || styles[id];
let current = null;
let tab = 'explore'; // 'explore' or a deep dive id
let view = { x: 0, y: 0, k: 1 };
let version = 0;

// ---------- view ----------

function apply() {
  world.style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.k})`;
  $('zoom-level').textContent = `${Math.round(view.k * 100)}%`;
  saveView();
  scheduleLive();
  placeSelection();
}

function zoomAt(px, py, factor) {
  const k = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, view.k * factor));
  view.x = px - (px - view.x) * (k / view.k);
  view.y = py - (py - view.y) * (k / view.k);
  view.k = k;
  apply();
}

// Fit a rectangle given in world coordinates into the viewport.
function fitRect(x, y, w, h, pad = 0.92) {
  const vw = viewport.clientWidth;
  const vh = viewport.clientHeight;
  const k = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.min(vw / w, vh / h) * pad));
  view = { k, x: (vw - w * k) / 2 - x * k, y: (vh - h * k) / 2 - y * k };
  apply();
}

function fitAll() {
  fitRect(0, 0, world.offsetWidth, world.offsetHeight);
}

function zoomToElement(el) {
  const r = el.getBoundingClientRect();
  const v = viewport.getBoundingClientRect();
  const x = (r.left - v.left - view.x) / view.k;
  const y = (r.top - v.top - view.y) / view.k;
  fitRect(x, y, r.width / view.k, r.height / view.k, 0.9);
}

function viewKey() {
  return current ? `workflow:view:${current.slug}:${tab}` : null;
}
function saveView() {
  try {
    if (viewKey()) localStorage.setItem(viewKey(), JSON.stringify(view));
  } catch {}
}
function loadView() {
  try {
    const v = JSON.parse(localStorage.getItem(viewKey()));
    if (v && Number.isFinite(v.k)) return v;
  } catch {}
  return null;
}

// ---------- input ----------

viewport.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    if (trying) return; // scrolling over the screen goes to the screen; elsewhere it does nothing
    const r = viewport.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) {
      zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * 0.01));
    } else {
      view.x -= e.deltaX;
      view.y -= e.deltaY;
      apply();
    }
  },
  { passive: false },
);

// One pointer drags (or taps to zoom into a frame); two pointers pinch-zoom.
// On touch screens a finger's events go to the element it first touched. Frames swap their
// preview for a live page as you zoom, so that element can vanish mid-gesture and the
// "finger lifted" event never arrives. A finger that never lifts would turn every later
// pinch into a three-finger gesture and zooming would stop. So: capture every pointer to
// the viewport, start fresh whenever a new gesture begins, and don't swap frames mid-gesture.
const pointers = new Map();
let drag = null;
let pinch = null;

function local(e) {
  const r = viewport.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
}
function pinchState() {
  const [a, b] = [...pointers.values()];
  return { dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
}

viewport.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || e.target.closest('a, button')) return;
  // Trying a screen: the canvas stands still. A press outside the screen ends it.
  if (trying) {
    if (!e.target.closest('.device.trying')) stopTrying();
    return;
  }
  // The primary pointer is the first finger of a new gesture, so no other finger can still be
  // down: forget any that never reported lifting.
  if (e.isPrimary) {
    pointers.clear();
    drag = null;
    pinch = null;
  }
  if (pointers.size >= 2) return; // a third finger is ignored
  try {
    viewport.setPointerCapture(e.pointerId);
  } catch {}
  pointers.set(e.pointerId, local(e));
  if (pointers.size === 1) {
    drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x: view.x, y: view.y, moved: false, target: e.target };
  } else {
    drag = null;
    pinch = { ...pinchState(), view: { ...view } };
  }
});
viewport.addEventListener('pointermove', (e) => {
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, local(e));
  if (pinch && pointers.size === 2) {
    const now = pinchState();
    const v0 = pinch.view;
    const k = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, (v0.k * now.dist) / pinch.dist));
    // Keep the world point under the starting midpoint under the current midpoint.
    view = { k, x: now.mx - ((pinch.mx - v0.x) / v0.k) * k, y: now.my - ((pinch.my - v0.y) / v0.k) * k };
    apply();
    return;
  }
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.sx;
  const dy = e.clientY - drag.sy;
  if (!drag.moved && Math.hypot(dx, dy) > 6) {
    drag.moved = true;
    viewport.classList.add('dragging');
  }
  if (drag.moved) {
    view.x = drag.x + dx;
    view.y = drag.y + dy;
    apply();
  }
});
const endPointer = (e) => {
  if (!pointers.delete(e.pointerId)) return;
  if (drag && e.pointerId === drag.id && !drag.moved && e.type === 'pointerup') tap(drag.target.closest('.device'));
  if (pointers.size < 2) pinch = null;
  // Lifting one finger of a pinch leaves a drag-free state until all fingers are up.
  if (pointers.size === 0 || (drag && e.pointerId === drag.id)) drag = null;
  if (pointers.size === 0) viewport.classList.remove('dragging');
};
viewport.addEventListener('pointerup', endPointer);
viewport.addEventListener('pointercancel', endPointer);
viewport.addEventListener('lostpointercapture', endPointer);

// Safari's own pinch gesture would zoom the whole page (for example when pinching on the
// top bar), leaving the canvas stuck at the wrong size. Pinch always means the canvas.
for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
  document.addEventListener(type, (e) => e.preventDefault(), { passive: false });
}

window.addEventListener('keydown', (e) => {
  if (e.target.closest('select, input, textarea') || isPage(tab)) return;
  if (e.key === 'Escape') return trying ? stopTrying() : select(null);
  if (trying) return;
  const cx = viewport.clientWidth / 2;
  const cy = viewport.clientHeight / 2;
  if (e.key === '0') fitAll();
  else if (e.key === '+' || e.key === '=') zoomAt(cx, cy, 1.25);
  else if (e.key === '-' || e.key === '_') zoomAt(cx, cy, 0.8);
});

$('zoom-in').onclick = () => zoomAt(viewport.clientWidth / 2, viewport.clientHeight / 2, 1.25);
$('zoom-out').onclick = () => zoomAt(viewport.clientWidth / 2, viewport.clientHeight / 2, 0.8);
$('zoom-level').onclick = fitAll;
$('fit').onclick = fitAll;
window.addEventListener('resize', () => apply());

// ---------- selecting and trying a screen ----------
// Exploring the canvas and using one screen are separate modes, so a pan never turns into a
// tap inside a screen. A tap selects a frame (blue ring and a small bar); a double tap zooms
// to it. "Try it" fits the frame, dims everything else and passes input into the screen, so
// it can be scrolled and clicked. Done, Esc or a press outside returns to the canvas.
let selected = null;
let trying = null;
let lastTap = { device: null, at: 0 };
const slotOf = new WeakMap();

const ring = el('div', { class: 'select-ring', hidden: '' });
const bar = el('div', { class: 'frame-bar', hidden: '' });
const tryButton = el('button', { type: 'button' });
const openLink = el('a', { target: '_blank', rel: 'noopener' }, 'Open ↗');
// Open (the screen in its own tab) works better than Try it on every device, so it's the only action.
bar.append(openLink);
viewport.append(ring, bar);
tryButton.addEventListener('click', () => (trying ? stopTrying() : startTrying(selected)));

function tap(device) {
  const now = Date.now();
  if (device && lastTap.device === device && now - lastTap.at < 350) {
    lastTap = { device: null, at: 0 };
    return zoomToElement(device);
  }
  lastTap = { device, at: now };
  select(device);
}

function select(device) {
  selected = device;
  if (device) openLink.href = device.dataset.url;
  placeSelection();
}

function startTrying(device) {
  if (!device) return;
  trying = device;
  device.classList.add('trying');
  viewport.classList.add('trying');
  $('controls').hidden = true; // zoom does nothing while trying, and the buttons would cover the screen
  const slot = slotOf.get(device);
  if (slot) slot.forceLive = true;
  zoomToElement(device);
  updateLive();
}

function stopTrying() {
  if (!trying) return;
  const slot = slotOf.get(trying);
  if (slot) slot.forceLive = false;
  trying.classList.remove('trying');
  viewport.classList.remove('trying');
  $('controls').hidden = false;
  trying = null;
  placeSelection();
  scheduleLive();
}

// The ring and bar live in screen space so they stay crisp at any zoom.
function placeSelection() {
  if (!selected || !selected.isConnected) {
    ring.hidden = bar.hidden = true;
    return;
  }
  const r = selected.getBoundingClientRect();
  const v = viewport.getBoundingClientRect();
  const left = r.left - v.left;
  const top = r.top - v.top;
  Object.assign(ring.style, { left: `${left - 6}px`, top: `${top - 6}px`, width: `${r.width + 12}px`, height: `${r.height + 12}px` });
  tryButton.textContent = trying ? 'Done' : '▶ Try it';
  bar.style.left = `${Math.max(8, left - 6)}px`;
  bar.style.top = `${Math.max(8, top - 52)}px`;
  ring.hidden = bar.hidden = false;
}

// ---------- rendering ----------

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
    else if (v !== undefined && v !== null) node.setAttribute(k, v);
  }
  for (const c of children.flat()) if (c != null) node.append(c);
  return node;
}

const SVG = 'http://www.w3.org/2000/svg';
function svg(tag, attrs = {}, ...children) {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  for (const c of children) node.append(c);
  return node;
}

// ---------- live frames ----------
// Each screen is a full web page, and phones run out of memory with dozens loaded at once
// (Safari reloads, then shows "A problem repeatedly occurred"). So frames start as a preview
// image (from `npm run thumbs`) or a coloured placeholder, and only frames in view become
// real iframes, up to a per-device budget. A frame with a preview stays an image until it's
// shown bigger than the image's own resolution, so the zoomed-out overview is all images.
const isPhone = Math.min(screen.width, screen.height) < 600;
const isTouch = matchMedia('(pointer: coarse)').matches;
const LIVE_BUDGET = isPhone ? 4 : isTouch ? 10 : 40;
let slots = [];
let liveTimer = 0;

function scheduleLive() {
  clearTimeout(liveTimer);
  liveTimer = setTimeout(updateLive, 150);
}

function updateLive() {
  // Never swap a frame out from under a finger: wait until the gesture ends.
  if (pointers.size > 0) return scheduleLive();
  const v = viewport.getBoundingClientRect();
  const visible = [];
  for (const slot of slots) {
    const r = slot.box.getBoundingClientRect();
    const w = Math.min(r.right, v.right) - Math.max(r.left, v.left);
    const h = Math.min(r.bottom, v.bottom) - Math.max(r.top, v.top);
    const sharpEnough = slot.previewPx && r.width * devicePixelRatio <= slot.previewPx;
    if (w > 0 && h > 0 && !sharpEnough) visible.push({ slot, area: w * h });
  }
  // Biggest on screen first: those are the frames the viewer is looking at.
  visible.sort((a, b) => b.area - a.area);
  const keep = new Set(visible.slice(0, LIVE_BUDGET).map((x) => x.slot));
  for (const slot of slots) if (slot.forceLive) keep.add(slot);
  for (const slot of slots) {
    if (keep.has(slot) && !slot.iframe) {
      // Load the page hidden on top of the preview and swap only once it has rendered,
      // so the frame goes from soft to sharp instead of flashing white.
      const iframe = el('iframe', { src: slot.src, width: slot.width, height: slot.height, title: slot.title, tabindex: '-1', class: 'loading' });
      iframe.addEventListener('load', () => requestAnimationFrame(() => {
        if (slot.iframe !== iframe) return;
        // Keys typed while a tried screen has focus go to its page: Esc there still ends Try it.
        try {
          iframe.contentWindow.addEventListener('keydown', (e) => e.key === 'Escape' && stopTrying());
        } catch {}
        iframe.classList.remove('loading');
        slot.placeholder.remove();
      }), { once: true });
      slot.iframe = iframe;
      slot.box.append(iframe);
    } else if (!keep.has(slot) && slot.iframe) {
      slot.iframe = null;
      slot.box.replaceChildren(slot.placeholder);
    }
  }
}

function isDark(hex) {
  const n = parseInt(String(hex).replace('#', '').slice(0, 6).padEnd(6, 'f'), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b < 128;
}

// One screen at one device size.
//   folder: URL of the folder holding the screen, e.g. /projects/x/soft
//   files:  Set of file names that exist in that folder
//   st:     the style entry (for name and placeholder colours)
//   pageUrl: load this URL instead of <folder>/<screen>.html (registry previews), always present
function renderFrame(folder, files, st, screen, device, pageUrl = null) {
  const url = pageUrl || `${folder}/${screen.id}.html`;
  const size = { width: `${device.width}px`, height: `${device.height}px` };
  const box = el('div', {
    class: `device ${device.id}`,
    style: { width: `${device.width + (device.id === 'phone' ? 24 : 2)}px` },
  });
  box.dataset.url = url;
  if (pageUrl || files.has(`${screen.id}.html`)) {
    const preview = `${screen.id}.${device.id}.jpg`;
    let placeholder;
    if (files.has(preview)) {
      placeholder = el('img', {
        class: 'preview',
        src: `${folder}/${preview}?v=${version}`,
        alt: `${screen.name}, ${st.name}, ${device.label}`,
        draggable: 'false',
        style: size,
      });
    } else {
      // No preview yet: a coloured card. Swatches are [background, …, accent, …].
      const bg = (st.swatches || [])[0] || '#ffffff';
      const accent = (st.swatches || [])[2];
      placeholder = el(
        'div',
        { class: 'slot', style: { ...size, background: bg, color: isDark(bg) ? '#f5f5f5' : '#111111' } },
        el('span', { class: 'slot-bar', style: { background: accent || 'currentColor' } }),
        el('strong', {}, screen.name),
        el('span', {}, 'zoom in to load'),
      );
    }
    box.append(placeholder);
    const slot = {
      box,
      placeholder,
      iframe: null,
      src: pageUrl ? `${url}&v=${version}` : `${url}?v=${version}`,
      width: device.width,
      height: device.height,
      title: `${screen.name}, ${st.name}, ${device.label}`,
      // Width in pixels of the preview image (see DEVICES in scripts/thumbs.mjs), if there is one.
      previewPx: placeholder.tagName === 'IMG' ? (device.id === 'phone' ? 195 : 360) : 0,
      forceLive: false,
    };
    slots.push(slot);
    slotOf.set(box, slot);
  } else {
    box.append(el('div', { class: 'missing', style: size }, el('strong', {}, screen.name), el('span', {}, 'not generated yet')));
  }
  return el(
    'div',
    { class: 'frame' },
    el('div', { class: 'frame-label' }, el('span', {}, `${device.label} · ${device.width}`), el('a', { href: url, target: '_blank', rel: 'noopener' }, 'open ↗')),
    box,
  );
}

function styleHead(st, extra) {
  return el(
    'div',
    { class: 'row-head' },
    el('h2', {}, st.name),
    el('p', {}, st.summary),
    el('div', { class: 'swatches' }, (st.swatches || []).map((c) => el('span', { style: { background: c } }))),
    extra,
  );
}

function renderExplore(project) {
  const screens = project.screens || [];
  const styleIds = project.styles || [];
  $('meta').textContent = `${project.idea || ''} · ${styleIds.length} styles × ${screens.length} screens`;
  world.className = 'world explore';
  world.style.gridTemplateColumns = `auto repeat(${screens.length}, auto)`;

  // With research: what these designs set out to answer, linking back to each finding.
  const patterns = Object.fromEntries((project.research?.patterns || []).map((x) => [x.id, x]));
  const answers = (project.answers || []).filter((id) => patterns[id]);
  if (answers.length) {
    world.append(
      el(
        'div',
        { class: 'explore-note' },
        el('span', {}, 'Designed to answer'),
        answers.map((id) => el('button', { 'data-tab': 'research', 'data-anchor': `pattern-${id}` }, patterns[id].title)),
      ),
    );
  }

  world.append(el('div'));
  for (const s of screens) world.append(el('div', { class: 'col-head' }, s.name));

  for (const styleId of styleIds) {
    const st = styleOf(project, styleId) || { name: styleId, summary: '', swatches: [] };
    const files = new Set((project.files || []).filter((f) => f.startsWith(`${styleId}/`)).map((f) => f.slice(styleId.length + 1)));
    const dive = (project.deepDives || []).find((d) => d.fromStyle === styleId);
    const link = dive ? el('button', { class: 'dive-link', 'data-tab': dive.id }, 'Open deep dive →') : null;
    const why = project.styleNotes?.[styleId];
    world.append(styleHead(st, [why ? el('p', { class: 'style-why' }, why) : null, link]));
    for (const screen of screens) {
      world.append(el('div', { class: 'cell' }, DEVICES.map((d) => renderFrame(`/projects/${project.slug}/${styleId}`, files, st, screen, d))));
    }
  }
}

// Concepts: different takes on what the product is, one row each: the pitch beside its store
// listing and its core screen, sketched at phone size in one plain shared style.
function renderConcepts(project) {
  const c = project.concepts;
  const list = c.concepts || [];
  const st = styles[c.style] || { name: c.style, swatches: [] };
  const files = new Set(c.files || []);
  const patterns = Object.fromEntries((project.research?.patterns || []).map((x) => [x.id, x]));
  const phone = DEVICES.filter((d) => d.id === 'phone');
  $('meta').textContent = `${list.length} concepts${c.chosen ? ` · going forward: ${list.find((x) => x.id === c.chosen)?.names?.[0] || c.chosen}` : ''}`;
  world.className = 'world concepts';
  world.style.gridTemplateColumns = 'auto auto auto';

  if (c.question || c.why) {
    world.append(el('div', { class: 'explore-note concept-question' }, c.question ? el('span', {}, c.question) : null, c.why ? el('p', {}, c.why) : null));
  }
  world.append(el('div'), el('div', { class: 'col-head' }, 'Store listing'), el('div', { class: 'col-head' }, 'Core screen'));
  for (const k of list) {
    const [name, ...others] = k.names || [k.id];
    const fact = (label, text) => (text ? el('div', { class: 'concept-fact' }, el('dt', {}, label), el('dd', {}, text)) : null);
    world.append(
      el(
        'div',
        { class: `row-head concept-head${k.id === c.chosen ? ' chosen' : ''}` },
        k.id === c.chosen ? el('span', { class: 'concept-badge' }, 'Going forward') : null,
        el('h2', {}, name),
        el('p', { class: 'concept-pitch' }, k.pitch),
        el('dl', {}, fact('For', k.for), fact('Built around', k.builtAround), fact('Borrowed from', k.borrowedFrom), fact('Riskiest assumption', k.risk), fact('Other names', others.join(' · '))),
        (k.answers || []).filter((id) => patterns[id]).map((id) => el('button', { class: 'concept-answer', 'data-tab': 'research', 'data-anchor': `pattern-${id}` }, patterns[id].title)),
      ),
    );
    const folder = `/projects/${project.slug}/concepts/${k.id}`;
    const mine = new Set([...files].filter((f) => f.startsWith(`${k.id}/`)).map((f) => f.slice(k.id.length + 1)));
    for (const screen of [{ id: 'listing', name: `${name}: store listing` }, k.core || { id: 'core', name: 'Core screen' }]) {
      world.append(el('div', { class: 'cell' }, phone.map((d) => renderFrame(folder, mine, st, screen, d))));
    }
  }
}

// Riffs: other ways one screen could work, in one style. One row per riffed screen: the screen
// as designed in Explore, then each variant with its idea above it. Phone only.
function renderRiffs(project) {
  const sets = project.riffs || [];
  const phone = DEVICES.filter((d) => d.id === 'phone');
  const most = Math.max(0, ...sets.map((r) => (r.variants || []).length));
  $('meta').textContent = `${sets.length} riffed screen${sets.length === 1 ? '' : 's'}`;
  world.className = 'world riffs';
  world.style.gridTemplateColumns = `auto repeat(${most + 1}, auto)`;
  const caption = (name, idea) => el('div', { class: 'riff-cap', title: idea ? `${name}: ${idea}` : name }, el('h3', {}, name), idea ? el('p', {}, idea) : null);
  for (const r of sets) {
    const st = styleOf(project, r.style) || { name: r.style, swatches: [] };
    const screen = (project.screens || []).find((s) => s.id === r.screen) || { id: r.screen, name: r.screen };
    world.append(el('div', { class: 'row-head' }, el('h2', {}, r.question || screen.name), el('p', {}, `${screen.name} · ${st.name}`)));
    const designed = new Set((project.files || []).filter((f) => f.startsWith(`${r.style}/`)).map((f) => f.slice(r.style.length + 1)));
    world.append(el('div', { class: 'cell riff-cell' }, caption('As designed', 'The screen in Explore.'), phone.map((d) => renderFrame(`/projects/${project.slug}/${r.style}`, designed, st, screen, d))));
    const files = new Set(r.files || []);
    const variants = r.variants || [];
    for (const v of variants) {
      world.append(el('div', { class: 'cell riff-cell' }, caption(v.name, v.idea), phone.map((d) => renderFrame(`/projects/${project.slug}/riffs/${r.id}`, files, st, { id: v.id, name: v.name }, d))));
    }
    for (let i = variants.length; i < most; i++) world.append(el('div'));
  }
}

// Components: the shared registry (registry/components/) in this project's styles. Like Explore,
// styles are rows and components are columns, so every building block can be compared across
// directions before screens use them.
const COMPONENT_COLUMN = 420;
function renderComponents(project) {
  const list = registry.components || [];
  const own = (project.projectStyles || []).map((s) => s.id);
  const ids = (project.styles || []).length ? project.styles : own.length ? own : Object.keys(styles);
  const tokensOf = (id) => (own.includes(id) ? `/projects/${project.slug}/styles/${id}/tokens.css` : `/styles/${id}/tokens.css`);
  $('meta').textContent = `${list.length} components × ${ids.length} styles · npm run component -- <id> prints one`;
  world.className = 'world components';
  world.style.gridTemplateColumns = `auto repeat(${list.length}, auto)`;
  world.append(el('div'));
  for (const c of list) {
    world.append(el('div', { class: 'col-head component-head' }, el('span', {}, c.category), el('h2', {}, c.name), el('p', {}, c.description), el('code', {}, c.id)));
  }
  for (const id of ids) {
    const st = styleOf(project, id) || { name: id, swatches: [] };
    world.append(styleHead(st));
    for (const c of list) {
      const device = { id: 'component', label: c.name, width: c.frame.width, height: c.frame.height };
      const url = `/registry/preview.html?c=${c.id}&tokens=${encodeURIComponent(tokensOf(id))}`;
      // A wide component (the sidebar shell) is drawn smaller, so every column stays one phone wide.
      const fit = Math.min(1, COMPONENT_COLUMN / c.frame.width);
      world.append(el('div', { class: 'cell', style: fit < 1 ? `zoom: ${fit}` : '' }, renderFrame('/registry/components', new Set(), st, { id: c.id, name: c.name }, device, url)));
    }
  }
}

// Deep dive: sections as rows, screens left to right, arrows for the links in flow.json.
function renderFlow(project, dive) {
  const st = { ...(styleOf(project, dive.fromStyle) || { name: dive.fromStyle, swatches: [] }), name: dive.name };
  const files = new Set(dive.files || []);
  const all = (dive.sections || []).flatMap((s) => s.screens || []);
  const done = all.filter((s) => files.has(`${s.id}.html`)).length;
  $('meta').textContent = `${dive.name} · ${done} of ${all.length} screens generated`;
  world.className = 'world flow';
  world.style.gridTemplateColumns = 'auto auto';
  const devices = showDesktop() ? DEVICES : DEVICES.filter((d) => d.id === 'phone');
  const folder = `/projects/${project.slug}/deep-dives/${dive.id}`;

  for (const section of dive.sections || []) {
    const screens = section.screens || [];
    world.append(
      el('div', { class: 'row-head section-head' }, el('h2', {}, section.name), el('p', {}, `${screens.length} screen${screens.length === 1 ? '' : 's'}`)),
    );
    world.append(
      el(
        'div',
        { class: 'flow-row' },
        screens.map((screen) =>
          el('div', { class: 'cell', 'data-screen': screen.id }, devices.map((d) => renderFrame(folder, files, st, screen, d))),
        ),
      ),
    );
  }
  requestAnimationFrame(() => drawLinks(dive.links || []));
}

// Arrows between screens, drawn in world coordinates behind the frames (see .links in
// canvas.css for why), with their labels as small pills on top.
function drawLinks(links) {
  world.querySelectorAll('.links, .link-label').forEach((n) => n.remove());
  const box = (id) => {
    const node = world.querySelector(`.cell[data-screen="${CSS.escape(id)}"] .device`);
    if (!node) return null;
    const w = world.getBoundingClientRect();
    const r = node.getBoundingClientRect();
    return { x: (r.left - w.left) / view.k, y: (r.top - w.top) / view.k, w: r.width / view.k, h: r.height / view.k };
  };
  const layer = svg('svg', { class: 'links', width: world.offsetWidth, height: world.offsetHeight });
  layer.append(
    svg(
      'defs',
      {},
      svg('marker', { id: 'arrow', viewBox: '0 0 10 10', refX: '8', refY: '5', markerWidth: '5', markerHeight: '5', orient: 'auto-start-reverse' }, svg('path', { d: 'M0,0 L10,5 L0,10 z' })),
    ),
  );
  const labels = [];
  for (const link of links) {
    const a = box(link.from);
    const b = box(link.to);
    if (!a || !b) continue;
    let p1, p2, c1, c2;
    const sameRow = Math.abs(a.y - b.y) < a.h / 2;
    const skipsFrames = b.x - (a.x + a.w) > a.w; // another frame sits between them
    if (sameRow && skipsFrames) {
      // Arc over the top so the arrow doesn't run through the frames in between.
      p1 = [a.x + a.w / 2, a.y];
      p2 = [b.x + b.w / 2, b.y];
      const lift = Math.min(260, a.h / 3);
      c1 = [p1[0], p1[1] - lift];
      c2 = [p2[0], p2[1] - lift];
    } else if (b.x >= a.x + a.w) {
      // Target to the right: leave from the right edge, arrive at the left edge.
      p1 = [a.x + a.w, a.y + a.h / 2];
      p2 = [b.x, b.y + b.h / 2];
      const dx = Math.max(80, (p2[0] - p1[0]) / 2);
      c1 = [p1[0] + dx, p1[1]];
      c2 = [p2[0] - dx, p2[1]];
    } else {
      // Target below or above: leave from the bottom or top, arrive at the other.
      const down = b.y > a.y;
      p1 = [a.x + a.w / 2, down ? a.y + a.h : a.y];
      p2 = [b.x + b.w / 2, down ? b.y : b.y + b.h];
      const dy = Math.max(120, Math.abs(p2[1] - p1[1]) / 2) * (down ? 1 : -1);
      c1 = [p1[0], p1[1] + dy];
      c2 = [p2[0], p2[1] - dy];
    }
    const d = `M${p1} C${c1} ${c2} ${p2}`;
    const path = svg('path', { d, 'marker-end': 'url(#arrow)' });
    layer.append(path);
    if (link.label) {
      // Label at the curve's midpoint.
      const t = 0.5;
      const bez = (i) => (1 - t) ** 3 * p1[i] + 3 * (1 - t) ** 2 * t * c1[i] + 3 * (1 - t) * t ** 2 * c2[i] + t ** 3 * p2[i];
      labels.push(el('div', { class: 'link-label', style: { left: `${bez(0)}px`, top: `${bez(1)}px` } }, link.label));
    }
  }
  world.prepend(layer);
  world.append(...labels);
}

function showDesktop() {
  try {
    return localStorage.getItem('workflow:flow-desktop') === '1';
  } catch {
    return false;
  }
}

// Research and Mood are scrolling pages; every other view is the pan/zoom canvas.
const isPage = (id) => id === 'research' || id === 'mood';

// A project's stages, in the order of the workflow (AGENTS.md), done or not yet.
function stagesOf(project) {
  return [
    { id: 'research', name: 'Research', done: !!project.research, todo: 'No research yet: ask your agent to /research the idea.' },
    { id: 'concepts', name: 'Concepts', done: !!project.concepts, todo: 'No concepts yet (docs/guides/concepts.md).' },
    { id: 'mood', name: 'Mood', done: !!project.moodboard, todo: 'No mood board yet (docs/guides/moodboard.md).' },
    { id: 'explore', name: 'Explore', done: (project.styles || []).length > 0, todo: 'No mockups yet: ask your agent to /mockup the project.' },
  ];
}

// Tools you reach for once the stages are done: riffs, the component library and deep dives.
function toolsOf(project) {
  const tools = [];
  if ((project.riffs || []).length) tools.push({ id: 'riffs', name: 'Riffs' });
  if ((registry.components || []).length) tools.push({ id: 'components', name: 'Components' });
  for (const d of project.deepDives || []) tools.push({ id: d.id, name: d.name.replace(/ deep dive$/i, ''), dive: true });
  return tools;
}

// Every view that can be opened, stages first.
function viewsOf(project) {
  if (!project) return [];
  return [...stagesOf(project).filter((v) => v.done), ...toolsOf(project)];
}

function renderTabs(project) {
  const nav = $('tabs');
  const menu = $('view');
  nav.hidden = menu.hidden = !project;
  if (!project) return;
  const stages = stagesOf(project);
  const tools = toolsOf(project);
  nav.replaceChildren(
    ...stages.map((v, i) =>
      el('button', { 'data-tab': v.done ? v.id : undefined, class: `${tab === v.id ? 'on' : ''}${v.done ? '' : ' todo'}`, disabled: v.done ? undefined : '', title: v.done ? undefined : v.todo }, el('span', { class: 'step' }, String(i + 1)), v.name),
    ),
    tools.length ? el('span', { class: 'tabs-sep', 'aria-hidden': 'true' }) : null,
    ...tools.map((v) => el('button', { 'data-tab': v.id, class: `tool${tab === v.id ? ' on' : ''}`, title: v.dive ? 'Deep dive' : undefined }, v.name)),
  );
  // Phones get the same views as a menu.
  menu.replaceChildren(
    el('optgroup', { label: 'Stages' }, stages.map((v, i) => el('option', { value: v.id, disabled: v.done ? undefined : '' }, `${i + 1}. ${v.name}${v.done ? '' : ' (not yet)'}`))),
    tools.length ? el('optgroup', { label: 'Tools' }, tools.map((v) => el('option', { value: v.id }, v.dive ? `Deep dive: ${v.name}` : v.name))) : null,
  );
  menu.value = tab;
  const toggle = $('desktop-toggle');
  toggle.hidden = ['explore', 'concepts', 'riffs', 'components'].includes(tab) || isPage(tab);
  toggle.textContent = showDesktop() ? 'Phone + desktop' : 'Phone only';
}

// The front door: every project as a card, newest first, with how far it has got.
function renderHome() {
  const card = (p) => {
    const stages = stagesOf(p);
    const next = stages.find((s, i) => !s.done && stages.slice(i + 1).every((x) => !x.done));
    const files = new Set(p.files || []);
    let image = null;
    // A screen fills the card as its live desktop layout, with the preview image behind it while it loads.
    for (const st of p.styles || []) for (const sc of p.screens || []) if (!image && files.has(`${st}/${sc.id}.html`)) image = { src: `/projects/${p.slug}/${st}/${sc.id}.desktop.jpg`, page: `/projects/${p.slug}/${st}/${sc.id}.html`, fit: 'screen' };
    const chosen = p.concepts?.chosen;
    // Concepts only: every take's store listing side by side, the chosen one first.
    const takes = (p.concepts?.concepts || []).map((c) => c.id).sort((a, b) => (b === chosen) - (a === chosen));
    const listings = takes.filter((id) => (p.concepts.files || []).includes(`${id}/listing.phone.jpg`)).map((id) => `/projects/${p.slug}/concepts/${id}/listing.phone.jpg`);
    if (!image && listings.length) image = { srcs: listings.slice(0, 4), fit: 'phones' };
    const pin = (p.moodboard?.pins || []).find((x) => x.kind === 'photo' && x.file);
    if (!image && pin) image = { src: `/projects/${p.slug}/moodboard/${pin.file}`, fit: 'photo' };
    const shot = (p.research?.competitors || []).flatMap((c) => c.screenshots || [])[0];
    if (!image && shot) image = { src: `/projects/${p.slug}/research/${shot.file}`, fit: 'photo' };
    const counts = [
      (p.styles || []).length ? `${p.styles.length} style${p.styles.length === 1 ? '' : 's'} × ${(p.screens || []).length} screen${(p.screens || []).length === 1 ? '' : 's'}` : null,
      (p.riffs || []).length ? `${p.riffs.length} riff${p.riffs.length === 1 ? '' : 's'}` : null,
      (p.deepDives || []).length ? `${p.deepDives.length} deep dive${p.deepDives.length === 1 ? '' : 's'}` : null,
    ].filter(Boolean);
    return el(
      'a',
      { class: 'home-card', href: `?p=${encodeURIComponent(p.slug)}` },
      el(
        'div',
        { class: `home-pic ${image?.fit || 'none'}`, style: image?.fit === 'screen' ? { backgroundImage: `url("${image.src}")` } : {} },
        image?.page ? el('iframe', { src: image.page, loading: 'lazy', tabindex: '-1', 'aria-hidden': 'true', title: '' }) : image?.srcs ? image.srcs.map((src) => el('img', { src, alt: '' })) : image ? el('img', { src: image.src, alt: '' }) : null,
      ),
      el(
        'div',
        { class: 'home-body' },
        el('h2', {}, p.title || p.slug),
        el('p', { class: 'home-idea' }, p.idea || ''),
        el('ol', { class: 'home-stages' }, stages.map((s) => el('li', { class: s.done ? 'done' : '' }, s.name))),
        el('p', { class: 'home-meta' }, [...counts, next ? `Next: ${next.name.toLowerCase()}` : null, p.created].filter(Boolean).join(' · ')),
      ),
    );
  };
  const list = [...projects].sort((a, b) => String(b.created || '').localeCompare(String(a.created || '')));
  researchPane.replaceChildren(
    el('div', { class: 'home' }, el('h1', {}, 'Projects'), el('p', { class: 'home-lede' }, `${list.length} idea${list.length === 1 ? '' : 's'} explored. Start another with /research <idea> in your coding agent.`), el('div', { class: 'home-grid' }, list.map(card))),
  );
  researchPane.scrollTop = 0;
  // Desktop screens render at 1440px wide, scaled to the card's width.
  const home = researchPane.querySelector('.home');
  const pic = home.querySelector('.home-pic');
  if (pic) new ResizeObserver(() => home.style.setProperty('--home-scale', pic.clientWidth / 1440)).observe(pic);
}

async function render() {
  const project = current;
  stopTrying();
  select(null);
  world.replaceChildren();
  slots = [];
  renderTabs(project);
  const onResearch = !project || isPage(tab);
  viewport.hidden = onResearch;
  $('controls').hidden = onResearch || !project;
  $('hint').hidden = onResearch;
  researchPane.hidden = !onResearch;
  $('empty').hidden = projects.length > 0;
  if (!project) {
    $('meta').textContent = '';
    if (projects.length) {
      renderHome();
    } else {
      researchPane.hidden = true;
      viewport.hidden = false;
    }
    return;
  }
  if (onResearch && tab === 'mood') {
    $('meta').textContent = `Mood board · ${(project.moodboard.pins || []).length} pins`;
    renderMood(researchPane, project, styles);
    return;
  }
  if (onResearch) {
    $('meta').textContent = `${project.research.topic || 'Research'} · ${(project.research.competitors || []).length} competitors`;
    renderResearch(researchPane, project, styles);
    return;
  }
  const dive = (project.deepDives || []).find((d) => d.id === tab);
  if (dive) renderFlow(project, dive);
  else if (tab === 'concepts') renderConcepts(project);
  else if (tab === 'riffs') renderRiffs(project);
  else if (tab === 'components') renderComponents(project);
  else renderExplore(project);
}

// ---------- data ----------

async function loadData() {
  const [p, s, reg] = await Promise.all([
    fetch('/api/projects.json', { cache: 'no-store' }).then((r) => r.json()),
    fetch('/api/styles.json', { cache: 'no-store' }).then((r) => r.json()),
    fetch('/registry/index.json', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : { components: [] })).catch(() => ({ components: [] })),
  ]);
  registry = reg;
  projects = p;
  styles = Object.fromEntries(s.styles.map((x) => [x.id, x]));
}

function fillSelect() {
  projectSelect.replaceChildren(el('option', { value: '' }, 'All projects'), ...projects.map((p) => el('option', { value: p.slug }, p.title || p.slug)));
  projectSelect.hidden = projects.length === 0;
  projectSelect.value = current ? current.slug : '';
}

async function selectProject(slug, { keepView = false, tabId = tab } = {}) {
  // No project (or an unknown one) shows the projects home.
  current = projects.find((p) => p.slug === slug) || null;
  const views = viewsOf(current).map((v) => v.id);
  // Otherwise open the latest stage that's done: where the work left off.
  const latest = current ? stagesOf(current).filter((v) => v.done).at(-1)?.id : null;
  tab = views.includes(tabId) ? tabId : latest || views[0] || 'explore';
  if (current) {
    const url = new URL(location.href);
    url.searchParams.set('p', current.slug);
    url.searchParams.delete('d');
    url.searchParams.delete('v');
    if (isPage(tab) || ['concepts', 'riffs', 'components'].includes(tab)) url.searchParams.set('v', tab);
    else if (tab !== 'explore') url.searchParams.set('d', tab);
    history.replaceState(null, '', url);
  } else {
    history.replaceState(null, '', location.pathname);
  }
  fillSelect();
  const saved = keepView ? view : loadView();
  const scroll = keepView ? researchPane.scrollTop : 0;
  await render();
  if (!current) {
    // The home page scrolls itself.
  } else if (isPage(tab)) {
    researchPane.scrollTop = scroll;
  } else if (saved) {
    view = saved;
    apply();
  } else {
    requestAnimationFrame(fitAll);
  }
}

projectSelect.onchange = () => selectProject(projectSelect.value, { tabId: null });
$('view').onchange = (e) => selectProject(current?.slug, { tabId: e.target.value });

// Tabs in the bar, and the "Open deep dive" buttons on the explore grid.
document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-tab]');
  if (!button) return;
  const anchor = button.dataset.anchor;
  selectProject(current?.slug, { tabId: button.dataset.tab }).then(() => {
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
  });
});
$('desktop-toggle').onclick = () => {
  try {
    localStorage.setItem('workflow:flow-desktop', showDesktop() ? '0' : '1');
  } catch {}
  selectProject(current?.slug, { keepView: true });
};

// Reload when an agent writes new files, keeping the current view.
async function poll() {
  try {
    const { version: v } = await fetch('/api/version.json', { cache: 'no-store' }).then((r) => r.json());
    if (version && v !== version) {
      version = v;
      await loadData();
      await selectProject(current?.slug || new URL(location.href).searchParams.get('p'), { keepView: !!current });
    }
    version = v;
  } catch {}
  setTimeout(poll, 1500);
}

await loadData();
const params = new URL(location.href).searchParams;
await selectProject(params.get('p'), { tabId: params.get('d') || params.get('v') || null });
poll();
