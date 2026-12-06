// Writes registry/components/*.html and registry/index.json from the definitions below. Edit a
// component here, then run npm run registry and npm run check. Icons are written as {{i:name:size}} (Phosphor names).
import fs from 'node:fs';
import path from 'node:path';

import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
import { iconSvg } from './icons.mjs';

// Components show Phosphor's regular weight; a screen uses the weight its style names.
const icon = (name, size = 20) => {
  const svg = iconSvg(name, { size, className: 'icon' });
  if (!svg) throw new Error(`no icon ${name}`);
  return svg;
};
const x = (s) => s.replace(/\{\{i:([a-z0-9-]+)(?::(\d+))?\}\}/g, (_, n, sz) => icon(n, sz ? Number(sz) : 20));

const DEMO = `.reg { padding: var(--space-5); display: flex; flex-direction: column; gap: var(--space-6); }
.reg-bleed { padding: 0; gap: 0; }
.reg-label { margin: 0 0 var(--space-3); font-family: var(--font-mono); font-size: var(--text-xs); letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-text-muted); }
.reg-bleed .reg-label { padding: var(--space-4) var(--space-5) 0; }
.reg-row { display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center; }
.reg-stack { display: grid; gap: var(--space-3); }`;

const C = [];
const add = (c) => C.push(c);

add({
  id: 'button', name: 'Button', category: 'Actions', frame: [420, 640],
  description: 'Primary, secondary, soft, ghost and danger buttons in three sizes, with icons, a price, full width and disabled.',
  css: `.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2);
  min-height: 48px; padding: 0 var(--space-5);
  border: var(--border-width) solid transparent; border-radius: var(--radius-md);
  font-family: var(--font-body); font-size: var(--text-md); font-weight: var(--weight-strong); line-height: 1;
  white-space: nowrap; text-decoration: none;
}
.btn .icon { width: 1.15em; height: 1.15em; flex: none; }
.btn-primary { background: var(--color-accent); color: var(--color-accent-text); box-shadow: var(--shadow-sm); }
.btn-secondary { background: var(--color-surface); color: var(--color-text); border-color: var(--color-border); }
.btn-soft { background: var(--color-accent-soft); color: var(--color-accent-ink); }
.btn-ghost { background: transparent; color: var(--color-accent-ink); padding: 0 var(--space-3); }
.btn-danger { background: transparent; color: var(--color-negative); border-color: currentColor; }
.btn-sm { min-height: 36px; padding: 0 var(--space-4); font-size: var(--text-sm); border-radius: var(--radius-sm); }
.btn-lg { min-height: 56px; padding: 0 var(--space-6); font-size: var(--text-lg); }
.btn-block { width: 100%; }
.btn-split { justify-content: space-between; }
.btn-split .btn-value { font-family: var(--font-mono); font-variant-numeric: tabular-nums; opacity: 0.9; }
.btn:disabled, .btn.is-disabled { opacity: 0.45; box-shadow: none; cursor: not-allowed; }
.icon-btn {
  display: inline-grid; place-items: center; width: 44px; height: 44px; flex: none;
  border-radius: var(--radius-pill); background: var(--color-surface-2); color: var(--color-text);
  border: var(--border-width) solid transparent;
}
.icon-btn-outline { background: var(--color-surface); border-color: var(--color-border); }
.icon-btn-accent { background: var(--color-accent); color: var(--color-accent-text); }
.icon-btn-plain { background: transparent; }`,
  examples: [
    ['Variants', `<div class="reg-row">
  <button class="btn btn-primary">Continue</button>
  <button class="btn btn-secondary">Cancel</button>
  <button class="btn btn-soft">Save</button>
</div>
<div class="reg-row" style="margin-top: var(--space-3)">
  <button class="btn btn-ghost">Skip for now</button>
  <button class="btn btn-danger">Delete</button>
</div>`],
    ['Sizes and icons', `<div class="reg-row">
  <button class="btn btn-primary btn-sm">{{i:plus}} Add</button>
  <button class="btn btn-primary">{{i:calendar-plus}} Book</button>
  <button class="btn btn-secondary btn-lg">Next {{i:arrow-right}}</button>
</div>`],
    ['Full width, with a value', `<div class="reg-stack">
  <button class="btn btn-primary btn-lg btn-block btn-split"><span>Pay and confirm</span><span class="btn-value">£24.00</span></button>
  <button class="btn btn-secondary btn-block" disabled>Sold out</button>
</div>`],
    ['Icon buttons', `<div class="reg-row">
  <button class="icon-btn" aria-label="Back">{{i:caret-left}}</button>
  <button class="icon-btn icon-btn-outline" aria-label="Share">{{i:share-network}}</button>
  <button class="icon-btn icon-btn-accent" aria-label="Add">{{i:plus}}</button>
  <button class="icon-btn icon-btn-plain" aria-label="More">{{i:dots-three}}</button>
</div>`],
  ],
});

add({
  id: 'field', name: 'Text field', category: 'Forms', frame: [420, 760],
  description: 'Labelled inputs with help and error text, a search field, a select and a text area.',
  css: `.field { display: grid; gap: var(--space-2); }
.field-label { font-size: var(--text-sm); font-weight: var(--weight-strong); }
.field-help { font-size: var(--text-sm); color: var(--color-text-muted); }
.input {
  width: 100%; min-height: 48px; padding: 0 var(--space-4);
  background: var(--color-surface); color: var(--color-text);
  border: var(--border-width) solid var(--color-border); border-radius: var(--radius-sm);
  font-size: var(--text-md);
}
.input::placeholder { color: var(--color-text-muted); }
.input:focus, .input.is-focused { outline: none; border-color: var(--color-accent-ink); box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 22%, transparent); }
textarea.input { min-height: 104px; padding: var(--space-3) var(--space-4); resize: none; line-height: var(--leading-body); }
.field-error .input { border-color: var(--color-negative); }
.field-error .field-help { color: var(--color-negative); }
.input-wrap { position: relative; }
.input-wrap > .icon { position: absolute; top: 50%; transform: translateY(-50%); color: var(--color-text-muted); pointer-events: none; }
.input-wrap > .icon:first-child { left: var(--space-4); }
.input-wrap > .icon:last-child:not(:first-child) { right: var(--space-4); }
.input-wrap .input { padding-left: calc(var(--space-4) + 28px); }
.input-wrap.has-end .input { padding-left: var(--space-4); padding-right: calc(var(--space-4) + 28px); appearance: none; }
.input-search { border-radius: var(--radius-pill); background: var(--color-surface-2); border-color: transparent; }`,
  examples: [
    ['Input', `<label class="field">
  <span class="field-label">Full name</span>
  <input class="input" value="Alex Morgan">
  <span class="field-help">As it appears on your card.</span>
</label>`],
    ['Focused and error', `<div class="reg-stack">
  <label class="field">
    <span class="field-label">Email</span>
    <input class="input is-focused" value="alex@">
  </label>
  <label class="field field-error">
    <span class="field-label">Phone</span>
    <input class="input" value="0771 23">
    <span class="field-help">Enter all 11 digits.</span>
  </label>
</div>`],
    ['Search', `<div class="input-wrap">{{i:magnifying-glass}}<input class="input input-search" placeholder="Search players, courts, clubs"></div>`],
    ['Select and text area', `<div class="reg-stack">
  <label class="field">
    <span class="field-label">Level</span>
    <span class="input-wrap has-end"><select class="input"><option>Intermediate</option></select>{{i:caret-down}}</span>
  </label>
  <label class="field">
    <span class="field-label">Note</span>
    <textarea class="input" placeholder="Anything we should know?"></textarea>
  </label>
</div>`],
  ],
});

