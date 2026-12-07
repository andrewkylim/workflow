# The Pass

Brisk, punchy and backstage: a home kitchen run like a restaurant line, where every dinner is a printed ticket on a steel rail under the heat lamp.

**Why:** serves `step-is-the-screen` first and `every-night-has-a-cook` second. The market is white screens and food photos with a red or green accent (`food-reds-greens-and-family-blue`, `photo-first-recipe-cards`) and no planner says who cooks or how many eat (`no-cook-or-headcount-per-night`). A professional kitchen already solves both: each ticket names the covers, the station and the fire time, and the pass calls one thing at a time, which is what cook mode needs (`step-text-is-the-biggest-thing`).

**Signature:** the ticket on the rail. Every dinner is a light paper ticket with a zigzag tear at the bottom, a printer-mono header ("TUE 8 · 4 COVERS", "FIRE 5:50"), the dinner in tall Antonio caps and "CHEF: CALLUM", clipped to a steel rail bar. A ticket appears on every screen: seven on the week, the order sheet on the list, the called ticket in cook mode, and the "What it does" ticket on the store listing.

**Borrowed from:** restaurant kitchen ticket rails: order tickets clipped to a steel rail, covers, fire times, a chef on each station, the pass where plates are called and "86" for what's off.

**Icons:** Phosphor, bold weight: heavy strokes read on dark steel at arm's length and match the punch of condensed caps.

