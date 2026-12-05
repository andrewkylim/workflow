// The mockup canvas: a pan/zoom grid with styles as rows and screens as columns.
// Each cell shows one screen file at phone and desktop size.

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

let projects = [];
let styles = {};
let current = null;
let view = { x: 0, y: 0, k: 1 };
let version = 0;

// ---------- view ----------

function apply() {
  world.style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.k})`;
  $('zoom-level').textContent = `${Math.round(view.k * 100)}%`;
  saveView();
  scheduleLive();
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
  return current ? `workflow:view:${current.slug}` : null;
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
  if (e.button !== 0 || e.target.closest('a')) return;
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
  if (drag && e.pointerId === drag.id && !drag.moved && e.type === 'pointerup') {
    const device = drag.target.closest('.device');
    if (device) zoomToElement(device);
  }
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
  if (e.target.closest('select, input, textarea')) return;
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
  for (const slot of slots) {
    if (keep.has(slot) && !slot.iframe) {
      slot.iframe = el('iframe', { src: slot.src, width: slot.width, height: slot.height, title: slot.title, tabindex: '-1' });
      slot.box.replaceChildren(slot.iframe);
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

function renderFrame(project, styleId, st, screen, device) {
  const url = `/projects/${project.slug}/${styleId}/${screen.id}.html`;
  const box = el('div', {
    class: `device ${device.id}`,
    style: { width: `${device.width + (device.id === 'phone' ? 24 : 2)}px` },
  });
  if ((project.files || []).includes(`${styleId}/${screen.id}.html`)) {
    const size = { width: `${device.width}px`, height: `${device.height}px` };
    const preview = `${styleId}/${screen.id}.${device.id}.jpg`;
    let placeholder;
    if ((project.files || []).includes(preview)) {
      placeholder = el('img', {
        class: 'preview',
        src: `/projects/${project.slug}/${preview}?v=${version}`,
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
    slots.push({
      box,
      placeholder,
      iframe: null,
      src: `${url}?v=${version}`,
      width: device.width,
      height: device.height,
      title: `${screen.name}, ${st.name}, ${device.label}`,
      // Width in pixels of the preview image (see DEVICES in scripts/thumbs.mjs), if there is one.
      previewPx: placeholder.tagName === 'IMG' ? (device.id === 'phone' ? 195 : 360) : 0,
    });
  } else {
    box.append(el('div', { class: 'missing', style: { width: `${device.width}px`, height: `${device.height}px` } }, 'not generated yet'));
  }
  return el(
    'div',
    { class: 'frame' },
    el('div', { class: 'frame-label' }, el('span', {}, `${device.label} · ${device.width}`), el('a', { href: url, target: '_blank', rel: 'noopener' }, 'open ↗')),
    box,
  );
}

async function render() {
  const project = current;
  world.replaceChildren();
  slots = [];
  $('empty').hidden = !!project;
  if (!project) {
    $('meta').textContent = '';
    return;
  }
  const screens = project.screens || [];
  const styleIds = project.styles || [];
  $('meta').textContent = `${project.idea || ''} · ${styleIds.length} styles × ${screens.length} screens`;
  world.style.gridTemplateColumns = `auto repeat(${screens.length}, auto)`;

  world.append(el('div'));
  for (const s of screens) world.append(el('div', { class: 'col-head' }, s.name));

  for (const styleId of styleIds) {
    const st = styles[styleId] || { name: styleId, summary: '', swatches: [] };
    world.append(
      el(
        'div',
        { class: 'row-head' },
        el('h2', {}, st.name),
        el('p', {}, st.summary),
        el('div', { class: 'swatches' }, (st.swatches || []).map((c) => el('span', { style: { background: c } }))),
      ),
    );
    for (const screen of screens) {
      world.append(el('div', { class: 'cell' }, DEVICES.map((d) => renderFrame(project, styleId, st, screen, d))));
    }
  }
}

// ---------- data ----------

async function loadData() {
  const [p, s] = await Promise.all([
    fetch('/api/projects.json', { cache: 'no-store' }).then((r) => r.json()),
    fetch('/api/styles.json', { cache: 'no-store' }).then((r) => r.json()),
  ]);
  projects = p;
  styles = Object.fromEntries(s.styles.map((x) => [x.id, x]));
}

function fillSelect() {
  projectSelect.replaceChildren(...projects.map((p) => el('option', { value: p.slug }, p.title || p.slug)));
  projectSelect.hidden = projects.length === 0;
  if (current) projectSelect.value = current.slug;
}

async function selectProject(slug, { keepView = false } = {}) {
  current = projects.find((p) => p.slug === slug) || projects[0] || null;
  if (current) {
    const url = new URL(location.href);
    url.searchParams.set('p', current.slug);
    history.replaceState(null, '', url);
  }
  fillSelect();
  const saved = keepView ? view : loadView();
  await render();
  if (saved) {
    view = saved;
    apply();
  } else {
    requestAnimationFrame(fitAll);
  }
}

projectSelect.onchange = () => selectProject(projectSelect.value);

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
await selectProject(new URL(location.href).searchParams.get('p'));
poll();