add({
  id: 'choice', name: 'Choice controls', category: 'Forms', frame: [420, 640],
  description: 'Switch, checkbox, radio and segmented control.',
  css: `.switch, .check, .radio { display: flex; align-items: center; gap: var(--space-3); cursor: pointer; }
.switch input, .check input, .radio input { position: absolute; opacity: 0; pointer-events: none; }
.switch-track {
  position: relative; width: 48px; height: 28px; flex: none;
  border-radius: var(--radius-pill); background: var(--color-surface-2); border: var(--border-width) solid var(--color-border);
}
.switch-track::after {
  content: ""; position: absolute; top: 3px; bottom: 3px; left: 3px; aspect-ratio: 1;
  border-radius: 50%; background: var(--color-text-muted); transition: left .15s;
}
.switch input:checked + .switch-track { background: var(--color-accent); border-color: var(--color-accent); }
.switch input:checked + .switch-track::after { left: calc(100% - 3px); transform: translateX(-100%); background: var(--color-accent-text); }
.switch-row { justify-content: space-between; padding: var(--space-3) 0; }
.check-box, .radio-dot {
  display: grid; place-items: center; width: 22px; height: 22px; flex: none;
  border: calc(var(--border-width) + 1px) solid var(--color-border); background: var(--color-surface); color: var(--color-accent-text);
}
.check-box { border-radius: calc(var(--radius-sm) / 2); }
.check-box .icon { opacity: 0; }
.check input:checked + .check-box { background: var(--color-accent); border-color: var(--color-accent); }
.check input:checked + .check-box .icon { opacity: 1; }
.radio-dot { border-radius: 50%; }
.radio input:checked + .radio-dot { border-color: var(--color-accent); }
.radio input:checked + .radio-dot::after { content: ""; width: 10px; height: 10px; border-radius: 50%; background: var(--color-accent); }
.segmented { display: inline-flex; padding: 4px; gap: 2px; background: var(--color-surface-2); border-radius: var(--radius-md); }
.segmented button {
  min-height: 36px; padding: 0 var(--space-4); border-radius: calc(var(--radius-md) - 4px);
  color: var(--color-text-muted); font-size: var(--text-sm); font-weight: var(--weight-strong);
}
.segmented button.is-active { background: var(--color-surface); color: var(--color-text); box-shadow: var(--shadow-sm); }
.segmented-block { display: flex; }
.segmented-block button { flex: 1; }`,
  examples: [
    ['Switch', `<div>
  <label class="switch switch-row"><span>Game reminders</span><input type="checkbox" checked><span class="switch-track"></span></label>
  <label class="switch switch-row"><span>Weekly summary</span><input type="checkbox"><span class="switch-track"></span></label>
</div>`],
    ['Checkbox and radio', `<div class="reg-stack">
  <label class="check"><input type="checkbox" checked><span class="check-box">{{i:check:16}}</span>Keep me signed in</label>
  <label class="check"><input type="checkbox"><span class="check-box">{{i:check:16}}</span>Email me offers</label>
  <label class="radio"><input type="radio" name="r" checked><span class="radio-dot"></span>Pay now</label>
  <label class="radio"><input type="radio" name="r"><span class="radio-dot"></span>Pay at the desk</label>
</div>`],
    ['Segmented', `<div class="reg-stack">
  <div class="segmented"><button class="is-active">Week</button><button>Month</button><button>Year</button></div>
  <div class="segmented segmented-block"><button>Near you</button><button class="is-active">My level</button><button>Friends</button></div>
</div>`],
  ],
});

add({
  id: 'badge', name: 'Badges and chips', category: 'Display', frame: [420, 560],
  description: 'Status badges, counts, and filter chips.',
  css: `.badge {
  display: inline-flex; align-items: center; gap: var(--space-1);
  min-height: 24px; padding: 0 var(--space-2); border-radius: var(--radius-pill);
  font-size: var(--text-xs); font-weight: var(--weight-strong); line-height: 1; white-space: nowrap;
  background: var(--color-surface-2); color: var(--color-text-muted);
}
.badge .icon { width: 12px; height: 12px; }
.badge-accent { background: var(--color-accent-soft); color: var(--color-accent-ink); }
.badge-solid { background: var(--color-accent); color: var(--color-accent-text); }
.badge-positive { background: color-mix(in srgb, var(--color-positive) 16%, transparent); color: color-mix(in srgb, var(--color-positive) 70%, var(--color-text)); }
.badge-negative { background: color-mix(in srgb, var(--color-negative) 14%, transparent); color: color-mix(in srgb, var(--color-negative) 75%, var(--color-text)); }
.badge-dot::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.count { display: inline-grid; place-items: center; min-width: 20px; height: 20px; padding: 0 6px; border-radius: var(--radius-pill); background: var(--color-negative); color: var(--color-surface); font-size: var(--text-xs); font-weight: var(--weight-strong); font-variant-numeric: tabular-nums; }
.chips { display: flex; gap: var(--space-2); overflow-x: auto; scrollbar-width: none; }
.chip {
  display: inline-flex; align-items: center; gap: var(--space-2); flex: none;
  min-height: 36px; padding: 0 var(--space-4); border-radius: var(--radius-pill);
  border: var(--border-width) solid var(--color-border); background: var(--color-surface);
  font-size: var(--text-sm); font-weight: var(--weight-strong); color: var(--color-text);
}
.chip .icon { width: 16px; height: 16px; }
.chip.is-active { background: var(--color-text); border-color: var(--color-text); color: var(--color-bg); }`,
  examples: [
    ['Status', `<div class="reg-row">
  <span class="badge">Draft</span>
  <span class="badge badge-accent">New</span>
  <span class="badge badge-solid">Pro</span>
  <span class="badge badge-positive badge-dot">Confirmed</span>
  <span class="badge badge-negative badge-dot">Declined</span>
</div>`],
    ['With icons and counts', `<div class="reg-row">
  <span class="badge badge-accent">{{i:lightning:12}} 3 spots left</span>
  <span class="badge">{{i:clock:12}} 90 min</span>
  <span class="count">4</span>
</div>`],
    ['Filter chips', `<div class="chips">
  <button class="chip is-active">All</button>
  <button class="chip">{{i:calendar-blank:16}} Today</button>
  <button class="chip">Beginner</button>
  <button class="chip">Indoor</button>
  <button class="chip">Doubles</button>
</div>`],
  ],
});

