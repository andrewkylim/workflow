# Clear Ledger

Calm, exact and honest, like a well-kept account. Every number, date and term is easy to find and impossible to misread. Nothing is hidden behind a tap.

**Why:** serves `price-in-plain-sight`, `confirm-dont-type`, `rest-is-the-big-number` and `progress-in-kilos`. The market's loudest complaints are about billing and about logging that loses sets (`billing-trust`, `set-commit-state`). This style answers them by making terms and states the clearest things on screen. A deep teal accent no competitor uses, on warm off-white with a confident grotesque, keeps it away from both the dark trackers and the pastel coaching apps.

**Signature:** the change row, "24 kg → 26 kg" with the new value in teal and the coach's reason beside it, and numbered mono section labels ("01 Today's session") on every screen.

**Colour from:** an account book: off-white paper, black ink and the teal of a ledger's ruled lines.

## Layout
- A strict 4-column grid on phone (8 on desktop). Sections are separated by space and a single `--border-width` line, not cards. Content aligns hard left; numbers align right in tables.
- Numbered section labels in mono ("01 Today's session").
- Desktop: a top bar with the four sections as text tabs and the coach's name and photo on the right; content in two or three columns.

## Type
- `--font-display` (Bricolage Grotesque, `--weight-display`, tight tracking) for headings and key numbers. Key numbers are large: the price, the next charge, today's weight, the countdown.
- Body in `--font-body` (Figtree). Labels and units in `--font-mono`, `--text-xs`, muted.
- Sentence case everywhere (`plain-task-copy`).

## Colour
- Off-white, ink, one teal. Teal marks the primary action and any number that changed (shown as "24 kg → 26 kg" with the new value in teal). Saved states use teal too, as a filled tick.

## Components
- **Terms block** (`price-under-cta`, `trial-terms-at-cta`): price and next charge as two large display numbers side by side with mono labels, and "Pause" and "Cancel in two taps" as equal text buttons directly beneath. Also a one-line version under every primary button.
- **Primary button** (`start-button`): full width, `--radius-md`, teal fill, label names the action and object, with a right arrow.
- **Change row** (`coach-says-why`, `same-workouts`): a three-column table row: what changed, the numbers ("24 kg → 26 kg", new value in teal), and the coach's reason in body text with the coach's initials. Write the numbers exactly as the brief does, with the unit on both sides; never shorten "about 45 min" to "~45 min" or drop words such as "Still" to fit the column.
- **Set table** (`set-row-last-vs-today`, `set-commit-state`): columns Set · Last time · Today · Done. Today's values prefilled in display weight; the done column is a 56px tick target. Saved rows show a filled teal tick and "Saved" in mono; the whole table has a "Saved on this phone" line at the top.
- **Rest timer** (`timer-hierarchy`): the countdown in display at `--text-4xl`, with a thin progress bar and the next set beneath.
- **Coach note** (`coach-note-on-data`): a left-ruled block (teal `--border-width` × 3 line) with the coach's name and time in mono and the note in body, placed under the data it explains.
- **Week strip** (`week-strip`): seven equal columns with a thick bar each: ink for done, teal for today, line for planned, empty for rest.
- **Progress** (`progress-in-kilos`): bar or line charts in real kg, labelled values on each bar, the change over the block as a large number.
- **Coach button** (`coach-one-tap-away`): coach initials in a square avatar in the tab bar and top bar, with a teal unread dot.

### Snippets

Starting points taken from the approved screens. Copy them, then adapt the content. Tokens only, so they pass the checker.

Primary button and terms line (`start-button`, `price-under-cta`):

```html
<a class="cta" href="#">Start Lower body B <span aria-hidden="true">→</span></a>
<p class="terms-line">$39 a month · next charge Mon 14 Dec · cancel in two taps</p>
```
```css
.cta { display: flex; justify-content: space-between; align-items: center; width: 100%; height: 60px; padding: 0 var(--space-5); background: var(--color-accent); color: var(--color-accent-text); border-radius: var(--radius-md); font-family: var(--font-display); font-weight: var(--weight-display); font-size: var(--text-lg); text-decoration: none; }
.terms-line { margin-top: var(--space-2); text-align: center; font-size: var(--text-sm); }
```

