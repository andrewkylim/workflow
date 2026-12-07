# Fridge Door

Bold, graphic and sunny: the week as a printed planner stuck to the fridge with chunky magnets, readable from the far side of the kitchen.

**Why:** serves `week-in-one-glance` first, then `every-night-has-a-cook`. The market truncates dinner names, buries the week behind a calendar and leads with calories (`week-as-day-rows-full-names`, `effort-missing-from-the-plan`); Fridge Door makes the seven nights the biggest, loudest thing on screen, each with its cook's colour, headcount and minutes.

**Signature:** the magnet week strip. Seven chunky tiles M T W T F S S, each a magnet (2px border in ink, flat offset shadow, filled with that night's cook colour), across the top of every screen. Today lifts off the door with a small black tag ("Today", "Tonight", "Tmrw"). On desktop the strip grows into the planner's column heads (week: one 72px magnet per column carrying the day and date, "MON 7", with no separate letter row), dinner chips (list) or sits above the title (cook). The store listing has it beside Get and inside every screenshot.

**Icons:** Phosphor, fill weight: solid shapes hold up next to heavy Unbounded caps and thick borders; outlines would look faint.

**Colour from:** `fridge-palette` and `fridge-door-50bb4eb0`, the cobalt letter magnets on a sunny cream door. Sunflower and pink come from the same heap of magnets (`fridge-door-51dc690f`).

## Layout

- Phone: a header (title, dates, who's sharing), the magnet strip, then the screen's main object in chunky tiles. Bottom tab bar of four magnet tabs; cook mode is full screen with no tab bar.
- Everything sits on cards with a 2px ink border, 10 to 18px radii and a flat offset shadow (`--shadow-sm`, `--shadow-md`) like a magnet's edge. No hairline-only layouts.
- Stickers break the grid on purpose: the minutes sticker, the tick and the step number are rotated 4 to 10 degrees and overlap a tile's edge. The food emoji never does: on phone it sits inside the band, where nothing can clip it.

## Type

- Display: Unbounded 800 to 900, uppercase, for titles, day names, aisle names, counts and buttons. Day names are always Unbounded caps.
- Body: Lexend 400 and 600. Dinner names and item names are Lexend 600 at 15.5px or more on phone; the cook step is Lexend 600 at 28px.
- Mono (Red Hat Mono) is in the tokens but rarely needed; numbers live in Unbounded stickers instead.

## Colour

- Cream door (`--color-bg`), white tiles (`--color-surface`), ink (`--color-text`) for borders, shadows and aisle headers.
- Cobalt (`--color-accent`) is the only colour for actions: the primary button, Get, Next step, Add item, the tick sticker, the current step.
- Cook colours are data, never actions: Nadia `--color-chart-1` (cobalt), Callum `--color-chart-2` (sunflower), Isla `--color-chart-3` (pink), Everyone a cobalt/sunflower/pink stripe, a night off a pale pink tile with a dashed border. Sunflower also fills quantity and minute stickers.
- No grey: muted text is a navy (`--color-text-muted`).

## Components

- **Magnet week strip** (`week-in-one-glance`, `no-cook-or-headcount-per-night`): seven tiles in a 7-column grid, cook colour fill, today lifted with a tag.
  ```html
  <nav class="magnets"><span class="mag c-nadia is-today" data-tag="Today">M</span><span class="mag c-callum">T</span><span class="mag c-all"><span>F</span></span><span class="mag c-off">S</span></nav>
  ```
  ```css
  .c-nadia { background: var(--color-chart-1); color: var(--color-accent-text); }
  .c-callum { background: var(--color-chart-2); color: var(--color-text); }
  .c-isla { background: var(--color-chart-3); color: var(--color-text); }
  .c-all { background: repeating-linear-gradient(135deg, var(--color-chart-1) 0 6px, var(--color-chart-2) 6px 12px, var(--color-chart-3) 12px 18px); }
  .c-off { background: color-mix(in srgb, var(--color-chart-3) 28%, var(--color-surface)); }
  .magnets { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; }
  .mag { position: relative; display: grid; place-items: center; height: 44px; border: var(--border-width) solid var(--color-border); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); font: 900 var(--text-lg)/1 var(--font-display); }
  .mag.c-off { border-style: dashed; }
  .mag.c-all span { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: var(--color-surface); border: var(--border-width) solid var(--color-border); }
  .mag.is-today { transform: translateY(-4px); box-shadow: var(--shadow-md); }
  .mag.is-today::after { content: attr(data-tag); position: absolute; top: -10px; left: 50%; transform: translateX(-50%); padding: 0 5px; border-radius: var(--radius-pill); background: var(--color-text); color: var(--color-surface); font: 700 9px/14px var(--font-display); text-transform: uppercase; }
  ```
- **Night tile** (`week-as-day-rows-full-names`, `no-cook-or-headcount-per-night`, `effort-missing-from-the-plan`, `leftovers-and-prep-on-the-calendar`): a printed planner square. Cook-colour band with the day in Unbounded caps; the full dinner name wrapping, never truncated; the note (cook double, prep) under it; cook dot, name and "4 eating" in the foot on one line; minutes in a round sunflower sticker overlapping the band's top edge; on phone the dish's Fluent Emoji sits at 22px inside the band straight after the date ("MON 7" then the taco), so the minutes sticker has the corner to itself and nothing but that sticker breaks the tile's edge; on desktop the emoji is a 68px tilted sticker between the dinner and the note. Notes and the foot are 13px minimum on phone, the "MIN" label 10px minimum: nothing smaller. Phone: two columns, the eighth cell is the "Make the shopping list" tile. Desktop: seven columns, each band grown into a 72px magnet column head carrying "MON 7". A night off is a dashed pale pink tile with a moon sticker in place of minutes.
  ```html
  <article class="night"><header class="band c-nadia"><span class="dname">Mon</span> 7<img class="chip" src="../assets/fridge-door/fajitas.svg" alt=""></header>
    <span class="mins"><b>35</b>min</span><h2 class="dinner">Sheet-pan chicken fajitas</h2><p class="note">Mild for Theo</p>
    <footer class="foot"><i class="dot c-nadia"></i>Nadia <span>4 eating</span></footer>
    <img class="sticker" src="../assets/fridge-door/fajitas.svg" alt=""></article>  <!-- desktop only -->
  ```
  ```css
  .night { position: relative; display: flex; flex-direction: column; border: var(--border-width) solid var(--color-border); border-radius: var(--radius-md); background: var(--color-surface); box-shadow: var(--shadow-sm); }
  .band { display: flex; align-items: baseline; gap: 6px; padding: 4px var(--space-3); border-bottom: var(--border-width) solid var(--color-border); border-radius: calc(var(--radius-md) - 2px) calc(var(--radius-md) - 2px) 0 0; }
  .dname { font: 900 var(--text-md)/1 var(--font-display); text-transform: uppercase; }
  .dinner { padding: 5px var(--space-3) 0; font: 600 15.5px/1.15 var(--font-body); text-transform: none; letter-spacing: 0; }
  .note { padding: 1px var(--space-3) 0; font-size: 13px; line-height: 1.18; }
  .mins { position: absolute; top: -8px; right: 20px; display: grid; place-items: center; align-content: center; width: 38px; height: 38px; border: var(--border-width) solid var(--color-border); border-radius: 50%; background: var(--color-chart-2); font: 600 10px/1 var(--font-body); text-transform: uppercase; transform: rotate(-8deg); }
  .mins b { font: 900 var(--text-xs)/1 var(--font-display); }
  .band .chip { align-self: center; width: 22px; height: 22px; margin-left: 2px; }
  .night > .sticker { display: none; }
  @media (min-width: 900px) { .band .chip { display: none; } .night > .sticker { display: block; width: 68px; height: 68px; transform: rotate(-6deg); } }
  ```
- **Split summary as a key** (`every-night-has-a-cook`): the split line set as a printed key, a square swatch in each cook's colour before each name: "Nadia 2 nights · Callum 2 · Isla 1 · Everyone 1 · 1 night off". On desktop it is its own "Who cooks" panel.
- **Who's on it line** (`family-sharing-is-the-paid-feature`, `shared-list-shows-no-one`): overlapping initial circles in cook colours, names, and the last event behind a green live dot ("Callum added Thursday's salmon · 8 min ago"). On the list it sits in a bordered card.
- **Primary button** (`found-to-planned-in-one-tap`): cobalt, ink border, flat offset shadow, Unbounded caps; the label says what happens and how much ("Make the shopping list (23 items)"). On the week phone screen it is the eighth tile of the planner.
  ```html
  <a class="primary" href="#">Make the shopping list (23 items)</a>
  ```
  ```css
  .primary { display: flex; align-items: center; justify-content: center; gap: var(--space-3); min-height: 56px; padding: var(--space-3) var(--space-4); border: var(--border-width) solid var(--color-border); border-radius: var(--radius-md); background: var(--color-accent); color: var(--color-accent-text); box-shadow: var(--shadow-md); font: 800 var(--text-sm)/1.2 var(--font-display); text-transform: uppercase; text-decoration: none; }
  ```
- **Navigation**: phone, four magnet tabs (Week, List, Dinners, Family), the current one a cobalt-soft tile with an ink outline. Desktop, a white top bar: the W magnet logo and name, pill links (This week, Shopping list, Dinners, Family, Settings), the sharing pair on the right.
- **Aisle card and header** (`list-grouped-by-aisle`): a chunky card per aisle; the header is an ink band with the aisle in Unbounded caps and a sunflower "6 to get" pill. Phone: stacked. Desktop: three columns of boards stacked with `--space-4` gaps, so no column ends far above the others: Produce; Meat & fish then Dairy; Bakery, Tins & dry, then At home.
- **List row** (`one-row-per-thing-to-buy`, `list-shows-recipe-text-not-buy-amounts`, `item-names-its-meal`, `ticked-items-stay-in-place`): item name biggest (Lexend 600, 20px), shop quantity in a bold sunflower sticker beside it, then small day-letter magnets (M, W, S in their cook's colours) and the "For" text as a link to the recipe, and the recipe amount ("you need 2½") under that. Ticked rows stay put, struck through, with a cobalt tick sticker and the ticker's initial in their colour.
  ```html
  <li class="item is-ticked"><div><p class="it-name"><span class="nm">Carrots</span> <b class="qty">4</b></p>
    <p class="it-for"><i class="dl c-isla">S</i><a href="#">Sun soup</a></p></div>
    <span class="tick is-on">✓ icon<i class="by c-nadia">N</i></span></li>
  ```
  ```css
  .it-name { font-size: var(--text-lg); font-weight: var(--weight-strong); }
  .qty { padding: 1px 8px; border: var(--border-width) solid var(--color-border); border-radius: var(--radius-pill); background: var(--color-chart-2); font: 800 var(--text-xs)/1.5 var(--font-display); }
  .dl { display: grid; place-items: center; width: 18px; height: 18px; border: 1.5px solid var(--color-border); border-radius: 4px; font: 900 10px/1 var(--font-display); font-style: normal; }
  .tick { position: relative; display: grid; place-items: center; width: 30px; height: 30px; border: var(--border-width) solid var(--color-border); border-radius: 50%; }
  .tick.is-on { background: var(--color-accent); color: var(--color-accent-text); transform: rotate(-8deg); }
  .by { position: absolute; right: -9px; bottom: -8px; width: 19px; height: 19px; border-radius: 50%; border: 1.5px solid var(--color-border); font: 800 9px/19px var(--font-display); text-align: center; font-style: normal; }
  .is-ticked .nm { text-decoration: line-through; color: var(--color-text-muted); }
  ```
- **Basket progress** (`list-shows-the-family`): "4 of 17 in the basket" in Unbounded caps over a row of 17 small magnet pips, four filled cobalt.
- **"At home" row** (`cupboard-items-left-to-the-user`): a dashed cream card with a house icon, "At home (6)" and a caret, the staples in small text. It always sits last.
- **Send list / Add item** (`list-cannot-leave-the-app`): two magnet buttons in the list header, Add item in cobalt.
- **Cook step** (`step-text-is-the-biggest-thing`, `step-amounts-away-from-step`): one giant cobalt step-number magnet ("3", 64px phone, 96px desktop, tilted), "Step 3 of 6" with six pips, then the step text in Lexend 600 at 28px (40px desktop). The step's amounts follow as bordered ingredient tiles, with "All ingredients" as the last tile.
  ```css
  .num { display: grid; place-items: center; width: 64px; height: 64px; border: var(--border-width) solid var(--color-border); border-radius: var(--radius-lg); background: var(--color-accent); color: var(--color-accent-text); box-shadow: var(--shadow-md); font: 900 2.75rem/1 var(--font-display); transform: rotate(-4deg); }
  .step-text { font: 600 1.75rem/1.25 var(--font-body); }
  .ing { padding: 4px 9px; border: var(--border-width) solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-surface); box-shadow: 2px 2px 0 var(--color-border); font-weight: 700; }
  ```
- **Timer chip** (`hands-free-claimed-not-shown`): a round sunflower sticker "20 min", tilted, inside the "Up next" card.
- **Next button** (`step-text-is-the-biggest-thing`, `hands-free-claimed-not-shown`): the primary button at 72px tall at the bottom, with Back and a labelled "Say 'next'" switch under it; "Screen stays on" with a sun icon at the top.
- **Listing header** (`easy-simple-effortless-headlines`, `checkout-before-the-first-meal`): the magnet app icon (four tilted M T W T tiles on cobalt), name in Unbounded, Get as a cobalt magnet beside the week strip, the three lines numbered on cook-coloured magnets, the price once in a dashed card.

## Imagery

Native Fluent Emoji (MIT, Microsoft), one per dinner, stuck on tiles as stickers, made with `npm run art -- meal-planner fridge-door emoji <name> <file> --native`: `fajitas.svg` (taco), `meatballs.svg` (spaghetti), `dal.svg` (curry rice), `salmon.svg` (fish), `pizza.svg`, `grandma.svg` (house with garden), `soup.svg` (steaming bowl). No portraits: cooks are colours, names and initials. No photos.

## Desktop

Top navigation bar. Week: the full week as a 7-column planner across the width under huge magnet letters, then three panels (Who cooks, The household, Next week's shop). List: dinner chips as wide magnets, then five aisle columns. Cook: steps list, the current step, the ingredient checklist in three columns.

## Avoid

Photos; thin hairline-only layouts; grey; tiny type; more than one accent for actions (cook colours are data, not buttons); truncated dinner names; calories.