add({
  id: 'avatar', name: 'Avatar', category: 'Display', frame: [420, 520],
  description: 'Portraits and initials in four sizes, a stack, and a status dot. Portraits come from npm run art.',
  css: `.avatar {
  position: relative; display: inline-grid; place-items: center; flex: none;
  width: 40px; height: 40px; border-radius: 50%;
  background: var(--color-accent-soft); color: var(--color-accent-ink);
  font-size: var(--text-sm); font-weight: var(--weight-strong);
}
.avatar img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
.avatar-sm { width: 32px; height: 32px; font-size: var(--text-xs); }
.avatar-lg { width: 56px; height: 56px; font-size: var(--text-md); }
.avatar-xl { width: 88px; height: 88px; font-size: var(--text-xl); }
.avatar-status::after {
  content: ""; position: absolute; right: 0; bottom: 0; width: 28%; height: 28%;
  border-radius: 50%; background: var(--color-positive); box-shadow: 0 0 0 2px var(--color-surface);
}
.avatar-stack { display: flex; align-items: center; }
.avatar-stack .avatar { box-shadow: 0 0 0 2px var(--color-surface); }
.avatar-stack .avatar + .avatar { margin-left: -10px; }
.avatar-more { background: var(--color-surface-2); color: var(--color-text-muted); }
.person { display: flex; align-items: center; gap: var(--space-3); }
.person-name { font-weight: var(--weight-strong); }
.person-meta { font-size: var(--text-sm); color: var(--color-text-muted); }`,
  examples: [
    ['Sizes', `<div class="reg-row">
  <span class="avatar avatar-sm"><img src="../art/demo/alex.svg" alt=""></span>
  <span class="avatar"><img src="../art/demo/priya.svg" alt=""></span>
  <span class="avatar avatar-lg avatar-status"><img src="../art/demo/sam.svg" alt=""></span>
  <span class="avatar avatar-xl"><img src="../art/demo/jordan.svg" alt=""></span>
</div>`],
    ['Initials', `<div class="reg-row">
  <span class="avatar avatar-sm">AM</span>
  <span class="avatar">PK</span>
  <span class="avatar avatar-lg">SO</span>
</div>`],
    ['Stack', `<div class="avatar-stack">
  <span class="avatar"><img src="../art/demo/alex.svg" alt=""></span>
  <span class="avatar"><img src="../art/demo/priya.svg" alt=""></span>
  <span class="avatar"><img src="../art/demo/sam.svg" alt=""></span>
  <span class="avatar avatar-more">+5</span>
</div>`],
    ['Person', `<div class="person">
  <span class="avatar avatar-lg"><img src="../art/demo/priya.svg" alt=""></span>
  <span><span class="person-name">Priya Kaur</span><br><span class="person-meta">Level 4.2 · 38 games</span></span>
</div>`],
  ],
});

add({
  id: 'progress', name: 'Progress', category: 'Display', frame: [420, 560],
  description: 'A bar, a ring and a step tracker. Set the value with the --value custom property.',
  css: `.progress { height: 8px; border-radius: var(--radius-pill); background: var(--color-surface-2); overflow: hidden; }
.progress > span { display: block; width: var(--value, 0%); height: 100%; border-radius: inherit; background: var(--color-accent); }
.progress-lg { height: 14px; }
.progress-head { display: flex; justify-content: space-between; margin-bottom: var(--space-2); font-size: var(--text-sm); }
.progress-head b { font-weight: var(--weight-strong); font-variant-numeric: tabular-nums; }
.ring { position: relative; display: inline-grid; place-items: center; width: 96px; height: 96px; }
.ring svg { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); }
.ring-track { fill: none; stroke: var(--color-surface-2); stroke-width: 9; }
.ring-fill { fill: none; stroke: var(--color-accent); stroke-width: 9; stroke-linecap: round; stroke-dasharray: var(--value, 0) 100; }
.ring-value { position: relative; font-family: var(--font-display); font-size: var(--text-xl); font-weight: var(--weight-display); font-variant-numeric: tabular-nums; }
.steps { display: flex; gap: var(--space-1); }
.steps > span { flex: 1; height: 6px; border-radius: var(--radius-pill); background: var(--color-surface-2); }
.steps > span.is-done { background: var(--color-accent); }
.steps > span.is-current { background: color-mix(in srgb, var(--color-accent) 45%, var(--color-surface-2)); }`,
  examples: [
    ['Bar', `<div>
  <div class="progress-head"><span>Weekly goal</span><b>3 of 4</b></div>
  <div class="progress progress-lg" style="--value: 75%"><span></span></div>
</div>`],
    ['Ring', `<div class="reg-row">
  <div class="ring" style="--value: 68"><svg viewBox="0 0 36 36"><circle class="ring-track" cx="18" cy="18" r="15.9155" pathLength="100" stroke-width="3"/><circle class="ring-fill" cx="18" cy="18" r="15.9155" pathLength="100" stroke-width="3"/></svg><span class="ring-value">68%</span></div>
  <div class="ring" style="--value: 30"><svg viewBox="0 0 36 36"><circle class="ring-track" cx="18" cy="18" r="15.9155" pathLength="100" stroke-width="3"/><circle class="ring-fill" cx="18" cy="18" r="15.9155" pathLength="100" stroke-width="3"/></svg><span class="ring-value">3/10</span></div>
</div>`],
    ['Steps', `<div class="reg-stack">
  <div class="steps"><span class="is-done"></span><span class="is-done"></span><span class="is-current"></span><span></span></div>
  <span class="progress-head" style="margin: 0"><span>Step 3 of 4</span><b>Payment</b></span>
</div>`],
  ],
});

