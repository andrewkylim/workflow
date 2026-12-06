# Coach's Notebook

A coach's training notebook that happens to be an app: warm, personal, unhurried, and precise where it matters. The coach is the most visible thing on every screen.

**Why:** serves `a-person-one-tap-away` and `coach-says-why`. The two human-coached competitors that earn the warmest reviews are light and face-led (`soft-coached-look`, `coach-faces-first`); the trackers are near-black with neon (`dark-neon-intensity`). This takes the light, human side without copying Trainwell's lavender or Future's steel blue: pale linen, ink green-black and a clay accent nobody in the market uses.

**Signature:** the coach's note in italic serif, signed by Marcus, placed under the thing it explains. Every screen has one.

**Colour from:** the coach's notebook the style is named after: linen pages, ink, and the clay of a worn leather cover.

## Layout
- Soft cards on a linen ground (`--color-bg`), cards in `--color-surface` with `--radius-md` and `--shadow-sm`. Generous padding (`--space-5`).
- One clear column on phone. Desktop: a slim left rail (coach photo at the top, then Today, Plan, Coach, Progress), a wide main column, and a right column for the coach thread.
- The first thing on a screen is the person's next action or the coach's latest word, never a stat.

## Type
- `--font-display` (Newsreader) for headings and for everything the coach says. Coach notes are set in **italic** display at `--text-lg`, like handwriting in a printed notebook, followed by the coach's name.
- Body and controls in `--font-body` (Instrument Sans). Numbers in body at `--weight-strong`, never in the serif: weights and reps must read like a tool.
- Small labels in `--font-mono`, `--text-xs`, uppercase, letter-spaced, `--color-text-muted`.

## Colour
- Linen, ink and clay. `--color-accent` (clay) marks one thing per screen: the primary button or the number that changed.
- Saved and done states use `--color-positive` (deep green) with a solid fill, so done is unmistakable.

## Components
- **Coach note** (`coach-says-why`, `coach-note-on-data`): a card with a round coach photo placeholder (40px, `--color-surface-2` circle with initials), name and time in mono, then the note in italic serif in three beats: what I saw, what I changed, what it means today. Place it under the thing it explains.
- **Coach button** (`coach-one-tap-away`): the coach's round photo is a permanent item in the tab bar (phone) and the top of the rail (desktop), with a clay unread dot.
- **Primary button** (`start-button`, `cta-label-says-next-step`): full width at the bottom of the thumb zone, `--radius-pill`, clay fill, label names the action and object ("Start Lower body B"). Directly beneath it, one muted line with the terms (`price-under-cta`): "$39 a month · next charge Mon 14 Dec · cancel in two taps".
- **Set row** (`set-row-last-vs-today`, `set-commit-state`): today's weight × reps large in body type, last time on a smaller muted line beneath, and a 56px round tick target on the right. Done rows fill `--color-positive` soft with a solid green tick and the word "Saved".
- **Rest timer** (`timer-hierarchy`): during rest the countdown is the biggest number on the screen (`--text-4xl`, body font, tabular), next set's weight × reps under it.
- **Cue on the set** (`coach-cue-in-set`): one or two sentences in italic serif with a 24px coach avatar, directly above the current set.
- **Week strip** (`week-strip`): seven rounded day tiles: done (green fill + tick), today (clay outline), planned (surface), rest (dashed outline, "Rest").
- **Progress** (`progress-in-kilos`): a simple line per lift in real kg, with the coach note directly under it. No points, flames or heatmaps.
- **Membership card** (`billing-trust`): plain card, price in body type, next charge date, "Pause" and "Cancel in two taps" as text buttons of equal weight.

### Snippets

Starting points taken from the approved screens. Copy them, then adapt the content. Tokens only, so they pass the checker.

Primary button and terms line (`start-button`, `price-under-cta`):

```html
<a class="start" href="#">Start Lower body B</a>
<p class="terms">$39 a month · next charge Mon 14 Dec · cancel in two taps</p>
```
```css
.start { display: block; text-align: center; padding: var(--space-4); border-radius: var(--radius-pill); background: var(--color-accent); color: var(--color-accent-text); font-weight: var(--weight-strong); text-decoration: none; }
.terms { margin-top: var(--space-2); text-align: center; font-size: var(--text-xs); color: var(--color-text-muted); }
```