**Colour from:** `pass-palette`, steel in the dark under a heat lamp. The background is the steel (#16181b), the accent is the lamp's amber glow (#c7b56b), the tickets are paper (#f2efe6) and the one red (#e2553a) is the chef's pen, used only for "86"/night off stamps and note markers.

## Layout

- Phone: the rail is a steel upright down the left edge; tickets hang off it in one column, each with a stub (day, covers, fire time) and a body (dinner, chef line, note). All seven fit one phone screen above the fixed primary button and station bar.
- Fire times: every dinner is eaten at 6:30, so the fire time is 6:30 minus the dinner's minutes (Mon 35 min → Fire 5:55, Tue 5:50, Wed and Thu 6:00, Fri 5:45, Sun 5:40). Saturday reads "No fire".
- Paper sits on steel: tickets and sheets are `--color-text` backgrounds with `--color-bg` ink; everything around them is dark.
- Hard edges. Radii are 0 to 2px; no soft shadows. Dashed hairlines divide ticket sections like a printer's perforation.
- Primary actions are full-width amber bars along the bottom: "the pass".

## Type

- Display: **Antonio** 700, uppercase (`pass-type-antonio`): ticket headers, dinner names, the called step, big numbers.
- Body: **Barlow** (`pass-type-barlow`): item names, notes on the week, panel text.
- Mono: **Sometype Mono** (`pass-type-sometype`): every printed ticket line: covers, fire times, chef, quantities, sync log. Uppercase with 0.04em tracking for labels.
- Nothing under 12px (`--text-xs`), on paper or on steel.

## Colour

- `--color-bg` steel, `--color-surface` and `--color-surface-2` for panels and rail metal.
- `--color-text` is both the text on steel and the ticket paper. Ink on paper is `--color-bg`; secondary ink is `color-mix(in srgb, var(--color-bg) 72%, var(--color-text))`.
- `--color-accent` amber is the heat lamp: primary bars, the timer, counts, the current station. Never use amber as text on paper.
- `--color-negative` red only for stamps ("NIGHT OFF · AT GRANDMA RUTH'S") and the note marker "›".
- `--color-positive` sage marks Callum's tag and "screen stays on"; Nadia's tag is amber.

## Components

- **Ticket** (`no-cook-or-headcount-per-night`, `week-as-day-rows-full-names`, `effort-missing-from-the-plan`): stub + body on phone; every ticket carries covers, the chef, "N eating" and minutes; dinner names wrap, never truncate.
  ```html
  <li><article class="ticket">
    <div class="stub"><span class="day">Tue 8</span><span class="mono">4 covers</span><span class="mono">Fire 5:50</span></div>
    <div class="body"><h3 class="tk-dish">Turkey meatballs and spaghetti</h3>
      <p class="tk-line"><b>Chef: Callum</b> · 4 eating · 40 min</p><p class="tk-note">Cook double: 2 for Wednesday lunch</p></div>
  </article></li>
  ```
  ```css
  :root { --zz: 7px; }
  .ticket { position: relative; background: var(--color-text); color: var(--color-bg);
    padding: 6px var(--space-3) calc(4px + var(--zz)); display: grid; grid-template-columns: 66px 1fr; column-gap: 10px;
    mask: linear-gradient(var(--color-text) 0 0) top / 100% calc(100% - var(--zz) + 1px) no-repeat,
      conic-gradient(from -45deg at bottom, transparent, var(--color-text) 1deg 89deg, transparent 90deg) bottom / calc(var(--zz) * 2) var(--zz) repeat-x; }
  .stub { border-right: 1px dashed color-mix(in srgb, var(--color-bg) 45%, transparent); display: flex; flex-direction: column; }
  .stub .day { font: var(--weight-display) var(--text-lg)/1 var(--font-display); text-transform: uppercase; }
  .stub .mono { font: var(--text-xs)/1.25 var(--font-mono); text-transform: uppercase; white-space: nowrap; }
  .tk-dish { font: var(--weight-display) 1.0625rem/1.04 var(--font-display); text-transform: uppercase; }
  .tk-line { font: var(--text-xs)/1.35 var(--font-mono); }
  .tk-line b { font-weight: 700; text-transform: uppercase; }
  .tk-note { font: 500 0.8125rem/1.3 var(--font-body); }
  .tk-note::before { content: "\203A  "; font-weight: 700; color: var(--color-negative); }
  ```
- **The rail** (`week-as-day-rows-full-names`): phone, a steel upright on the left with a clip per ticket; desktop, one steel bar across the top with seven tickets side by side, each clipped at its centre.
  ```html
  <ol class="rail"><li><article class="ticket">…</article></li></ol>
  ```
  ```css
  .rail { position: relative; padding-left: 16px; display: grid; gap: 3px; }
  .rail::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 10px;
    background: linear-gradient(90deg, var(--color-surface-2), var(--color-text-muted) 45%, var(--color-surface-2) 60%, var(--color-border)); }
  .rail li { position: relative; }
  .rail li::before { content: ""; position: absolute; z-index: 2; left: -12px; top: 12px; width: 18px; height: 12px;
    background: var(--color-surface-2); border: 2px solid var(--color-text-muted); border-radius: var(--radius-md); }
  ```
- **Night off** (`leftovers-and-prep-on-the-calendar`): a greyer ticket with a red stamp ("NIGHT OFF · AT GRANDMA RUTH'S") and only "Nothing to buy" under it, so the night reads as planned without saying it twice.
  ```html
  <article class="ticket off"><div class="stub">…<span class="mono">No fire</span></div>
    <div class="body"><span class="stamp">Night off · At Grandma Ruth's</span>
    <p class="tk-line">Nothing to buy</p></div></article>
  ```
  ```css
  .ticket.off { background: color-mix(in srgb, var(--color-text) 86%, var(--color-text-muted)); }
  .stamp { display: inline-block; border: 2px solid var(--color-negative); color: var(--color-negative); padding: 2px var(--space-2);
    font: var(--weight-display) var(--text-sm)/1.1 var(--font-display); text-transform: uppercase; transform: rotate(-3deg); }
  ```
- **Stations board, the split** (`no-cook-or-headcount-per-night`): the brief's split as cells on a steel board, name in mono, count in amber Antonio, the "·" kept between cells.
  ```html
  <div class="stations"><span class="st"><small>Nadia</small><b>2 nights</b></span><span class="st-sep">·</span>
    <span class="st"><small>Callum</small><b>2</b></span><span class="st-sep">·</span> … <span class="st"><b>1 night off</b></span></div>
  ```
  ```css
  .stations { display: flex; align-items: stretch; border: var(--border-width) solid var(--color-border); background: var(--color-surface); }
  .st { flex: 1 1 auto; padding: 3px 6px; display: flex; flex-direction: column; }
  .st small { font: 500 var(--text-xs)/1.3 var(--font-mono); text-transform: uppercase; color: var(--color-text-muted); }
  .st b { font: var(--weight-display) var(--text-md)/1.05 var(--font-display); text-transform: uppercase; color: var(--color-accent); white-space: nowrap; }
  .st-sep { align-self: center; color: var(--color-border); font-weight: 700; }
  ```
- **Printer line, sync and who's on it** (`family-sharing-is-the-paid-feature`, `shared-list-shows-no-one`): the chef tags, then the latest event printed with a time stamp, uppercase mono.
  ```html
  <p class="who"><span class="tag n">N</span><span class="tag c">C</span>Nadia and Callum · synced just now</p>
  <p class="printer"><time>09:10</time><span>Callum ticked turkey mince · just now</span></p>
  ```
  ```css
  .tag { display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: var(--radius-md); font: 700 var(--text-sm)/1 var(--font-mono); }
  .tag.n { background: var(--color-accent); color: var(--color-accent-text); }
  .tag.c { background: var(--color-positive); color: var(--color-bg); }
  .printer { display: flex; gap: var(--space-2); font: 500 var(--text-xs)/1.4 var(--font-mono); text-transform: uppercase; color: var(--color-text-muted); }
  .printer time { color: var(--color-accent); font-weight: 700; }
  ```
- **Order sheet and list row** (`duplicate-items-not-merged`, `list-shows-recipe-text-not-buy-amounts`, `item-names-its-meal`, `ticked-items-stay-in-place`): the list is one long paper ticket under a clipboard clip. Each row prints the shop quantity first in bold mono, like "1x" on a kitchen ticket, then the item in Barlow (the largest text), then the dinners as a mono link and the recipe amount in italics. Ticked rows stay put, strike through and get the ticker's tag stamped at an angle.
  ```html
  <li class="done"><span class="box">…check icon…</span>
    <span class="what"><span class="line1"><span class="qty">750 g</span> <b>Turkey mince</b></span><a class="for" href="#">Tue meatballs</a></span>
    <span class="tag c">C</span></li>
  ```
  ```css
  .aisle li { display: grid; grid-template-columns: 26px 1fr auto; gap: var(--space-2); min-height: 56px; padding: var(--space-2) 0;
    border-bottom: 1px dashed color-mix(in srgb, var(--color-bg) 35%, transparent); }
  .box { width: 24px; height: 24px; border: 2px solid var(--color-bg); display: grid; place-items: center; }
  .done .box { background: var(--color-bg); color: var(--color-text); }
  .qty { font: 700 0.9375rem/1.35 var(--font-mono); margin-right: 4px; }
  .what b { font: 600 1.0625rem/1.3 var(--font-body); }
  .what .for, .what .need { display: block; font: 500 var(--text-xs)/1.35 var(--font-mono); color: color-mix(in srgb, var(--color-bg) 72%, var(--color-text)); text-decoration: none; }
  .done .qty, .done .what b { text-decoration: line-through; color: color-mix(in srgb, var(--color-bg) 55%, var(--color-text)); }
  .aisle .tag { transform: rotate(-6deg); border: 2px solid var(--color-bg); }
  ```
- **Aisle header, the station** (`list-grouped-by-aisle`): a black bar across the paper, "STATION · PRODUCE" in Antonio, the remaining count in amber mono.
  ```html
  <h3 class="station"><span>Station · Produce</span><span class="cnt">6 of 7 left</span></h3>
  ```
  ```css
  .station { display: flex; justify-content: space-between; align-items: baseline; padding: 3px var(--space-2); background: var(--color-bg); color: var(--color-text);
    font: var(--weight-display) var(--text-md)/1.2 var(--font-display); text-transform: uppercase; }
  .station .cnt { font: 500 var(--text-xs)/1 var(--font-mono); color: var(--color-accent); }
  ```
- **At home row** (`cupboard-items-left-to-the-user`): a dashed box at the foot of the sheet, "AT HOME (6)" and "86 from the list", the staples in one mono line.
  ```html
  <div class="home"><p class="hd"><span>At home (6)</span><span class="mono">86 from the list</span></p>
    <p>Olive oil · Rice · Cumin · Chopped tomatoes, 2 tins · Pizza flour · Chicken stock cubes</p></div>
  ```
  ```css
  .home { padding: var(--space-2); border: 2px dashed color-mix(in srgb, var(--color-bg) 45%, transparent); }
  .home .hd { display: flex; justify-content: space-between; font: var(--weight-display) var(--text-md)/1.2 var(--font-display); text-transform: uppercase; }
  .home p:not(.hd) { font: 500 var(--text-xs)/1.45 var(--font-mono); }
  ```
- **The called step** (`step-text-is-the-biggest-thing`, `step-amounts-away-from-step`): the dinner's ticket clipped at the top, "CALLING STEP 3" in amber mono, the step in Antonio caps at 38px on steel (58px on desktop), and the step's amounts printed on a paper strip right under it.
  ```html
  <p class="lbl">Calling step 3</p>
  <p class="say">Toss the chicken with the spices and oil, …</p>
  <div class="ticket uses"><p class="items">800 g chicken thighs · 2 tbsp olive oil · …</p></div>
  ```
  ```css
  .lbl { font: 700 var(--text-xs)/1 var(--font-mono); text-transform: uppercase; letter-spacing: 0.06em; color: var(--color-accent); }
  .say { font: var(--weight-display) 2.375rem/1.08 var(--font-display); text-transform: uppercase; color: var(--color-text); }
  .uses .items { font: 700 var(--text-sm)/1.45 var(--font-mono); }
  ```
- **Timer chip** (`hands-free-claimed-not-shown`): an amber kitchen-timer block, "20:00" big in mono with "20 min" under it, inside the Up next row.
  ```html
  <button class="timer">…timer icon…<b>20:00</b><span>20 min</span></button>
  ```
  ```css
  .timer { display: inline-flex; flex-direction: column; align-items: center; min-width: 84px; padding: var(--space-1) var(--space-2);
    background: var(--color-accent); color: var(--color-accent-text); border-radius: var(--radius-md); }
  .timer b { font: 700 var(--text-lg)/1.1 var(--font-mono); }
  .timer span { font: 700 var(--text-xs)/1.2 var(--font-mono); text-transform: uppercase; }
  ```
- **Primary button, the pass bar** (`step-text-is-the-biggest-thing`): a full-width amber bar, Antonio caps, 72px in cook mode ("Next step"), 50 to 64px elsewhere ("Make the shopping list (23 items)"). Secondary actions are outlined mono buttons; "Say 'next'" carries its switch and an amber outline when on.
  ```html
  <button class="fire">Next step …arrow-right icon…</button>
  <button class="ghost mic" aria-pressed="true">…microphone icon…Say 'next'<span class="switch"></span></button>
  ```
  ```css
  .fire { display: flex; align-items: center; justify-content: center; gap: var(--space-2); width: 100%; min-height: 72px;
    background: var(--color-accent); color: var(--color-accent-text); border-radius: var(--radius-md);
    font: var(--weight-display) var(--text-2xl)/1 var(--font-display); text-transform: uppercase; }
  .ghost { display: inline-flex; align-items: center; gap: var(--space-2); min-height: 44px; padding: 0 10px;
    border: var(--border-width) solid var(--color-border); border-radius: var(--radius-md); font: 700 var(--text-xs)/1 var(--font-mono); text-transform: uppercase; }
  .mic { border-color: var(--color-accent); color: var(--color-accent); }
  ```
- **Navigation** (`family-sharing-is-the-paid-feature`): phone, a station bar of four (Week, List, Dinners, Family) with an amber top rule on the current one; desktop, a 232px station column (This week, Shopping list, Dinners, Family, Settings, numbered 01 to 05) with an amber left edge on the current station. Cook mode drops both for a single "← This week" bar.
  ```html
  <nav class="stationbar"><a href="#" aria-current="page">…receipt icon…Week</a>…</nav>
  ```
  ```css
  .stationbar { position: fixed; left: 0; right: 0; bottom: 0; display: grid; grid-template-columns: repeat(4, 1fr);
    background: var(--color-bg); border-top: var(--border-width) solid var(--color-border); }
  .stationbar a { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 6px 0; color: var(--color-text-muted);
    font: 700 var(--text-xs)/1 var(--font-mono); text-transform: uppercase; text-decoration: none; }
  .stationbar a[aria-current] { color: var(--color-accent); box-shadow: inset 0 3px 0 var(--color-accent); }
  ```
- **Listing header** (`easy-simple-effortless-headlines`, `checkout-before-the-first-meal`, `premium-badges-on-everyday-actions`): the icon is an inline SVG ticket hanging from a steel rail on a steel tile; name in Antonio, the subtitle in Barlow, an amber "GET" block. The three lines and the price are printed on one ticket, "01" to "03" then "PRICE", so the price appears once, plainly.
  ```html
  <svg class="appicon" viewBox="0 0 120 120"><rect class="bg" width="120" height="120" rx="27"/><rect class="steel" x="10" y="24" width="100" height="8"/><polygon class="paper" points="…zigzag…"/></svg>
  ```
  ```css
  .appicon .bg { fill: var(--color-surface); } .appicon .steel { fill: var(--color-text-muted); }
  .appicon .paper { fill: var(--color-text); } .appicon .ink { fill: var(--color-bg); } .appicon .lamp { fill: var(--color-accent); }
  ```

## Imagery

None. Type, tickets and steel do the work: no photos, no illustration, no portraits (people are initials on chef tags, N amber and C sage). Icons are Phosphor bold, pasted inline. The app icon is an inline SVG of a ticket on a rail. `assets/the-pass/` is empty on purpose.

## Desktop

- Station column on the left (232px). The week puts the rail across the top with all seven tickets side by side, like a busy pass, and three panels under it: Stations (the split), The household, Next week's shop with the primary bar and "Free for the whole household".
- The list is a wide order sheet in two columns under a rail of dinner chips (small tickets, Mon to Sun), with a side column for the basket count, Who's shopping and the printer log.
- Cook mode is full screen: the prep list ticket on the left, the called ticket and step centred big, the six steps as tickets on an upright rail on the right (Sent, Called, Waiting).
- The store page: header across, the three framed screenshots in a row, the "What it does" ticket beside them.

## Avoid

Photos, illustration, portraits, emoji. Soft rounded cards, pill shapes, gradients other than the steel rail, drop shadows. Pastels and anything cute. Amber text on paper. Text under 12px. Replacing brief text with kitchen words: kitchen labels sit around the brief's words, never instead of them.