add({
  id: 'card', name: 'Card', category: 'Layout', frame: [420, 760],
  description: 'A plain card, a card with a picture, a highlighted card and a compact row card.',
  css: `.card {
  display: grid; gap: var(--space-3); padding: var(--space-5);
  background: var(--color-surface); border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);
}
.card-eyebrow { font-family: var(--font-mono); font-size: var(--text-xs); letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-text-muted); }
.card-title { font-family: var(--font-display); font-size: var(--text-xl); font-weight: var(--weight-display); line-height: var(--leading-tight); letter-spacing: var(--tracking-display); text-transform: var(--case-display); }
.card-meta { display: flex; flex-wrap: wrap; gap: var(--space-2) var(--space-4); font-size: var(--text-sm); color: var(--color-text-muted); }
.card-meta > span { display: inline-flex; align-items: center; gap: var(--space-1); }
.card-meta .icon { width: 16px; height: 16px; }
.card-actions { display: flex; gap: var(--space-2); margin-top: var(--space-2); }
.card-actions .btn { flex: 1; }
.card-media { padding: 0; overflow: hidden; gap: 0; }
.card-media > img, .card-media > .card-art { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; background: var(--color-accent-soft); }
.card-media > .card-body { display: grid; gap: var(--space-2); padding: var(--space-4) var(--space-5) var(--space-5); }
.card-accent { background: var(--color-accent); color: var(--color-accent-text); border-color: transparent; box-shadow: var(--shadow-md); }
.card-accent .card-eyebrow, .card-accent .card-meta { color: color-mix(in srgb, var(--color-accent-text) 75%, transparent); }
.card-row { grid-template-columns: auto 1fr auto; align-items: center; padding: var(--space-4); }`,
  examples: [
    ['Highlighted', `<article class="card card-accent">
  <span class="card-eyebrow">Next up · Tonight</span>
  <h3 class="card-title">Doubles at Riverside</h3>
  <div class="card-meta"><span>{{i:clock:16}} 19:00, 90 min</span><span>{{i:map-pin:16}} Court 3</span></div>
</article>`],
    ['Plain, with actions', `<article class="card">
  <span class="card-eyebrow">Invite</span>
  <h3 class="card-title">Sam wants a fourth for Thursday</h3>
  <div class="card-meta"><span>{{i:users:16}} Level 3.5 to 4.0</span><span>{{i:wallet:16}} £8 each</span></div>
  <div class="card-actions"><button class="btn btn-secondary btn-sm">Decline</button><button class="btn btn-primary btn-sm">Join</button></div>
</article>`],
    ['Row', `<article class="card card-row">
  <span class="avatar"><img src="../art/demo/jordan.svg" alt=""></span>
  <span><b>Jordan Lee</b><br><span class="card-meta">Beat you 6–4, 6–3</span></span>
  {{i:caret-right}}
</article>`],
  ],
  needs: ['button', 'avatar'],
});

add({
  id: 'list', name: 'List', category: 'Layout', frame: [420, 720],
  description: 'Grouped list rows with a leading picture or icon, two lines of text and a trailing value, chevron or action.',
  css: `.list { background: var(--color-surface); border: var(--border-width) solid var(--color-border); border-radius: var(--radius-lg); overflow: hidden; }
.list-row { display: flex; align-items: center; gap: var(--space-3); min-height: 64px; padding: var(--space-3) var(--space-4); text-decoration: none; color: inherit; }
.list-row + .list-row { border-top: var(--border-width) solid var(--color-border); }
.list-body { flex: 1; min-width: 0; }
.list-title { display: block; font-weight: var(--weight-strong); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.list-sub { display: block; font-size: var(--text-sm); color: var(--color-text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.list-end { display: flex; align-items: center; gap: var(--space-2); flex: none; color: var(--color-text-muted); font-size: var(--text-sm); }
.list-value { font-family: var(--font-mono); font-variant-numeric: tabular-nums; color: var(--color-text); font-weight: var(--weight-strong); }
.list-icon { display: grid; place-items: center; width: 40px; height: 40px; flex: none; border-radius: var(--radius-sm); background: var(--color-accent-soft); color: var(--color-accent-ink); }
.list-plain { background: transparent; border: 0; border-radius: 0; }
.list-plain .list-row { padding-left: 0; padding-right: 0; }`,
  examples: [
    ['Grouped', `<div class="list">
  <a class="list-row" href="#"><span class="list-icon">{{i:calendar-dots}}</span><span class="list-body"><span class="list-title">My bookings</span><span class="list-sub">2 upcoming</span></span><span class="list-end">{{i:caret-right}}</span></a>
  <a class="list-row" href="#"><span class="list-icon">{{i:wallet}}</span><span class="list-body"><span class="list-title">Payments</span><span class="list-sub">Visa ending 4021</span></span><span class="list-end">{{i:caret-right}}</span></a>
  <a class="list-row" href="#"><span class="list-icon">{{i:bell}}</span><span class="list-body"><span class="list-title">Notifications</span><span class="list-sub">Reminders on</span></span><span class="list-end">{{i:caret-right}}</span></a>
</div>`],
    ['People, with values', `<div class="list">
  <div class="list-row"><span class="avatar"><img src="../art/demo/priya.svg" alt=""></span><span class="list-body"><span class="list-title">Priya Kaur</span><span class="list-sub">Won 3 of last 4</span></span><span class="list-end"><span class="list-value">4.2</span></span></div>
  <div class="list-row"><span class="avatar"><img src="../art/demo/sam.svg" alt=""></span><span class="list-body"><span class="list-title">Sam Okafor</span><span class="list-sub">Won 2 of last 4</span></span><span class="list-end"><span class="list-value">3.9</span></span></div>
  <div class="list-row"><span class="avatar">AM</span><span class="list-body"><span class="list-title">Alex Morgan</span><span class="list-sub">Invited</span></span><span class="list-end"><span class="badge badge-accent">Pending</span></span></div>
</div>`],
  ],
  needs: ['avatar', 'badge'],
});

