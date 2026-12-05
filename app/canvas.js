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

let drag = null;
viewport.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || e.target.closest('a')) return;
  drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x: view.x, y: view.y, moved: false, target: e.target };
});
viewport.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.sx;
  const dy = e.clientY - drag.sy;
  if (!drag.moved && Math.hypot(dx, dy) > 4) {
    drag.moved = true;
    viewport.classList.add('dragging');
    viewport.setPointerCapture(e.pointerId);
  }
  if (drag.moved) {
    view.x = drag.x + dx;
    view.y = drag.y + dy;
    apply();
  }
});
const endDrag = (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.moved) {
    const device = drag.target.closest('.device');
    if (device) zoomToElement(device);
  }
  viewport.classList.remove('dragging');
  drag = null;
};
viewport.addEventListener('pointerup', endDrag);
viewport.addEventListener('pointercancel', endDrag);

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

function renderFrame(project, styleId, screen, device) {
  const url = `/projects/${project.slug}/${styleId}/${screen.id}.html`;
  const box = el('div', {
    class: `device ${device.id}`,
    style: { width: `${device.width + (device.id === 'phone' ? 24 : 2)}px` },
  });
  if ((project.files || []).includes(`${styleId}/${screen.id}.html`)) {
    box.append(
      el('iframe', {
        src: `${url}?v=${version}`,
        width: device.width,
        height: device.height,
        loading: 'lazy',
        title: `${screen.name}, ${styleId}, ${device.label}`,
        tabindex: '-1',
      }),
    );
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
      world.append(el('div', { class: 'cell' }, DEVICES.map((d) => renderFrame(project, styleId, screen, d))));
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