Terms block (`trial-terms-at-cta`, `billing-trust`):

```html
<div class="terms">
  <div class="terms-nums">
    <div><span class="mono">Price</span><strong>$39</strong><small>a month</small></div>
    <div><span class="mono">Next charge</span><strong>14 Dec</strong><small>Mon, $39</small></div>
  </div>
  <div class="terms-actions"><a href="#">Pause</a><a href="#">Cancel in two taps</a></div>
</div>
```
```css
.mono { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-text-muted); }
.terms-nums { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); margin: var(--space-3) 0; }
.terms-nums strong { display: block; font-family: var(--font-display); font-weight: var(--weight-display); font-size: var(--text-2xl); letter-spacing: var(--tracking-display); line-height: 1; margin-top: var(--space-1); }
.terms-nums small { font-size: var(--text-sm); color: var(--color-text-muted); }
.terms-actions { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-2); }
.terms-actions a { text-align: center; padding: var(--space-3); border: var(--border-width) solid var(--color-text); border-radius: var(--radius-md); text-decoration: none; font-weight: var(--weight-strong); font-size: var(--text-sm); }
```

Set table rows: saved and current (`set-row-last-vs-today`, `set-commit-state`):

```html
<div class="row done">
  <span class="n">1</span><span class="last">24 kg × 10</span>
  <span class="today">26 kg × 10<small>Saved</small></span>
  <span class="tick" aria-label="Saved"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
</div>
<div class="row current">
  <span class="n">3</span><span class="last">24 kg × 10</span>
  <span class="today">26 kg × 10<small>Prefilled</small></span>
  <button class="tick">Done</button>
</div>
```
```css
.row { display: grid; grid-template-columns: 32px 1fr 1fr 56px; align-items: center; gap: var(--space-2); min-height: 64px; border-top: var(--border-width) solid var(--color-border); }
.row .n, .row .today { font-family: var(--font-display); font-weight: var(--weight-display); font-size: var(--text-lg); }
.row .last { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-text-muted); }
.row .today small { display: block; font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 500; }
.tick { width: 56px; height: 56px; border: 0; border-radius: var(--radius-md); display: grid; place-items: center; }
.row.done { background: var(--color-accent-soft); border-top-color: transparent; border-radius: var(--radius-sm); }
.row.done .tick { background: var(--color-accent); color: var(--color-accent-text); }
.row.done .today small { color: var(--color-accent); }
.row.current { border: 2px solid var(--color-text); border-radius: var(--radius-sm); }
.row.current .tick { background: var(--color-surface); border: 2px solid var(--color-accent); color: var(--color-accent); font-weight: var(--weight-strong); }
```

Change row (`coach-says-why`, `same-workouts`):

```html
<div class="change">
  <p><strong>Goblet squat</strong><br><span class="mono">Heavier</span></p>
  <p class="nums">24 kg → <b>26 kg</b></p>
  <p class="reason"><span class="mono">MH</span> "Wednesday's sets felt easy, a 6 out of 10."</p>
</div>
```
```css
.change { display: grid; grid-template-columns: 1fr auto; gap: var(--space-1) var(--space-3); padding: var(--space-3) 0; border-bottom: var(--border-width) solid var(--color-border); }
.change .nums { font-family: var(--font-display); font-weight: var(--weight-display); font-size: var(--text-lg); }
.change .nums b { color: var(--color-accent); }
.change .reason { grid-column: 1 / -1; font-size: var(--text-sm); }
```

## Imagery
- None beyond square photo placeholders for the coach in `--color-surface-2` with initials. Charts are the imagery.

## Desktop
- Real multi-column layouts: the set table beside the exercise list and the coach thread; the plan's change table beside the 8-week timeline and the chart.

## Avoid
- Shadows, gradients, pastel blocks, emoji, icon-only controls (`exercise-tools-row`), and anything that makes a number decorative. Not Swiss: no blue, no hairline-only austerity; use the teal, the warm ground and the grotesque's character.