add({
  id: 'stat', name: 'Stats', category: 'Display', frame: [420, 520],
  description: 'A number with its label and change, in a grid or a single highlighted stat.',
  css: `.stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-3); }
.stat { display: grid; gap: var(--space-1); padding: var(--space-4); background: var(--color-surface); border: var(--border-width) solid var(--color-border); border-radius: var(--radius-md); }
.stat-label { font-size: var(--text-sm); color: var(--color-text-muted); }
.stat-value { font-family: var(--font-display); font-size: var(--text-2xl); font-weight: var(--weight-display); line-height: var(--leading-tight); letter-spacing: var(--tracking-display); font-variant-numeric: tabular-nums; }
.stat-value small { font-size: var(--text-md); color: var(--color-text-muted); margin-left: 2px; }
.stat-delta { display: inline-flex; align-items: center; gap: 2px; font-size: var(--text-sm); font-weight: var(--weight-strong); }
.stat-delta .icon { width: 16px; height: 16px; }
.stat-up { color: var(--color-positive); }
.stat-down { color: var(--color-negative); }
.stat-hero { background: var(--color-accent-soft); border-color: transparent; }
.stat-hero .stat-value { font-size: var(--text-4xl); }`,
  examples: [
    ['Grid', `<div class="stats">
  <div class="stat"><span class="stat-label">Games</span><span class="stat-value">38</span><span class="stat-delta stat-up">{{i:arrow-up-right}} 6 this month</span></div>
  <div class="stat"><span class="stat-label">Win rate</span><span class="stat-value">61<small>%</small></span><span class="stat-delta stat-down">{{i:arrow-down-right}} 4 pts</span></div>
</div>`],
    ['Hero', `<div class="stat stat-hero"><span class="stat-label">Your level</span><span class="stat-value">4.2</span><span class="stat-delta stat-up">{{i:arrow-up-right}} up 0.3 since March</span></div>`],
  ],
});

add({
  id: 'empty-state', name: 'Empty state', category: 'Feedback', frame: [420, 560],
  description: 'What a screen shows before there is anything in it. Swap the icon for a doodle from npm run art for big moments.',
  css: `.empty { display: grid; justify-items: center; gap: var(--space-3); padding: var(--space-7) var(--space-5); text-align: center; }
.empty-art { display: grid; place-items: center; width: 88px; height: 88px; border-radius: 50%; background: var(--color-accent-soft); color: var(--color-accent-ink); margin-bottom: var(--space-2); }
.empty-art .icon { width: 36px; height: 36px; }
.empty > img { width: 220px; margin-bottom: var(--space-2); }
.empty-title { font-family: var(--font-display); font-size: var(--text-xl); font-weight: var(--weight-display); letter-spacing: var(--tracking-display); text-transform: var(--case-display); }
.empty-text { max-width: 30ch; color: var(--color-text-muted); }
.empty .btn { margin-top: var(--space-3); }`,
  examples: [
    ['Empty state', `<div class="empty">
  <span class="empty-art">{{i:calendar-dots}}</span>
  <h3 class="empty-title">No games this week</h3>
  <p class="empty-text">Open a court and we'll find three players at your level.</p>
  <button class="btn btn-primary">{{i:plus}} Open a game</button>
</div>`],
  ],
  needs: ['button'],
});

add({
  id: 'banner', name: 'Banner and toast', category: 'Feedback', frame: [420, 600],
  description: 'Inline banners for information, success, warnings and errors, and a toast.',
  css: `.banner { display: flex; gap: var(--space-3); align-items: flex-start; padding: var(--space-4); border-radius: var(--radius-md); background: var(--color-surface-2); }
.banner > .icon { flex: none; margin-top: 2px; }
.banner-body { display: grid; gap: 2px; flex: 1; }
.banner-title { font-weight: var(--weight-strong); }
.banner-text { font-size: var(--text-sm); color: var(--color-text-muted); }
.banner-action { font-size: var(--text-sm); font-weight: var(--weight-strong); color: var(--color-accent-ink); text-decoration: none; }
.banner-accent { background: var(--color-accent-soft); }
.banner-accent > .icon { color: var(--color-accent-ink); }
.banner-positive { background: color-mix(in srgb, var(--color-positive) 14%, var(--color-surface)); }
.banner-positive > .icon { color: var(--color-positive); }
.banner-negative { background: color-mix(in srgb, var(--color-negative) 12%, var(--color-surface)); }
.banner-negative > .icon { color: var(--color-negative); }
.toast { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-3) var(--space-4); border-radius: var(--radius-md); background: var(--color-text); color: var(--color-bg); box-shadow: var(--shadow-md); font-size: var(--text-sm); }
.toast .banner-action { margin-left: auto; color: inherit; text-decoration: underline; }`,
  examples: [
    ['Banners', `<div class="reg-stack">
  <div class="banner banner-accent">{{i:info}}<div class="banner-body"><span class="banner-title">Free cancellation until 17:00</span><span class="banner-text">After that the court fee is kept.</span></div></div>
  <div class="banner banner-positive">{{i:check-circle}}<div class="banner-body"><span class="banner-title">You're in</span><span class="banner-text">Thursday 19:00, court 3. We've told the others.</span></div></div>
  <div class="banner banner-negative">{{i:warning-circle}}<div class="banner-body"><span class="banner-title">Payment didn't go through</span><a class="banner-action" href="#">Try another card</a></div></div>
</div>`],
    ['Toast', `<div class="toast">{{i:check}} Booking saved <a class="banner-action" href="#">Undo</a></div>`],
  ],
});

add({
  id: 'summary', name: 'Summary', category: 'Display', frame: [420, 560],
  description: 'Label and value rows with a total: a price breakdown, a receipt, booking details.',
  css: `.summary { display: grid; gap: var(--space-3); padding: var(--space-5); background: var(--color-surface); border: var(--border-width) solid var(--color-border); border-radius: var(--radius-lg); }
.summary-row { display: flex; justify-content: space-between; gap: var(--space-4); font-size: var(--text-sm); }
.summary-row > span:first-child { color: var(--color-text-muted); }
.summary-row > span:last-child { font-family: var(--font-mono); font-variant-numeric: tabular-nums; text-align: right; }
.summary-total { padding-top: var(--space-3); border-top: var(--border-width) dashed var(--color-border); font-size: var(--text-md); font-weight: var(--weight-strong); }
.summary-total > span:first-child { color: var(--color-text); }
.summary-note { font-size: var(--text-xs); color: var(--color-text-muted); }`,
  examples: [
    ['Price breakdown', `<div class="summary">
  <div class="summary-row"><span>Court 3, 90 min</span><span>£32.00</span></div>
  <div class="summary-row"><span>Your share (1 of 4)</span><span>£8.00</span></div>
  <div class="summary-row"><span>Booking fee</span><span>£0.50</span></div>
  <div class="summary-row summary-total"><span>You pay</span><span>£8.50</span></div>
  <p class="summary-note">Free cancellation until Thu 17:00.</p>
</div>`],
  ],
});

