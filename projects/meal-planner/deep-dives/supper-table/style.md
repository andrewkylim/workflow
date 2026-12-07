# Supper Table

Warm, sociable and homely, like a kitchen table laid for whoever's in tonight: cream linen, beetroot, a round soft serif, and the family's faces on every screen.

**Why:** serves `every-night-has-a-cook` first, then `list-shows-the-family` and `step-is-the-screen`. Food planners lead with photos and calories and never show who is cooking or eating (`no-cook-or-headcount-per-night` fails across the market, `one-diet-profile-per-household` is mixed); their colours are tomato red, lime green and sky blue (`food-reds-greens-and-family-blue`). Supper Table puts the people first and sits on a warm neutral ground with one beetroot accent.

**Signature:** the place cards. The household is a row of place settings: each person's portrait sits in a round, plate-like circle (a cream rim around the face) above their name in Caprasimo on a small card. They run across the top of every screen. On the week they carry the split ("Nadia 2 nights"), on the list each half of the shop is headed by its shopper's place card, in cook mode the people eating sit in a row with the cook's seat highlighted, and on the listing the whole family is laid out beside the name. Each night on the week is itself a place card: the cook's portrait (52px phone, 72px desktop) on the left.

**Icons:** Phosphor, duotone weight: the soft filled half reads like a printed tea towel and matches the warmth of the portraits without going cartoon.

**Colour from:** `supper-palette` and `supper-table-3bcf6d82`, the beetroot bleeding into beans on the mood board: #9b3b7b beetroot on cream linen #f6efe8, with a saffron spark (#d9a441, chart-2 only) from the dal tray `supper-table-3087ce2d`.

## Layout

- Phone: everything is a soft card on linen. The top of each screen is the title in Caprasimo, then who is here (faces + sync line), then the place cards. Lists of nights and items are stacked cards with 5 to 8px gaps so the week fits one phone screen.
- The primary action is a full-width beetroot pill, fixed just above the tab bar on the week, and in the bottom third in cook mode.
- No full-bleed photos. Portraits are the imagery.

## Type

- Display: **Caprasimo** (one weight, 400) for titles, dinner names, people's names, card headers and captions. Never for body text or long steps.
- Body: **Albert Sans** 400 to 800 for everything else. The cook step is Albert Sans 600 at 28px (phone) and 38px (desktop), because Caprasimo is too heavy to read six lines of from the hob.
- Mono: Azeret Mono, rarely needed.
- Small labels (aisle names, "At the table") are Albert Sans 700, uppercase, 0.08em tracking, in `--color-accent-ink`.

## Colour

- Ground `--color-bg` cream linen, cards `--color-surface`, sidebars `--color-surface-2`.
- One accent, beetroot, for the primary button, the current step, ticks and day labels (as `--color-accent-ink`). `--color-accent-soft` is the plate behind every portrait and the ingredient chips.
- `--color-positive` (a herb green) only for the sync dot and "Free". `--color-chart-2` saffron only as a spark: the timer icon and the centre of the app icon.

## Components

- **Place cards** (`no-cook-or-headcount-per-night`, `one-diet-profile-per-household`): portrait in a plate + name + a count. The night off is a dashed card.
  ```html
  <div class="placecards">
    <div class="pc"><span class="plate"><img src="../assets/supper-table/person-nadia.svg" alt=""></span><span class="pc-name">Nadia</span><span class="pc-count">2 nights</span></div>
    <div class="pc pc-off"><span class="plate"><img src="../assets/supper-table/person-ruth.svg" alt=""></span><span class="pc-name">Ruth's</span><span class="pc-count">1 night off</span></div>
  </div>
  ```
  ```css
  .plate { position: relative; flex: none; width: 48px; height: 48px; border-radius: 50%; background: var(--color-accent-soft);
    border: 3px solid var(--color-surface); box-shadow: 0 0 0 1px var(--color-border), var(--shadow-sm); }
  .plate img { width: 100%; height: 100%; border-radius: 50%; }
  .placecards { display: flex; gap: var(--space-2); }
  .pc { flex: 1 1 0; min-width: 0; display: grid; justify-items: center; gap: 2px; padding: var(--space-2) var(--space-1);
    background: var(--color-surface); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); border-top: 3px solid var(--color-accent-soft); text-align: center; }
  .pc-name { font-family: var(--font-display); font-size: var(--text-sm); line-height: 1.1; white-space: nowrap; }
  .pc-count { font-size: var(--text-xs); color: var(--color-text-muted); white-space: nowrap; }
  .pc-off { background: transparent; box-shadow: none; border: var(--border-width) dashed var(--color-border); border-top-width: 3px; }
  ```
