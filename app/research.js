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
const ASPECTS = [
  ['layout', 'Layout'],
  ['component', 'Components'],
  ['flow', 'Flows'],
  ['visual', 'Visual'],
  ['copy', 'Copy'],
];
const VERDICT = { works: 'Works', fails: 'Fails', mixed: 'Mixed' };
const EVIDENCE = { review: 'Review', article: 'Expert review', convergence: 'Most of the market', judgement: 'Judgement', 'in-app': 'In app' };

const fmtDate = (d) => {
  const t = Date.parse(d);
  return Number.isNaN(t) ? d : new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

export function renderResearch(pane, project, styles) {
  const r = project.research;
  const base = `/projects/${project.slug}/research/`;
  const img = (file, alt, cls, style) => (file ? el('img', { src: base + file, alt: alt || '', loading: 'lazy', class: cls, style }) : null);
  const competitors = r.competitors || [];
  const styleFor = (id) => (project.projectStyles || []).find((x) => x.id === id) || styles[id];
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

  // ---------- design teardown ----------
  // Design decisions seen in the market, judged works / fails / mixed, with the evidence behind each.
  const findings = r.teardown || [];
  const logo = (id) => (byId[id]?.brand?.logo ? img(byId[id].brand.logo, byId[id].name, 'r-logo r-logo-sm') : null);
  const finding = (t) =>
    el(
      'article',
      { class: `r-finding verdict-${t.verdict}`, id: `finding-${t.id}`, 'data-aspect': t.aspect },
      (t.shots || []).length ? el('div', { class: 'r-finding-shots' }, t.shots.slice(0, 2).map((f) => img(f, ''))) : null,
      el(
        'div',
        { class: 'r-finding-body' },
        el('p', { class: 'r-finding-meta' }, el('span', { class: 'r-verdict' }, VERDICT[t.verdict] || t.verdict), ASPECTS.find(([k]) => k === t.aspect)?.[1] || t.aspect, el('span', { class: 'r-finding-logos' }, (t.seenIn || []).map(logo))),
        el('h4', {}, t.title),
        el('p', { class: 'r-muted' }, t.observed),
        el(
          'ul',
          { class: 'r-evidence' },
          (t.evidence || []).map((e) =>
            el('li', {}, el('span', { class: 'r-evidence-kind' }, EVIDENCE[e.kind] || e.kind), e.quote ? `“${e.quote}”` : e.note, e.quote && e.note ? el('span', { class: 'r-muted' }, ` ${e.note}`) : null, e.source ? cite([e.source]) : null),
          ),
        ),
        el('p', { class: 'r-takeaway' }, t.takeaway),
      ),
    );
  const teardownBody = el(
    'div',
    { class: 'r-teardown' },
    (r.moments || []).map((m) => {
      const here = findings.filter((t) => t.moment === m.id);
      return here.length ? el('div', { class: 'r-group' }, el('h3', {}, m.name), el('div', { class: 'r-findings' }, here.map(finding))) : null;
    }),
  );
  const filterBy = (aspect) => {
    teardownBody.dataset.aspect = aspect;
    // Hide moments with nothing left to show.
    for (const g of teardownBody.children) g.hidden = aspect !== 'all' && !g.querySelector(`.r-finding[data-aspect="${aspect}"]`);
    for (const b of filters.children) b.classList.toggle('on', b.dataset.aspect === aspect);
  };
  const filters = el(
    'div',
    { class: 'r-filters' },
    [['all', 'All'], ...ASPECTS.filter(([k]) => findings.some((t) => t.aspect === k))].map(([k, label]) =>
      el('button', { 'data-aspect': k, class: k === 'all' ? 'on' : null, onclick: () => filterBy(k) }, label),
    ),
  );
  const counts = Object.keys(VERDICT).map((v) => `${findings.filter((t) => t.verdict === v).length} ${VERDICT[v].toLowerCase()}`).join(' · ');
  const teardown = findings.length
    ? section('teardown', 'Design teardown', `What competitors' designs do, and whether it works. ${counts}. Store images are marketing shots, so treat findings from them as what a product chooses to show off.`, filters, teardownBody)
    : null;

  // ---------- journeys ----------
  const journeys = (r.journeys || []).length
    ? section(
        'journeys',
        'Journeys',
        'The steps each product takes a person through. Marked steps are where people drop off or complain.',
        el(
          'div',
          { class: 'r-journeys' },
          r.journeys.map((j) =>
            el(
              'div',
              { class: 'r-journey' },
              el('div', { class: 'r-journey-who' }, logo(j.competitor), el('div', {}, el('strong', {}, byId[j.competitor]?.name || j.competitor), el('span', { class: 'r-muted' }, `${j.name} · ${j.steps.length} steps`))),
              el(
                'ol',
                { class: 'r-steps' },
                j.steps.map((step, i) => el('li', { class: (j.friction || []).includes(i) ? 'friction' : null }, step)),
              ),
              j.notes || (j.sources || []).length ? el('p', { class: 'r-muted r-journey-notes' }, j.notes || '', ' ', cite(j.sources)) : null,
            ),
          ),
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
              const st = styleFor(id) || { name: id, swatches: [] };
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

  // ---------- direction ----------
  // The design principles, then the project's own styles, each drawn in its own tokens.
  const principles = r.direction?.principles || [];
  const own = project.projectStyles || [];
  // A basis id can be a teardown finding, a pattern or a principle; link to whichever it is.
  const basisOf = (id) =>
    [
      ['finding', findings.find((t) => t.id === id)],
      ['pattern', (r.patterns || []).find((p) => p.id === id)],
      ['principle', principles.find((p) => p.id === id)],
    ].find(([, x]) => x) || ['pattern', { title: id }];
  const basisLinks = (ids) =>
    (ids || []).map((id) => {
      const [kind, x] = basisOf(id);
      return el('a', { class: 'r-basis', href: `#${kind}-${id}` }, x.title);
    });
  const specimen = (st) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="/styles/base.css"><link rel="stylesheet" href="/projects/${project.slug}/styles/${st.id}/tokens.css">
<style>
body{margin:0;padding:var(--space-5);background:var(--color-bg);color:var(--color-text);font:var(--weight-body) var(--text-sm)/var(--leading-body) var(--font-body)}
.aa{font-family:var(--font-display);font-weight:var(--weight-display);text-transform:var(--case-display);letter-spacing:var(--tracking-display);line-height:var(--leading-tight);font-size:var(--text-3xl);margin:0}
.lbl{font:var(--text-xs) var(--font-mono);text-transform:uppercase;letter-spacing:.06em;color:var(--color-text-muted);margin:0 0 var(--space-2)}
.sw{display:flex;gap:var(--space-1);margin:var(--space-4) 0}.sw i{flex:1;height:28px;border-radius:var(--radius-sm);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--color-text) 15%,transparent)}
.card{background:var(--color-surface);border:var(--border-width) solid var(--color-border);border-radius:var(--radius-md);box-shadow:var(--shadow-sm);padding:var(--space-4);margin-bottom:var(--space-4)}
.num{font-family:var(--font-display);font-weight:var(--weight-display);font-size:var(--text-2xl);color:var(--color-accent)}
.btn{display:block;width:100%;padding:var(--space-3);border:0;border-radius:var(--radius-md);background:var(--color-accent);color:var(--color-accent-text);font:var(--weight-strong) var(--text-md) var(--font-body)}
.link{display:block;text-align:center;margin-top:var(--space-2);color:var(--color-text-muted)}
</style></head><body>
<p class="lbl">Display · ${(st.fonts || []).join(' / ')}</p><p class="aa">${st.name}</p>
<div class="sw"><i style="background:var(--color-bg)"></i><i style="background:var(--color-surface)"></i><i style="background:var(--color-text)"></i><i style="background:var(--color-accent)"></i><i style="background:var(--color-accent-soft)"></i></div>
<div class="card"><p class="lbl">Sample card</p><span class="num">26</span> <span>kg, up from 24</span></div>
<button class="btn">Primary action</button><span class="link">Secondary action</span>
</body></html>`;
  const direction =
    principles.length || own.length
      ? section(
          'direction',
          'Direction',
          r.direction?.summary || 'What the research says the design should do, and the styles made to do it.',
          principles.length
            ? el(
                'ol',
                { class: 'r-principles' },
                principles.map((p) => el('li', { id: `principle-${p.id}` }, el('strong', {}, p.title), p.detail ? el('p', {}, p.detail) : null, el('div', { class: 'r-basis-list' }, basisLinks(p.basis)))),
              )
            : null,
          own.length
            ? el(
                'div',
                { class: 'r-own-styles' },
                own.map((st) =>
                  el(
                    'article',
                    { class: `r-own role-${st.role}` },
                    el('iframe', { srcdoc: specimen(st), title: `${st.name} specimen`, loading: 'lazy', tabindex: '-1' }),
                    el(
                      'div',
                      { class: 'r-own-body' },
                      el('p', { class: 'r-finding-meta' }, el('span', { class: 'r-verdict' }, st.role === 'control' ? 'Control' : st.role === 'remix' ? 'Remix' : st.wildcard ? 'Wildcard' : 'Direction')),
                      el('h4', {}, st.name),
                      el('p', {}, st.summary),
                      st.why ? el('p', { class: 'r-muted' }, st.why) : null,
                      el('div', { class: 'r-basis-list' }, basisLinks(st.basis)),
                    ),
                  ),
                ),
              )
            : null,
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

  const body = [header, map, landscape, compare, voices, teardown, journeys, visual, patterns, references, direction, implications, sources].filter(Boolean);
  const chips = el(
    'nav',
    { class: 'r-chips', 'aria-label': 'Sections' },
    sections.map((s) => el('a', { href: `#r-${s.id}` }, s.title)),
  );
  pane.replaceChildren(header, el('div', { class: 'r-page' }, summary, chips, body.slice(1)), dialog);
}