add({
  id: 'section-header', name: 'Section header', category: 'Layout', frame: [420, 440],
  description: 'A section title with a count or a "see all" link, and a page header with an eyebrow.',
  css: `.section-head { display: flex; align-items: baseline; justify-content: space-between; gap: var(--space-3); margin-bottom: var(--space-3); }
.section-title { font-family: var(--font-display); font-size: var(--text-lg); font-weight: var(--weight-display); letter-spacing: var(--tracking-display); text-transform: var(--case-display); }
.section-count { margin-left: var(--space-2); font-family: var(--font-body); font-size: var(--text-sm); font-weight: var(--weight-body); color: var(--color-text-muted); text-transform: none; }
.section-link { display: inline-flex; align-items: center; gap: 2px; font-size: var(--text-sm); font-weight: var(--weight-strong); color: var(--color-accent-ink); text-decoration: none; }
.section-link .icon { width: 16px; height: 16px; }
.page-head { display: grid; gap: var(--space-1); }
.page-eyebrow { font-family: var(--font-mono); font-size: var(--text-xs); letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-text-muted); }
.page-title { font-family: var(--font-display); font-size: var(--text-3xl); font-weight: var(--weight-display); line-height: var(--leading-tight); letter-spacing: var(--tracking-display); text-transform: var(--case-display); }
.page-sub { color: var(--color-text-muted); }`,
  examples: [
    ['Page header', `<header class="page-head">
  <span class="page-eyebrow">Saturday 6 December</span>
  <h1 class="page-title">Good morning, Alex</h1>
  <p class="page-sub">Two games this week. One needs a fourth.</p>
</header>`],
    ['Section', `<div class="section-head"><h2 class="section-title">Open games<span class="section-count">12</span></h2><a class="section-link" href="#">See all {{i:caret-right}}</a></div>`],
  ],
});

add({
  id: 'app-bar', name: 'App bar', category: 'Navigation', frame: [390, 560], bleed: true,
  description: 'Phone top bars: a standard bar with back and actions, and a large-title header with search.',
  css: `.app-bar { display: grid; grid-template-columns: 44px 1fr 44px; align-items: center; gap: var(--space-2); height: 56px; padding: 0 var(--space-3); background: var(--color-bg); }
.app-bar-title { text-align: center; font-weight: var(--weight-strong); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.app-bar-border { border-bottom: var(--border-width) solid var(--color-border); }
.app-head { display: grid; gap: var(--space-4); padding: var(--space-4) var(--space-5) var(--space-5); background: var(--color-bg); }
.app-head-top { display: flex; align-items: center; justify-content: space-between; }
.app-head-title { font-family: var(--font-display); font-size: var(--text-3xl); font-weight: var(--weight-display); line-height: var(--leading-tight); letter-spacing: var(--tracking-display); text-transform: var(--case-display); }
.app-head-sub { color: var(--color-text-muted); font-size: var(--text-sm); }`,
  examples: [
    ['Standard', `<header class="app-bar app-bar-border">
  <button class="icon-btn icon-btn-plain" aria-label="Back">{{i:caret-left}}</button>
  <span class="app-bar-title">Thursday's game</span>
  <button class="icon-btn icon-btn-plain" aria-label="Share">{{i:share-network}}</button>
</header>`],
    ['Large title', `<header class="app-head">
  <div class="app-head-top"><span class="app-head-sub">Riverside Club</span><span class="avatar avatar-sm"><img src="../art/demo/alex.svg" alt=""></span></div>
  <h1 class="app-head-title">Play</h1>
  <div class="input-wrap">{{i:magnifying-glass}}<input class="input input-search" placeholder="Search games"></div>
</header>`],
  ],
  needs: ['button', 'avatar', 'field'],
});

add({
  id: 'tab-bar', name: 'Tab bar', category: 'Navigation', frame: [390, 400], bleed: true,
  description: 'Phone bottom navigation: a standard bar and a floating pill.',
  css: `.tab-bar { display: flex; justify-content: space-around; padding: var(--space-2) var(--space-2) calc(var(--space-2) + 14px); background: var(--color-surface); border-top: var(--border-width) solid var(--color-border); }
.tab-bar a { display: grid; justify-items: center; gap: 2px; min-width: 64px; padding: var(--space-1) 0; color: var(--color-text-muted); text-decoration: none; font-size: var(--text-xs); font-weight: var(--weight-strong); }
.tab-bar a.is-active { color: var(--color-accent-ink); }
.tab-bar .icon { width: 24px; height: 24px; }
.tab-bar-float { margin: 0 var(--space-4) var(--space-4); padding: var(--space-2); border: var(--border-width) solid var(--color-border); border-radius: var(--radius-pill); box-shadow: var(--shadow-md); }
.tab-bar-float a { min-width: 0; flex: 1; grid-auto-flow: column; align-items: center; gap: var(--space-2); padding: var(--space-3) 0; border-radius: var(--radius-pill); }
.tab-bar-float a span { display: none; }
.tab-bar-float a.is-active { background: var(--color-accent); color: var(--color-accent-text); }
.tab-bar-float a.is-active span { display: inline; }`,
  examples: [
    ['Standard', `<nav class="tab-bar">
  <a class="is-active" href="#">{{i:house}}<span>Home</span></a>
  <a href="#">{{i:calendar-dots}}<span>Book</span></a>
  <a href="#">{{i:users}}<span>Play</span></a>
  <a href="#">{{i:user}}<span>Profile</span></a>
</nav>`],
    ['Floating', `<nav class="tab-bar tab-bar-float">
  <a class="is-active" href="#">{{i:house}}<span>Home</span></a>
  <a href="#">{{i:calendar-dots}}<span>Book</span></a>
  <a href="#">{{i:users}}<span>Play</span></a>
  <a href="#">{{i:user}}<span>Profile</span></a>
</nav>`],
  ],
});