- **Night card** (`no-cook-or-headcount-per-night`, `week-as-day-rows-full-names`, `effort-missing-from-the-plan`, `leftovers-and-prep-on-the-calendar`): the cook's portrait leads; day and cook in accent-ink; the people eating as a row of tiny faces with "4 eating"; dinner name in full in Caprasimo (at least 17px, wraps); minutes in bold, then the note. Cook double and prep notes are accent-ink text. "Everyone" is a plate split into four faces; a helper (Callum helps) is a small plate on the cook's rim. The night off is a dashed card with Grandma Ruth's portrait.
  ```html
  <li class="night"><span class="plate plate-lg"><img src="../assets/supper-table/person-callum.svg" alt="Callum"></span>
    <div class="n-body"><div class="n-top"><span class="n-day">Tue 8 · Callum</span>
      <span class="n-eat"><span class="faces"><img src="../assets/supper-table/person-nadia.svg" alt=""><img src="../assets/supper-table/person-theo.svg" alt=""></span>4 eating</span></div>
      <h3 class="n-dish">Turkey meatballs and spaghetti</h3>
      <p class="n-meta"><b>40 min</b> · <span class="n-tag">Cook double: 2 for Wednesday lunch</span></p></div></li>
  ```
  ```css
  .night { display: grid; grid-template-columns: auto 1fr; gap: var(--space-3); align-items: center; padding: 6px var(--space-3) 6px 6px;
    background: var(--color-surface); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); }
  .plate-lg { width: 52px; height: 52px; }
  .n-top { display: flex; justify-content: space-between; align-items: center; gap: var(--space-2); }
  .n-day { font-size: var(--text-xs); font-weight: var(--weight-strong); color: var(--color-accent-ink); }
  .n-eat { display: inline-flex; align-items: center; gap: 6px; font-size: var(--text-xs); font-weight: var(--weight-strong); }
  .faces { display: flex; } .faces img { width: 16px; height: 16px; border-radius: 50%; background: var(--color-accent-soft); box-shadow: 0 0 0 1.5px var(--color-surface); }
  .faces img + img { margin-left: -5px; }
  .n-dish { font-size: 1.0625rem; line-height: 1.15; }
  .n-meta { font-size: var(--text-xs); color: var(--color-text-muted); } .n-meta b { color: var(--color-text); }
  .n-tag { color: var(--color-accent-ink); font-weight: var(--weight-strong); }
  .night-off { background: transparent; box-shadow: none; border: var(--border-width) dashed var(--color-border); }
  ```
- **Split summary** (`no-cook-or-headcount-per-night`): the place cards with counts, and the split sentence in small muted text beneath, word for word.
- **Who's on it / sync line** (`family-sharing-is-the-paid-feature`, `shared-list-shows-no-one`): both faces overlapped, names in bold, a green dot and the last edit with its time.
  ```html
  <div class="who"><span class="faces faces-md"><img src="../assets/supper-table/person-nadia.svg" alt="Nadia"><img src="../assets/supper-table/person-callum.svg" alt="Callum"></span>
    <div><strong>Nadia and Callum</strong><p class="sync"><span class="dot"></span>Callum added Thursday's salmon · 8 min ago</p></div></div>
  ```
  ```css
  .who { display: flex; align-items: center; gap: var(--space-3); }
  .faces-md img { width: 30px; height: 30px; }
  .sync { display: flex; align-items: center; gap: 6px; font-size: var(--text-xs); color: var(--color-text-muted); }
  .sync .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--color-positive); }
  ```
