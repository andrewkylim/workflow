# Tally × Supper Table

Tally's ledger with the family's faces. Every layout, rule and component is Tally's: the receipt, the dotted leaders, the mono caps, one row per thing to buy. Two things come from Supper Table: its colours (beetroot accent on cream, from this style's tokens) and its portraits. Wherever Tally prints a cook's or a ticker's initial, this style shows that person's face: a 24px Supper Table portrait in a square 1px beetroot frame, on the week's cook column, the who's-on-it boxes, ticked list rows and the household panel. Everyone is the four faces overlapped at 16px; Isla with Callum is Isla's face with a small Callum at its corner.

**Remix of:** `tally` (layout) and `supper-table` (colour and portraits).

**Signature:** Tally's running tally, plus the faces in the ledger: a receipt that says who.

**Icons:** Phosphor, thin weight (`npm run icon -- <name> --weight thin --size 20`).

**Imagery:** the Supper Table portraits only, linked from `../assets/supper-table/person-<name>.svg` (nadia, callum, isla, theo). No food photos, no illustration.

Tally's rules follow, adapted: the accent is beetroot, and a cook or ticker is a face.

---

Exact, thrifty and calm: the week's food set like a good till receipt, every quantity summed and every row showing its working.

**Why:** serves `one-row-per-thing-to-buy` and `list-shows-the-family`. The market's lists repeat items per recipe (`duplicate-items-not-merged`), print recipe text instead of what to pick up (`list-shows-recipe-text-not-buy-amounts`) and sync in silence (`shared-list-shows-no-one`), all wrapped in food photos on white. Tally drops the photos and lets the numbers, rules and faces carry the screen: one merged row per thing to buy, its dinners beneath, and a dated line for every tick.

**The running tally:** a receipt-style total block in mono caps with dotted leaders sits at the top of every screen, torn along its bottom edge: on the week "7 NIGHTS ........ 6 DINNERS · 1 OFF / 23 ITEMS ........ 17 TO BUY · 6 AT HOME", on the list a row of tally marks and "4 OF 17 IN THE BASKET", in cook mode "STEP 3 OF 6 ........ 35 MIN". The zigzag edge (CSS only) also bounds the shopping-list receipt.

**Colour from:** Supper Table's `supper-palette` and `supper-table-3bcf6d82` on its mood board: beetroot on cream linen, as in this style's tokens.

## Layout