Coach note (`coach-says-why`, `coach-note-on-data`):

```html
<div class="note">
  <span class="avatar">MH</span>
  <div>
    <p class="note-head"><strong>Marcus Hale</strong> <span class="label">07:12</span></p>
    <p class="note-text">Your goblet squats looked easy on Wednesday, so I've put them up to 26 kg today. Keep the last rep of each set slow.</p>
  </div>
</div>
```
```css
.avatar { flex: none; width: 40px; height: 40px; border-radius: 50%; background: var(--color-surface-2); display: grid; place-items: center; font-family: var(--font-mono); font-size: var(--text-xs); }
.note { display: flex; gap: var(--space-3); align-items: flex-start; }
.note-head { display: flex; gap: var(--space-2); align-items: baseline; margin-bottom: var(--space-1); font-size: var(--text-sm); }
.note-text { font-family: var(--font-display); font-style: italic; font-size: var(--text-lg); line-height: 1.35; }
.label { font-family: var(--font-mono); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-text-muted); }
```

Set rows: saved and current (`set-row-last-vs-today`, `set-commit-state`):

```html
<div class="set done">
  <span class="n">1</span>
  <div><p class="today">26 kg × 10</p><p class="last">Last 24 kg × 10 · <span class="saved">Saved</span></p></div>
  <span class="tick" aria-label="Saved"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
</div>
<div class="set current">
  <span class="n">3</span>
  <div><p class="today">26 kg × 10</p><p class="last">Last 24 kg × 10 · prefilled</p></div>
  <button class="tick">Done</button>
</div>
```
```css
.set { display: grid; grid-template-columns: 28px 1fr 56px; align-items: center; gap: var(--space-3); border-radius: var(--radius-md); padding: var(--space-2) var(--space-2) var(--space-2) var(--space-3); background: var(--color-bg); }
.set .n { font-family: var(--font-mono); font-size: var(--text-sm); color: var(--color-text-muted); }
.set .today { font-size: var(--text-lg); font-weight: var(--weight-strong); font-variant-numeric: tabular-nums; }
.set .last { font-size: var(--text-xs); color: var(--color-text-muted); }
.tick { width: 56px; height: 56px; border-radius: 50%; border: 0; display: grid; place-items: center; }
.set.done { background: color-mix(in srgb, var(--color-positive) 14%, var(--color-surface)); }
.set.done .tick { background: var(--color-positive); color: var(--color-accent-text); }
.set.done .saved { color: var(--color-positive); font-weight: var(--weight-strong); }
.set.current { background: var(--color-surface); box-shadow: inset 0 0 0 2px var(--color-text); }
.set.current .tick { background: var(--color-accent); color: var(--color-accent-text); font-weight: var(--weight-strong); }
```

Rest timer (`timer-hierarchy`):

```html
<div class="rest">
  <p class="label">Rest</p>
  <p class="clock">0:48</p>
  <div class="bar"><i></i></div>
  <p class="next">Next: set 3 · 26 kg × 10</p>
</div>
```
```css
.rest { background: var(--color-text); color: var(--color-surface); border-radius: var(--radius-lg); padding: var(--space-4) var(--space-5) var(--space-5); text-align: center; }
.clock { font-size: var(--text-4xl); font-weight: var(--weight-strong); line-height: 1; font-variant-numeric: tabular-nums; margin: var(--space-1) 0 var(--space-3); }
.bar { height: 6px; border-radius: var(--radius-pill); background: color-mix(in srgb, var(--color-surface) 20%, transparent); overflow: hidden; }
.bar i { display: block; height: 100%; width: 47%; background: var(--color-accent-soft); }
.next { margin-top: var(--space-3); font-size: var(--text-lg); font-weight: var(--weight-strong); }
```

## Imagery
- Coach photo placeholders are circles or soft rectangles in `--color-surface-2` with initials or a mono caption ("Marcus Hale, coach"). No stock athletes, no badges or laurels (`proof-badge-hero`).

## Desktop
- Three columns: rail, main, coach thread. The coach thread is always visible on Today and Workout.

## Avoid
- Near-black screens, neon, shouted uppercase workout names (`dark-neon-intensity`, `plain-task-copy`), icon-only actions (`exercise-tools-row`), numbers over imagery (`video-under-data`), and Editorial habits: no newspaper rules or masthead. This is a notebook, not a newspaper.