- **List half** (`shared-list-shows-no-one`, `list-grouped-by-aisle`): the list splits by who's shopping. Each half is a card headed by the shopper's place card ("Nadia · farmers market", "Produce, 7 items · 1 in the basket") with a dotted rule, then aisle headers inside.
- **Aisle header** (`list-grouped-by-aisle`): small uppercase accent-ink label with the remaining count on the right, in muted body text ("6 left", "all 1 in the basket").
  ```css
  .aisle { display: flex; justify-content: space-between; align-items: baseline; margin-top: var(--space-3); font: var(--weight-strong) var(--text-xs) var(--font-body);
    letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-accent-ink); }
  .aisle span { text-transform: none; letter-spacing: 0; font-weight: var(--weight-body); color: var(--color-text-muted); }
  ```
- **List row** (`list-shows-recipe-text-not-buy-amounts`, `duplicate-items-not-merged`, `item-names-its-meal`, `ticked-items-stay-in-place`): item name the largest text (19px), shop quantity bold beside it, dinners and the recipe amount in small text beneath. The whole row is the target (56px). The tick on the right is a 30px circle; ticked, it holds the ticker's tiny face on a beetroot ring and the row strikes through in place.
  ```html
  <li class="item done"><div class="it-text"><p class="it-line"><span class="it-name">Chicken thighs</span> <b class="it-qty">1.2 kg</b></p>
    <p class="it-for">Mon fajitas · Sun soup <span class="it-need">· 800 g + 400 g</span></p></div>
    <span class="tick tick-by"><img src="../assets/supper-table/person-callum.svg" alt="Ticked by Callum"></span></li>
  ```
  ```css
  .items li { display: flex; align-items: center; gap: var(--space-3); min-height: 56px; border-top: var(--border-width) solid var(--color-border); }
  .it-name { font-size: var(--text-lg); font-weight: 600; } .it-qty { font-weight: 800; }
  .it-for { font-size: var(--text-xs); color: var(--color-text-muted); } .it-need { font-style: italic; }
  .tick { flex: none; width: 30px; height: 30px; border-radius: 50%; border: 2px solid var(--color-border); background: var(--color-bg); }
  .tick-by { border-color: var(--color-accent); background: var(--color-accent-soft); padding: 1px; } .tick-by img { border-radius: 50%; }
  .item.done .it-name, .item.done .it-qty { text-decoration: line-through; text-decoration-color: var(--color-accent); color: var(--color-text-muted); }
  ```
- **At home row** (`cupboard-items-left-to-the-user`): a dashed, collapsed card with a house icon, "At home (6)" in Caprasimo and a caret; the six staples listed in muted text beneath.
- **Send list / Add item** (`list-cannot-leave-the-app`): two soft outlined pills under the title on phone, in the header on desktop.
- **Cook step card** (`step-text-is-the-biggest-thing`, `step-amounts-away-from-step`): a card "from Nadia's kitchen" with the cook's plate and that line in Caprasimo, the step text in Albert Sans 600 at 28px / 1.3, and the step's ingredients beneath as beetroot-soft chips.
  ```html
  <article class="ck-card"><p class="ck-from"><span class="plate plate-sm"><img src="../assets/supper-table/person-nadia.svg" alt=""></span>from Nadia's kitchen</p>
    <p class="ck-step">Toss the chicken with the spices and oil…</p>
    <ul class="ck-ings"><li>800 g chicken thighs</li><li>2 tbsp olive oil</li></ul></article>
  ```
  ```css
  .ck-card { display: grid; gap: var(--space-3); padding: var(--space-4); background: var(--color-surface); border-radius: var(--radius-lg); box-shadow: var(--shadow-md); border-top: 6px solid var(--color-accent-soft); }
  .ck-from { display: flex; align-items: center; gap: var(--space-2); font-family: var(--font-display); color: var(--color-accent-ink); }
  .ck-step { font-size: 1.75rem; line-height: 1.3; font-weight: 600; }
  .ck-ings { display: flex; flex-wrap: wrap; gap: 6px; }
  .ck-ings li { padding: 4px var(--space-3); border-radius: var(--radius-pill); background: var(--color-accent-soft); font-size: var(--text-sm); font-weight: var(--weight-strong); }
  ```
