// The Research view: one project's market research, rendered from
// projects/<slug>/research/research.json (see "Research" in AGENTS.md for the format).
// A scrolling page, not the pan/zoom canvas: research is for reading.

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'style' && typeof v === 'object') for (const [p, val] of Object.entries(v)) node.style.setProperty(p.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`), val);
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== null && v !== false) node.setAttribute(k, v);
  }
  for (const c of children.flat(Infinity)) if (c != null && c !== false) node.append(c);
  return node;
}

const KINDS = [
  ['direct', 'Direct competitors'],
  ['adjacent', 'Adjacent: same people, different job'],
  ['inspiration', 'Inspiration: other markets worth learning from'],
];
const PATTERN_KINDS = [
  ['table-stakes', 'Table stakes', 'What nearly everyone does. Leave it out and the product feels broken.'],
  ['gap', 'Gaps', 'What nobody does well. Where the opening is.'],
  ['trend', 'Trends', 'Where the market is moving.'],
];
const SOURCE_LABEL = { store: 'Store image', site: 'Website', 'in-app': 'In app' };

const fmtDate = (d) => {
  const t = Date.parse(d);
  return Number.isNaN(t) ? d : new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

export function renderResearch(pane, project, styles) {
  const r = project.research;
  const base = `/projects/${project.slug}/research/`;
  const img = (file, alt, cls, style) => (file ? el('img', { src: base + file, alt: alt || '', loading: 'lazy', class: cls, style }) : null);
  const competitors = r.competitors || [];
  const byId = Object.fromEntries(competitors.map((c) => [c.id, c]));
  const sourceIndex = Object.fromEntries((r.sources || []).map((s, i) => [s.id, i + 1]));
  const cite = (ids) =>
    (ids || [])
      .filter((id) => sourceIndex[id])
      .map((id) => el('a', { class: 'cite', href: `#source-${id}` }, `[${sourceIndex[id]}]`));
  const shots = competitors.flatMap((c) => (c.screenshots || []).map((s) => ({ ...s, competitor: c })));

  const sections = [];
  const section = (id, title, intro, ...body) => {
    sections.push({ id, title });
    return el('section', { id: `r-${id}`, class: 'r-section' }, el('h2', {}, el('span', { class: 'r-num' }, String(sections.length).padStart(2, '0')), title), intro ? el('p', { class: 'r-intro' }, intro) : null, body);
  };

  // ---------- header ----------
  // A spread of each product's first app screen, fanned out behind the title.
  const heroShots = competitors.map((c) => (c.screenshots || []).find((x) => x.source !== 'site')).filter(Boolean).slice(0, 7);
  const header = el(
    'header',
    { class: 'r-hero' },
    el(
      'div',
      { class: 'r-hero-text' },
      el('p', { class: 'r-eyebrow' }, `Research · ${fmtDate(r.created)}`),
      el('h1', {}, r.topic),
      r.question ? el('p', { class: 'r-question' }, r.question) : null,
      el(
        'div',
        { class: 'r-hero-logos' },
        competitors.map((c) => (c.brand?.logo ? img(c.brand.logo, c.name, 'r-logo') : el('span', { class: 'r-logo r-logo-text' }, c.name.slice(0, 2)))),
      ),
      el('p', { class: 'r-counts' }, `${competitors.length} products · ${shots.length} screenshots · ${(r.sources || []).length} sources`),
    ),
    heroShots.length
      ? el(
          'div',
          { class: 'r-fan', 'aria-hidden': 'true' },
          heroShots.map((x, i) => img(x.file, '', '', { '--i': i - (heroShots.length - 1) / 2 })),
        )
      : null,
  );
  const summary = r.summary ? el('p', { class: 'r-summary' }, r.summary) : null;

  // ---------- positioning map ----------
  const placed = competitors.filter((c) => c.position && Number.isFinite(c.position.x) && Number.isFinite(c.position.y));
  const map =
    r.axes && placed.length
      ? section(
          'map',
          'Positioning',
          'Where each product sits. Empty space is where nobody is competing.',
          el(
            'div',
            { class: 'r-map' },
            el('span', { class: 'r-axis r-axis-x' }, r.axes.x),
            el('span', { class: 'r-axis r-axis-y' }, r.axes.y),
            el(
              'div',
              { class: 'r-plot' },
              placed.map((c) =>
                el(
                  'a',
                  {
                    class: `r-dot kind-${c.kind}${c.position.x > 0.55 ? ' flip' : ''}`,
                    href: `#competitor-${c.id}`,
                    style: { left: `${6 + c.position.x * 88}%`, bottom: `${6 + c.position.y * 88}%` },
                  },
                  c.brand?.logo ? img(c.brand.logo, '', 'r-dot-logo') : el('i', {}),
                  el('span', {}, c.name),
                ),
              ),
            ),
          ),
        )
      : null;

  // ---------- landscape ----------
  const dialog = el('dialog', { class: 'r-dialog' });
  const openProfile = (c) => {
    dialog.replaceChildren(profile(c));
    dialog.showModal();
  };
  const card = (c) =>
    el(
      'button',
      { class: 'r-card', id: `competitor-${c.id}`, onclick: () => openProfile(c) },
      // The website at desktop size makes a good cover: every competitor has one.
      img((c.screenshots || []).find((s) => s.source === 'site' && s.device === 'desktop')?.file, '', 'r-cover'),
      el(
        'div',
        { class: 'r-card-top' },
        c.brand?.logo ? img(c.brand.logo, `${c.name} logo`, 'r-logo') : el('span', { class: 'r-logo r-logo-text' }, c.name.slice(0, 2)),
        el('div', {}, el('strong', {}, c.name), el('span', { class: 'r-muted' }, (c.platforms || []).join(' · '))),
        c.reviews?.rating ? el('span', { class: 'r-rating' }, `★ ${c.reviews.rating}`) : null,
      ),
      el('p', {}, c.oneLiner),
      c.pricing ? el('p', { class: 'r-price' }, c.pricing) : null,
      el('div', { class: 'r-palette' }, (c.brand?.colors || []).slice(0, 6).map((col) => el('span', { style: { background: col }, title: col }))),
    );
  const landscape = section(
    'landscape',
    'Landscape',
    'Tap a product for its full profile.',
    KINDS.map(([kind, label]) => {
      const list = competitors.filter((c) => c.kind === kind);
      return list.length ? el('div', { class: 'r-group' }, el('h3', {}, label), el('div', { class: 'r-cards' }, list.map(card))) : null;
    }),
  );

  // ---------- compare by moment ----------
  const figure = (s, showName = true) =>
    el(
      'figure',
      { class: `r-shot ${s.device === 'desktop' ? 'is-desktop' : ''}` },
      img(s.file, s.caption),
      el(
        'figcaption',
        {},
        showName ? el('strong', {}, s.competitor.name) : null,
        s.caption && s.caption !== SOURCE_LABEL[s.source] ? el('span', {}, s.caption) : null,
        el('span', { class: `r-source src-${s.source}` }, SOURCE_LABEL[s.source] || s.source),
      ),
    );
  const compare = (r.moments || []).length
    ? section(
        'compare',
        'Compare by moment',
        'The same moment across products. Store images are marketing shots, not real flows.',
        r.moments.map((m) => {
          const list = shots.filter((s) => s.moment === m.id);
          return el(
            'div',
            { class: 'r-moment', id: `moment-${m.id}` },
            el('h3', {}, m.name, el('span', { class: 'r-muted' }, ` · ${list.length} screenshot${list.length === 1 ? '' : 's'}`)),
            list.length
              ? el('div', { class: 'r-strip' }, list.map((s) => figure(s)))
              : null,
            list.length < 2
              ? el('p', { class: 'r-thin' }, 'Thin coverage. Drop screenshots into research/inbox/ and ask the agent to file them.')
              : null,
          );
        }),
      )
    : null;

  // ---------- what users say ----------
  const reviewed = competitors.filter((c) => c.reviews);
  const quotes = (key) =>
    reviewed.flatMap((c) =>
      (c.reviews[key] || []).map((q) => el('blockquote', {}, el('p', {}, `“${q.quote}”`), el('footer', {}, c.name, ' ', cite([q.source])))),
    );
  const voices = reviewed.length
    ? section(
        'voices',
        'What users say',
        'From store reviews and forums. Gaps should come from here.',
        el(
          'div',
          { class: 'r-ratings' },
          reviewed.map((c) =>
            el('span', {}, el('strong', {}, c.name), ` ★ ${c.reviews.rating ?? '–'}`, c.reviews.count ? el('span', { class: 'r-muted' }, ` (${c.reviews.count})`) : null),
          ),
        ),
        el(
          'div',
          { class: 'r-columns' },
          el('div', {}, el('h3', {}, 'Complaints'), quotes('complaints')),
          el('div', {}, el('h3', {}, 'Praise'), quotes('praise')),
        ),
      )
    : null;

  // ---------- visual landscape ----------
  const vl = r.visualLandscape || {};
  const visual = section(
    'visual',
    'Visual landscape',
    vl.summary,
    el(
      'div',
      { class: 'r-wall' },
      competitors.map((c) =>
        el(
          'div',
          { class: 'r-wall-col' },
          el(
            'div',
            { class: 'r-chips-col' },
            (c.brand?.colors || []).map((col) => el('span', { style: { background: col } }, el('code', {}, col))),
          ),
          el(
            'div',
            { class: 'r-wall-name' },
            c.brand?.logo ? img(c.brand.logo, '', 'r-logo') : null,
            el('div', {}, el('strong', {}, c.name), (c.brand?.fonts || []).length ? el('span', { class: 'r-muted' }, c.brand.fonts.slice(0, 2).join(', ')) : null),
          ),
        ),
      ),
    ),
    (vl.recommendStyles || []).length
      ? el(
          'div',
          { class: 'r-recommend' },
          el('h3', {}, 'Styles to explore'),
          el(
            'div',
            { class: 'r-style-chips' },
            vl.recommendStyles.map((id) => {
              const st = styles[id] || { name: id, swatches: [] };
              return el('span', { class: 'r-style' }, el('span', { class: 'r-mini' }, (st.swatches || []).slice(0, 4).map((c) => el('i', { style: { background: c } }))), st.name);
            }),
          ),
          vl.why ? el('p', {}, vl.why) : null,
        )
      : null,
  );

  // ---------- patterns ----------
  const patterns = (r.patterns || []).length
    ? section(
        'patterns',
        'Patterns',
        null,
        el(
          'div',
          { class: 'r-columns r-columns-3' },
          PATTERN_KINDS.map(([kind, label, intro]) =>
            el(
              'div',
              { class: `r-pattern-col kind-${kind}` },
              el('h3', {}, label),
              el('p', { class: 'r-muted' }, intro),
              r.patterns
                .filter((p) => p.kind === kind)
                .map((p) =>
                  el(
                    'article',
                    { class: 'r-pattern', id: `pattern-${p.id}` },
                    el('strong', {}, p.title),
                    p.detail ? el('p', {}, p.detail, ' ', cite(p.sources)) : null,
                    (p.seenIn || []).length ? el('p', { class: 'r-muted' }, 'Seen in ', p.seenIn.map((id) => byId[id]?.name || id).join(', ')) : null,
                  ),
                ),
            ),
          ),
        ),
      )
    : null;

  // ---------- references ----------
  const references = (r.references || []).length
    ? section(
        'references',
        'References',
        null,
        el(
          'div',
          { class: 'r-refs' },
          r.references.map((x) =>
            el(
              'a',
              { class: 'r-ref', href: x.url, target: '_blank', rel: 'noopener' },
              x.image ? img(x.image, x.title) : el('span', { class: 'r-ref-blank' }, 'link ↗'),
              el('strong', {}, x.title),
              x.note ? el('span', { class: 'r-muted' }, x.note) : null,
            ),
          ),
        ),
      )
    : null;

  // ---------- implications ----------
  const implications = (r.implications || []).length
    ? section(
        'implications',
        'What this means',
        'The hand-off to the mockups: the brief starts from these.',
        el('ol', { class: 'r-implications' }, r.implications.map((t) => el('li', {}, t))),
      )
    : null;

  // ---------- sources ----------
  const sources = (r.sources || []).length
    ? section(
        'sources',
        'Sources',
        null,
        el(
          'ol',
          { class: 'r-sources' },
          r.sources.map((s) =>
            el('li', { id: `source-${s.id}` }, el('a', { href: s.url, target: '_blank', rel: 'noopener' }, s.title || s.url), s.checked ? el('span', { class: 'r-muted' }, ` · checked ${fmtDate(s.checked)}`) : null),
          ),
        ),
      )
    : null;

  // ---------- one competitor, in full (opened from a card) ----------
  function profile(c) {
    const row = (label, value) => (value ? el('div', {}, el('dt', {}, label), el('dd', {}, value)) : null);
    return el(
      'article',
      { class: 'r-profile' },
      el(
        'header',
        {},
        c.brand?.logo ? img(c.brand.logo, `${c.name} logo`, 'r-logo') : null,
        el('div', {}, el('h2', {}, c.name), el('a', { href: c.url, target: '_blank', rel: 'noopener' }, c.url)),
        el('button', { class: 'r-close', onclick: () => dialog.close(), 'aria-label': 'Close' }, '×'),
      ),
      el('p', {}, c.oneLiner),
      el(
        'dl',
        {},
        row('Audience', c.audience),
        row('Pricing', c.pricing),
        row('Platforms', (c.platforms || []).join(', ')),
        row('Rating', c.reviews?.rating ? `★ ${c.reviews.rating}${c.reviews.count ? ` (${c.reviews.count})` : ''}` : null),
        row('Checked', c.checked ? fmtDate(c.checked) : null),
      ),
      el(
        'div',
        { class: 'r-columns' },
        (c.strengths || []).length ? el('div', {}, el('h3', {}, 'Strengths'), el('ul', {}, c.strengths.map((t) => el('li', {}, t)))) : null,
        (c.weaknesses || []).length ? el('div', {}, el('h3', {}, 'Weaknesses'), el('ul', {}, c.weaknesses.map((t) => el('li', {}, t)))) : null,
      ),
      (c.screenshots || []).length
        ? el('div', { class: 'r-strip' }, c.screenshots.map((s) => figure({ ...s, competitor: c }, false)))
        : null,
      el('p', { class: 'r-muted' }, 'Sources ', cite(c.sources)),
    );
  }
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  const body = [header, map, landscape, compare, voices, visual, patterns, references, implications, sources].filter(Boolean);
  const chips = el(
    'nav',
    { class: 'r-chips', 'aria-label': 'Sections' },
    sections.map((s) => el('a', { href: `#r-${s.id}` }, s.title)),
  );
  pane.replaceChildren(header, el('div', { class: 'r-page' }, summary, chips, body.slice(1)), dialog);
}