add({
  id: 'sidebar', name: 'Sidebar', category: 'Navigation', frame: [960, 640], bleed: true,
  description: 'Desktop navigation: brand, grouped links with icons and counts, and the signed-in person.',
  css: `.app-shell { display: grid; grid-template-columns: 248px 1fr; min-height: 600px; }
.sidebar { display: flex; flex-direction: column; gap: var(--space-5); padding: var(--space-5) var(--space-4); background: var(--color-surface); border-right: var(--border-width) solid var(--color-border); }
.sidebar-brand { display: flex; align-items: center; gap: var(--space-2); padding: 0 var(--space-2); font-family: var(--font-display); font-size: var(--text-lg); font-weight: var(--weight-display); letter-spacing: var(--tracking-display); text-transform: var(--case-display); }
.sidebar-brand .icon { color: var(--color-accent-ink); }
.sidebar-group { display: grid; gap: 2px; }
.sidebar-label { padding: 0 var(--space-3) var(--space-2); font-family: var(--font-mono); font-size: var(--text-xs); letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-text-muted); }
.sidebar a { display: flex; align-items: center; gap: var(--space-3); min-height: 40px; padding: 0 var(--space-3); border-radius: var(--radius-sm); color: var(--color-text-muted); text-decoration: none; font-weight: var(--weight-strong); font-size: var(--text-sm); }
.sidebar a .icon { width: 18px; height: 18px; }
.sidebar a .count { margin-left: auto; }
.sidebar a.is-active { background: var(--color-accent-soft); color: var(--color-accent-ink); }
.sidebar-foot { margin-top: auto; padding: var(--space-3) var(--space-2) 0; border-top: var(--border-width) solid var(--color-border); }
.app-main { padding: var(--space-6) var(--space-7); display: grid; align-content: start; gap: var(--space-5); }`,
  examples: [
    ['Sidebar', `<div class="app-shell">
  <aside class="sidebar">
    <div class="sidebar-brand">{{i:record}} Courtside</div>
    <nav class="sidebar-group">
      <a class="is-active" href="#">{{i:house}} Home</a>
      <a href="#">{{i:calendar-dots}} Bookings <span class="count">2</span></a>
      <a href="#">{{i:users}} Find players</a>
      <a href="#">{{i:trophy}} League</a>
    </nav>
    <nav class="sidebar-group">
      <span class="sidebar-label">Club</span>
      <a href="#">{{i:megaphone}} News</a>
      <a href="#">{{i:gear}} Settings</a>
    </nav>
    <div class="sidebar-foot person"><span class="avatar"><img src="../art/demo/alex.svg" alt=""></span><span><span class="person-name">Alex Morgan</span><br><span class="person-meta">Member since 2023</span></span></div>
  </aside>
  <main class="app-main">
    <header class="page-head"><span class="page-eyebrow">Saturday 6 December</span><h1 class="page-title">Good morning, Alex</h1></header>
    <div class="stats"><div class="stat"><span class="stat-label">This week</span><span class="stat-value">2 games</span></div><div class="stat"><span class="stat-label">Level</span><span class="stat-value">4.2</span></div></div>
  </main>
</div>`],
  ],
  needs: ['avatar', 'badge', 'section-header', 'stat'],
});

add({
  id: 'sheet', name: 'Bottom sheet', category: 'Overlays', frame: [390, 700], bleed: true,
  description: 'A sheet over a dimmed screen, with a handle, a title, options and actions.',
  css: `.sheet-screen { position: relative; min-height: 700px; background: var(--color-bg); }
.sheet-backdrop { position: absolute; inset: 0; background: color-mix(in srgb, var(--color-text) 45%, transparent); }
.sheet { position: absolute; left: 0; right: 0; bottom: 0; display: grid; gap: var(--space-4); padding: var(--space-3) var(--space-5) var(--space-6); background: var(--color-surface); border-radius: var(--radius-lg) var(--radius-lg) 0 0; box-shadow: var(--shadow-md); }
.sheet-handle { justify-self: center; width: 40px; height: 5px; border-radius: var(--radius-pill); background: var(--color-border); }
.sheet-title { font-family: var(--font-display); font-size: var(--text-xl); font-weight: var(--weight-display); letter-spacing: var(--tracking-display); text-transform: var(--case-display); }
.sheet-text { color: var(--color-text-muted); font-size: var(--text-sm); margin-top: calc(var(--space-3) * -1); }
.sheet-actions { display: grid; gap: var(--space-2); }`,
  examples: [
    ['Bottom sheet', `<div class="sheet-screen">
  <div class="sheet-backdrop"></div>
  <div class="sheet">
    <span class="sheet-handle"></span>
    <h2 class="sheet-title">Join this game?</h2>
    <p class="sheet-text">Thursday 19:00 · Court 3 · Level 3.5 to 4.0</p>
    <div class="summary"><div class="summary-row"><span>Your share</span><span>£8.00</span></div><div class="summary-row summary-total"><span>You pay</span><span>£8.50</span></div></div>
    <div class="sheet-actions"><button class="btn btn-primary btn-lg btn-block">Join and pay</button><button class="btn btn-ghost btn-block">Not now</button></div>
  </div>
</div>`],
  ],
  needs: ['button', 'summary'],
});

add({
  id: 'calendar', name: 'Dates and times', category: 'Forms', frame: [420, 720],
  description: 'A week strip of days, and a grid of time slots that are free, chosen or taken.',
  css: `.day-strip { display: grid; grid-template-columns: repeat(7, 1fr); gap: var(--space-1); }
.day { display: grid; justify-items: center; gap: 2px; padding: var(--space-2) 0; border-radius: var(--radius-md); color: var(--color-text-muted); font-size: var(--text-xs); }
.day b { font-family: var(--font-display); font-size: var(--text-lg); font-weight: var(--weight-display); color: var(--color-text); font-variant-numeric: tabular-nums; }
.day.is-active { background: var(--color-accent); color: var(--color-accent-text); }
.day.is-active b { color: inherit; }
.day.has-dot::after { content: ""; width: 5px; height: 5px; border-radius: 50%; background: var(--color-accent); }
.day.is-active.has-dot::after { background: var(--color-accent-text); }
.slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-2); }
.slot { display: grid; gap: 2px; padding: var(--space-3); border: var(--border-width) solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-surface); text-align: left; }
.slot b { font-family: var(--font-mono); font-variant-numeric: tabular-nums; font-size: var(--text-md); }
.slot span { font-size: var(--text-xs); color: var(--color-text-muted); }
.slot.is-active { border-color: var(--color-accent); background: var(--color-accent-soft); box-shadow: inset 0 0 0 1px var(--color-accent); }
.slot.is-taken { background: var(--color-surface-2); border-style: dashed; color: var(--color-text-muted); }
.slot.is-taken b { text-decoration: line-through; font-weight: var(--weight-body); }`,
  examples: [
    ['Week strip', `<div class="day-strip">
  <span class="day">Mon<b>1</b></span><span class="day has-dot">Tue<b>2</b></span><span class="day">Wed<b>3</b></span><span class="day is-active has-dot">Thu<b>4</b></span><span class="day">Fri<b>5</b></span><span class="day">Sat<b>6</b></span><span class="day">Sun<b>7</b></span>
</div>`],
    ['Time slots', `<div class="slots">
  <button class="slot"><b>17:00</b><span>£28</span></button>
  <button class="slot is-taken"><b>18:30</b><span>Taken</span></button>
  <button class="slot is-active"><b>19:00</b><span>£32</span></button>
  <button class="slot"><b>20:30</b><span>£32</span></button>
  <button class="slot is-taken"><b>21:00</b><span>Taken</span></button>
  <button class="slot"><b>22:00</b><span>£24</span></button>
</div>`],
  ],
});