- **Timer chip** (`hands-free-claimed-not-shown`): a dark round-ended chip with a saffron timer icon, inside the "Up next" card.
  ```html
  <button class="timer"><svg class="icon">…timer, duotone…</svg>20 min</button>
  ```
  ```css
  .timer { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 var(--space-3) 0 var(--space-2); border-radius: var(--radius-pill);
    background: var(--color-text); color: var(--color-surface); font-weight: var(--weight-strong); font-size: var(--text-sm); }
  .timer .icon { color: var(--color-chart-2); }
  ```
- **Next button** (`step-text-is-the-biggest-thing`, `hands-free-claimed-not-shown`): a 68px beetroot pill in the bottom third, a round "Back" beside it, and below them a labelled "Say 'next'" microphone toggle, "All ingredients" and "Screen stays on".
  ```css
  .ck-controls { display: grid; grid-template-columns: 76px 1fr; gap: var(--space-3); }
  .btn-primary { display: flex; align-items: center; justify-content: center; gap: var(--space-2); width: 100%; min-height: 56px; border-radius: var(--radius-pill);
    background: var(--color-accent); color: var(--color-accent-text); font: var(--weight-strong) var(--text-md)/1.2 var(--font-body); box-shadow: var(--shadow-md); }
  .ck-nextbtn { min-height: 68px; font-size: var(--text-lg); }
  ```
- **Laid table** (full-screen onboarding): the household's plates round a linen runner. A taken place is the person's portrait; a spare place is a cream plate with a rim line and the duotone fork-and-knife icon in `--color-accent-ink`, never a blank disc; the runner always carries a Caprasimo caption ("Your table", "4 at the table").
- **Primary button** (`checkout-before-the-first-meal`): the beetroot pill above, full width on phone, the household's own words ("Make the shopping list (23 items)").
- **Navigation**: phone has a white bottom tab bar (This week, Shopping list, Dinners, Family; Settings opens from Family) on every screen except the full-screen ones (welcome, household, invite-partner, cupboard-check, list-done, cook, cook-done). Each tab is a duotone icon over an Albert Sans 700 `--text-xs` label in muted text; the current tab's icon sits on a beetroot-soft pill and its label turns `--color-accent-ink`. A screen's primary button is fixed directly above the bar (`bottom: 72px`, on a linen fade), and the content gets enough bottom padding to clear both. Desktop has a linen sidebar: the app icon and "Whose Night" in Caprasimo, five links with duotone icons (the current one on a white card), and "At the table", the household's place cards, at the bottom. Cook mode on desktop uses a top bar with the same links instead, so the step gets the width.
- **Listing header** (`easy-simple-effortless-headlines`, `premium-badges-on-everyday-actions`): app icon (a cream plate on beetroot with a saffron centre, inline SVG), the name in Caprasimo, the subtitle, "Food & Drink · Free", a beetroot "Get" pill with "Free for the whole household" beside it, and the family's place cards. The price is one dashed card, once.

## Imagery

Open Peeps portraits by Pablo Stanley via DiceBear (CC0), made with `npm run art -- meal-planner supper-table person <seed> person-<name> --set open-peeps`, in `assets/supper-table/`: `person-nadia.svg`, `person-callum.svg`, `person-isla.svg`, `person-theo.svg`, `person-june.svg`, `person-ruth.svg`. Seeds were chosen by looking at candidates so each face fits the person (Isla 11, Theo 7, June a child, Ruth the grandmother): Nadia-95, Callum-b4, Isla2, Theo-89, June8, Ruth-251. Use the same file every time so faces match across screens. No food photos: portraits are the pictures. Ruth is in her seventies (grey hair, soft face); children are drawn with child proportions; no tears, frowns or open-mouth shouts.

## Desktop

Three columns: the linen sidebar (248px) with nav and the household's place cards; the centre with the title, the sync line, the place cards and the content (the week as a two-column grid of night cards with 72px portraits; the list as two halves side by side, Nadia's and Callum's; cook mode as the step card between the six steps and the ingredient checklist); a right column of white cards for the household, "Next week's shop" or "Who's shopping".

## Avoid

- Full-bleed food photography or any photo as the biggest element.
- Grey placeholder boxes or initials where a portrait exists.
- A second accent colour; saffron is only a spark.
- Caprasimo for long text (steps, descriptions) or in bold.
- Stick figures or hand-drawn people.
- Calories, PRO badges, lock icons.