- A ledger, not cards. Rows separated by hairline or dotted rules; a solid 1px rule in `--color-text` opens each table or section.
- Columns line up: day on the left, the thing in the middle, numbers right-aligned in mono. Dotted leaders join a name to its number.
- Phone: page header (mono caps title, dates in mono, the sharing line), the tally, then the ledger or receipt. Primary action and tab bar fixed at the bottom.
- Everything the person needs to check the sum is on the row (what it's for, the recipe amount, who ticked it). Nothing hides behind a tap that a receipt would print.

## Type

- **Display and mono:** Spline Sans Mono (`tally-type-spline`): titles in caps, quantities, totals, minutes, timestamps, aisle headers, buttons. Bold for the number that matters.
- **Body:** Atkinson Hyperlegible (`tally-type-atkinson`): item names, dinner names and cook steps, the words read in a bright aisle or at the hob. Item and dinner names at `--text-lg` (18px); the cook step at 30px phone, 36px desktop.
- Small text (`--text-xs`) only for the working: "Mon fajitas · Wed dal", "you need 2½", sync entries.

## Colour

- Brown-paper `--color-bg`, receipt-paper `--color-surface` for the tally, the receipt and panels.
- Beetroot `--color-accent` only for: the primary button, tick boxes and ticked fills, the counts that are going down ("17 to buy", "4 of 17"), the active tab rule, the current step. One accent, no second colour.
- Muted ink for the working; ticked rows go muted and struck through in place.
- No shadows anywhere (`--shadow-*` are `none`). Radii 2 to 4px.

## Components

- **Running tally** (Signature; `shared-list-shows-no-one`, `duplicate-items-not-merged`): receipt block with dotted leaders and a torn bottom edge, top of every screen.
  ```html
  <div class="tally">
    <p class="t-line"><span>7 nights</span><i></i><b>6 dinners · 1 off</b></p>
    <p class="t-line"><span>23 items</span><i></i><b><span class="acc">17 to buy</span> · 6 at home</b></p>
  </div>
  ```
  ```css
  .tally { position: relative; margin: 0 0 var(--space-3); padding: var(--space-3) var(--space-4) var(--space-2);
    background: var(--color-surface); border-top: var(--border-width) solid var(--color-border);
    font: 500 var(--text-sm)/1.7 var(--font-mono); text-transform: uppercase; letter-spacing: 0.04em; }
  .tally::after { content: ""; position: absolute; left: 0; right: 0; top: 100%; height: 7px;
    background: conic-gradient(from -45deg at 50% 100%, var(--color-surface) 90deg, transparent 0) 0 0 / 14px 7px repeat-x; }
  .t-line { display: flex; align-items: baseline; gap: var(--space-2); }
  .t-line i { flex: 1 1 auto; min-width: var(--space-4); border-bottom: 2px dotted var(--color-border); transform: translateY(-0.3em); }
  .t-line b { font-weight: 700; }
  .t-line .acc { color: var(--color-accent-ink); }
  ```
- **Primary button** (`checkout-before-the-first-meal`): full width on phone, square-cut (`--radius-sm`), beetroot, mono caps, the label states the count it acts on ("Make the shopping list (23 items)"), arrow at the right. Never a pill.
  ```html
  <button class="primary"><span>Make the shopping list (23 items)</span><!-- arrow-right, thin --></button>
  ```
  ```css
  .primary { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); width: 100%; min-height: 56px;
    padding: 0 var(--space-4); border-radius: var(--radius-sm); background: var(--color-accent); color: var(--color-accent-text);
    font: 600 var(--text-sm)/1.2 var(--font-mono); text-transform: uppercase; letter-spacing: 0.05em; text-align: left; }
  ```
- **Secondary button**: outlined in ink, mono caps, 40px tall ("Send list", "Add item", "Back").
  ```css
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2); min-height: 40px; padding: 0 var(--space-3);
    border: var(--border-width) solid var(--color-text); border-radius: var(--radius-sm); background: var(--color-surface);
    font: 600 var(--text-xs)/1 var(--font-mono); text-transform: uppercase; letter-spacing: 0.06em; }
  ```
- **Navigation**: phone, a four-cell tab bar (Week, List, Dinners, Family) divided by hairlines, thin icons over mono caps labels, the active cell marked by a 3px beetroot rule along its top. Desktop, a 56px top bar on the surface: tally-mark logo and "WHOSE NIGHT", links in mono caps (This week, Shopping list, Dinners, Family, Settings) with a 3px beetroot underline on the active one, the household's faces at the right.
  ```css
  .tabs { position: fixed; left: 0; right: 0; bottom: 0; display: grid; grid-template-columns: repeat(4, 1fr);
    background: var(--color-surface); border-top: var(--border-width) solid var(--color-text); }
  .tabs a { display: grid; justify-items: center; gap: 2px; padding: var(--space-2) 0 var(--space-3); border-left: var(--border-width) solid var(--color-border);
    font: 500 var(--text-xs)/1 var(--font-mono); text-transform: uppercase; color: var(--color-text-muted); text-decoration: none; }
  .tabs a[aria-current] { color: var(--color-text); box-shadow: inset 0 3px 0 var(--color-accent); }
  ```
- **Cook box** (`no-cook-or-headcount-per-night`): the person's face in a square beetroot-ruled box, the cook on a night and the ticker on a list row. Everyone is four overlapped 16px faces; Isla with Callum is Isla with a 14px Callum at the bottom-right corner.
  ```html
  <span class="who"><img src="../assets/supper-table/person-nadia.svg" alt="Nadia"></span>
  <span class="who all" aria-label="Everyone"><img src="…nadia.svg" alt="Nadia"><img src="…callum.svg" alt="Callum"><img src="…isla.svg" alt="Isla"><img src="…theo.svg" alt="Theo"></span>
  <span class="who" aria-label="Isla, Callum helps"><img src="…isla.svg" alt="Isla"><img class="helper" src="…callum.svg" alt="Callum"></span>
  ```
  ```css
  .who { position: relative; display: inline-flex; align-items: center; justify-content: center; flex: none; min-width: 28px; height: 28px; padding: 1px;
    border: 1px solid var(--color-accent); border-radius: 0; background: var(--color-surface); }
  .who img, .tick img { width: 24px; height: 24px; border-radius: 50%; background: var(--color-accent-soft); }
  .who.all { padding: 0 3px; }
  .who.all img { width: 16px; height: 16px; box-shadow: 0 0 0 1px var(--color-surface); }
  .who.all img + img { margin-left: -5px; }
  .who img.helper { position: absolute; right: -6px; bottom: -5px; width: 14px; height: 14px; border: 1px solid var(--color-accent); }
  ```
- **Night row** (`week-as-day-rows-full-names`, `effort-missing-from-the-plan`, `leftovers-and-prep-on-the-calendar`): a ledger line. Day in mono caps; dinner name in full (wraps, never truncates) at `--text-lg`; beneath it "cook · headcount · note" in small text with the note in ink; at the right the cook box with minutes under it. Desktop splits the same row into columns: day | dinner + note | min | cook | eating | on list (items the dinner adds), with a totals row at the foot carrying the split and the merge ("20 → 17").
  ```html
  <li class="night"><div class="c-day"><b>Tue</b>8</div>
    <div class="c-dish"><p class="name">Turkey meatballs and spaghetti</p>
      <p class="meta">Callum · 4 eating · <span class="note">Cook double: 2 for Wednesday lunch</span></p></div>
    <div class="c-cook"><span class="who"><img src="../assets/supper-table/person-callum.svg" alt="Callum"></span></div><div class="c-min">40</div></li>
  ```
  ```css
  .night { display: grid; grid-template-columns: 40px 1fr 44px; column-gap: var(--space-2); padding: 6px 0; border-bottom: var(--border-width) solid var(--color-border); }
  .c-day { font: 500 var(--text-xs)/1.3 var(--font-mono); text-transform: uppercase; }
  .c-day b { display: block; font-size: var(--text-sm); }
  .c-dish .name { font: var(--weight-strong) var(--text-lg)/1.18 var(--font-body); }
  .c-dish .meta { font-size: var(--text-sm); color: var(--color-text-muted); }
  .c-dish .note { color: var(--color-text); }
  .c-cook, .c-min { grid-column: 3; grid-row: 1; text-align: right; }
  .c-min { margin-top: 32px; font: 600 var(--text-xs)/1.2 var(--font-mono); }
  .c-min::after { content: " min"; }
  ```
- **Night off**: a dashed ledger line through the row with the words centred in mono caps: "— AT GRANDMA RUTH'S · NIGHT OFF · NOTHING TO BUY —". It is a line with a reason, not a gap.
  ```css
  .c-off { grid-column: 2 / -1; display: flex; align-items: center; gap: var(--space-2); font: var(--text-xs)/1.3 var(--font-mono); text-transform: uppercase; color: var(--color-text-muted); }
  .c-off::before, .c-off::after { content: ""; flex: 1 1 var(--space-3); border-top: var(--border-width) dashed var(--color-text-muted); }
  ```
- **Split summary** (`every-night-has-a-cook`): phone, a third line inside the week's tally under a dotted rule, "SPLIT Nadia 2 nights · Callum 2 · …"; desktop, the totals row of the ledger.
- **Sync entry** (`shared-list-shows-no-one`, `family-sharing-is-the-paid-feature`): every edit or tick is a dated receipt line in mono: time in ink, beetroot tick, then the sentence. The desktop list keeps the last four as a log.
  ```html
  <p class="entry"><time>09:10</time><span class="ok">✓</span><span>Callum ticked turkey mince · just now</span></p>
  ```
  ```css
  .entry { display: flex; gap: var(--space-2); align-items: baseline; font: var(--text-xs)/1.5 var(--font-mono); color: var(--color-text-muted); }
  .entry time { color: var(--color-text); font-weight: 600; }
  .entry .ok { color: var(--color-accent-ink); }
  ```
- **Tally marks** (list progress): one stroke per thing to buy, grouped in fives, ticked ones beetroot and taller. Sits in the list's tally above "4 OF 17 IN THE BASKET".
  ```css
  .marks { display: flex; gap: 5px; align-items: flex-end; height: 22px; }
  .marks span { width: 2px; height: 18px; background: var(--color-border); }
  .marks span.on { height: 22px; background: var(--color-accent); }
  .marks span:nth-child(5n) { margin-right: 6px; }
  ```
- **Receipt** (the list's body): surface paper torn at top and bottom (two conic-gradient edges).
  ```css
  .receipt { position: relative; background: var(--color-surface); padding: var(--space-2) var(--space-4) var(--space-4); margin: 7px 0; }
  .receipt::before, .receipt::after { content: ""; position: absolute; left: 0; right: 0; height: 7px; }
  .receipt::before { bottom: 100%; background: conic-gradient(from 135deg at 50% 0, var(--color-surface) 90deg, transparent 0) 0 0 / 14px 7px repeat-x; }
  .receipt::after { top: 100%; background: conic-gradient(from -45deg at 50% 100%, var(--color-surface) 90deg, transparent 0) 0 0 / 14px 7px repeat-x; }
  ```
- **Aisle header** (`list-grouped-by-aisle`): mono caps, dotted leader to the count ("PRODUCE ........ 7 ITEMS · 1 IN BASKET"), a solid ink rule under it.
  ```css
  .aisle { display: flex; align-items: baseline; gap: var(--space-2); padding-bottom: var(--space-1); border-bottom: var(--border-width) solid var(--color-text);
    font: 600 var(--text-xs)/1.4 var(--font-mono); text-transform: uppercase; letter-spacing: 0.08em; }
  ```
- **List row** (`duplicate-items-not-merged`, `list-shows-recipe-text-not-buy-amounts`, `item-names-its-meal`, `ticked-items-stay-in-place`): tick box on the left (the whole row is the target, at least 56px tall); item name in Atkinson, dotted leader, the shop quantity bold in mono at the right; beneath, the dinners it's for (a dotted-underlined link to the recipe) and the recipe amount right-aligned in muted mono. Ticked: the box shows the ticker's face in a 1px beetroot frame, the name and quantity strike through, the row stays where it is.
  ```html
  <li class="item"><span class="tick"></span><div>
    <p class="it-line"><span class="it-name">Onions</span><i class="lead"></i><b class="qty">3</b></p>
    <p class="it-sub"><a class="for" href="#">Mon fajitas · Wed dal · Sun soup</a><span class="need">you need 2½</span></p></div></li>
  <li class="item done"><span class="tick">N</span>…</li>
  ```
  ```css
  .item { display: grid; grid-template-columns: 28px 1fr; column-gap: var(--space-3); padding: var(--space-2) 0; min-height: 56px; border-bottom: var(--border-width) dotted var(--color-border); }
  .tick { width: 26px; height: 26px; display: grid; place-items: center; border: var(--border-width) solid var(--color-accent); border-radius: var(--radius-sm);
    font: 700 var(--text-xs)/1 var(--font-mono); color: var(--color-accent-text); }
  .done .tick { background: var(--color-accent); }
  .it-line { display: flex; align-items: baseline; gap: var(--space-2); }
  .it-line .lead { flex: 1; border-bottom: 2px dotted var(--color-border); }
  .it-name { font: var(--text-lg)/1.25 var(--font-body); }
  .qty { font: 700 var(--text-md)/1.25 var(--font-mono); }
  .it-sub { display: flex; justify-content: space-between; font-size: var(--text-xs); color: var(--color-text-muted); }
  .it-sub .need { font-family: var(--font-mono); }
  .done .it-name, .done .qty { text-decoration: line-through; color: var(--color-text-muted); }
  ```
- **At home row** (`cupboard-items-left-to-the-user`): the last line of the receipt under a solid rule: a dashed empty box, "AT HOME (6)" in mono caps, the six staples in small text, a caret to open it.
- **Cook step** (`step-text-is-the-biggest-thing`, `step-amounts-away-from-step`): "Now" in small beetroot mono, the step in Atkinson bold at 30px (36px desktop), then a mini-receipt of that step's ingredients for 4: amounts bold mono, right-aligned in a 64px column, the ingredient beside it.
  ```html
  <p class="step-no">Now</p>
  <p class="step-text">Toss the chicken with the spices and oil, …</p>
  <div class="mini"><p class="mini-head"><span>This step</span><span>For 4</span></p>
    <ul><li><span class="amt">800 g</span><span class="ing">chicken thighs</span></li></ul></div>
  ```
  ```css
  .step-text { font: var(--weight-strong) 1.875rem/1.25 var(--font-body); }
  .mini { border-top: var(--border-width) solid var(--color-text); }
  .mini li { display: grid; grid-template-columns: 64px 1fr; gap: var(--space-3); border-bottom: var(--border-width) dotted var(--color-border); }
  .mini .amt { font: 700 var(--text-md)/1.3 var(--font-mono); text-align: right; }
  ```
- **Timer chip** (`hands-free-claimed-not-shown`): a boxed mono chip in square brackets, "[ ⏱ 20 min ]", inside the step it belongs to.
  ```css
  .timer { display: inline-flex; align-items: center; gap: 6px; padding: 4px var(--space-2); border: var(--border-width) solid var(--color-text);
    border-radius: var(--radius-sm); font: 600 var(--text-sm)/1 var(--font-mono); background: var(--color-surface); }
  .timer::before { content: "["; color: var(--color-accent-ink); } .timer::after { content: "]"; color: var(--color-accent-ink); }
  ```
- **Next button** (`step-text-is-the-biggest-thing`, `hands-free-claimed-not-shown`): fixed in the bottom third on phone, 68px tall, beetroot, beside a 96px outlined "Back"; under them one mono line: the "Say 'next'" switch (labelled), "All ingredients", "Screen stays on".
- **Listing header** (`easy-simple-effortless-headlines`, `premium-badges-on-everyday-actions`): the icon is a torn receipt with four tally strokes and an beetroot cross-stroke on an beetroot tile (inline SVG); name in mono caps, subtitle in Atkinson, "Food & Drink · Free" in mono, a square "Get". Then a tally ("7 NIGHTS ... 1 COOK EACH"), the three lines numbered 01 to 03, and the price stated once in mono.

## Imagery

Supper Table's portraits of Nadia, Callum, Isla and Theo, only inside cook boxes and tick boxes, never larger than 24px. No food photos, no illustration. Icons are Phosphor thin, plus the inline SVG app icon and the tally-mark logo.

## Desktop

A 56px top bar, then a wide ledger or receipt in the centre and a narrow right column (300 to 360px) of panels opened by an ink rule: the household with dislikes, next week's shop, sharing (week); this week's dinners as boxed chips, who's shopping and a sync log (list). The list's receipt runs in two columns (Produce and At home; then Meat & fish, Dairy, Bakery, Tins & dry). Cook mode takes three columns: the method as a numbered receipt with step 3 highlighted, the step itself, and the full ingredient checklist.

## Avoid

Photos, illustration, portraits outside a cook or tick box, shadows, rounded pill buttons, more than one accent colour, cards floating on cards, calories, truncated names, a second accent for "done" (ticks are beetroot too).