add({
  id: 'chart', name: 'Charts', category: 'Display', frame: [420, 760],
  description: 'A bar chart, a line chart with an area and a sparkline, drawn as inline SVG that takes the chart colours.',
  css: `.chart { display: grid; gap: var(--space-3); padding: var(--space-5); background: var(--color-surface); border: var(--border-width) solid var(--color-border); border-radius: var(--radius-lg); }
.chart-head { display: flex; justify-content: space-between; align-items: baseline; }
.chart-title { font-weight: var(--weight-strong); }
.chart-total { font-family: var(--font-mono); font-size: var(--text-sm); color: var(--color-text-muted); }
.chart svg { width: 100%; height: auto; overflow: visible; }
.chart-bar { fill: color-mix(in srgb, var(--color-chart-1) 35%, var(--color-surface-2)); }
.chart-bar.is-active { fill: var(--color-chart-1); }
.chart-grid { stroke: var(--color-border); stroke-width: 1; }
.chart-axis { fill: var(--color-text-muted); font-family: var(--font-mono); font-size: 10px; }
.chart-line { fill: none; stroke: var(--color-chart-1); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.chart-area { fill: color-mix(in srgb, var(--color-chart-1) 16%, transparent); }
.chart-point { fill: var(--color-surface); stroke: var(--color-chart-1); stroke-width: 2.5; }
.spark { display: flex; align-items: center; gap: var(--space-3); }
.spark svg { width: 96px; height: 32px; }`,
  examples: [
    ['Bar chart', `<div class="chart">
  <div class="chart-head"><span class="chart-title">Games per week</span><span class="chart-total">Total 21</span></div>
  <svg viewBox="0 0 320 140"><line class="chart-grid" x1="0" y1="120" x2="320" y2="120"/><line class="chart-grid" x1="0" y1="70" x2="320" y2="70"/><line class="chart-grid" x1="0" y1="20" x2="320" y2="20"/>
    <rect class="chart-bar" x="8" y="70" width="28" height="50" rx="4"/><rect class="chart-bar" x="54" y="45" width="28" height="75" rx="4"/><rect class="chart-bar" x="100" y="95" width="28" height="25" rx="4"/><rect class="chart-bar" x="146" y="58" width="28" height="62" rx="4"/><rect class="chart-bar" x="192" y="70" width="28" height="50" rx="4"/><rect class="chart-bar" x="238" y="33" width="28" height="87" rx="4"/><rect class="chart-bar is-active" x="284" y="20" width="28" height="100" rx="4"/>
    <text class="chart-axis" x="22" y="136" text-anchor="middle">W1</text><text class="chart-axis" x="68" y="136" text-anchor="middle">W2</text><text class="chart-axis" x="114" y="136" text-anchor="middle">W3</text><text class="chart-axis" x="160" y="136" text-anchor="middle">W4</text><text class="chart-axis" x="206" y="136" text-anchor="middle">W5</text><text class="chart-axis" x="252" y="136" text-anchor="middle">W6</text><text class="chart-axis" x="298" y="136" text-anchor="middle">W7</text>
  </svg>
</div>`],
    ['Line chart', `<div class="chart">
  <div class="chart-head"><span class="chart-title">Level</span><span class="chart-total">3.6 → 4.2</span></div>
  <svg viewBox="0 0 320 120"><line class="chart-grid" x1="0" y1="100" x2="320" y2="100"/><line class="chart-grid" x1="0" y1="50" x2="320" y2="50"/>
    <path class="chart-area" d="M0 88 L53 80 L107 84 L160 62 L213 55 L267 40 L320 22 L320 100 L0 100 Z"/>
    <path class="chart-line" d="M0 88 L53 80 L107 84 L160 62 L213 55 L267 40 L320 22"/>
    <circle class="chart-point" cx="320" cy="22" r="5"/>
  </svg>
</div>`],
    ['Sparkline', `<div class="spark"><svg viewBox="0 0 96 32"><path class="chart-line" d="M2 26 L16 22 L30 24 L44 15 L58 17 L72 9 L94 5"/></svg><span class="stat-delta stat-up">{{i:arrow-up-right}} 0.6</span></div>`],
  ],
  needs: ['stat'],
});

// ---------- write ----------
const byId = Object.fromEntries(C.map((c) => [c.id, c]));
fs.mkdirSync(path.join(ROOT, 'registry/components'), { recursive: true });
for (const c of C) {
  // Components this one's examples lean on: their CSS is included under its own marker, so the
  // page renders, and the component command tells agents to copy those too.
  const deps = (c.needs || []).map((id) => byId[id]);
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${c.name} · Registry</title>
  <link rel="stylesheet" href="../../styles/base.css">
  <link rel="stylesheet" href="../../styles/swiss/tokens.css">
  <style>
/* ---- component: ${c.id} ---- */
${c.css}
/* ---- end ---- */
${deps.map((d) => `\n/* ---- uses: ${d.id} (copy from registry/components/${d.id}.html) ---- */\n${d.css}\n/* ---- end ---- */`).join('\n')}

/* Registry page layout only: don't copy. */
${DEMO}
  </style>
</head>
<body class="reg${c.bleed ? ' reg-bleed' : ''}">
${c.examples.map(([label, ex]) => `<section class="reg-item">
<p class="reg-label">${label}</p>
<!-- example -->
${x(ex)}
<!-- /example -->
</section>`).join('\n')}
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT, 'registry/components', `${c.id}.html`), html);
}
fs.writeFileSync(
  path.join(ROOT, 'registry/index.json'),
  JSON.stringify({ components: C.map((c) => ({ id: c.id, name: c.name, category: c.category, description: c.description, frame: { width: c.frame[0], height: c.frame[1] }, uses: c.needs || [] })) }, null, 2) + '\n',
);
console.log(`Wrote ${C.length} components.`);
