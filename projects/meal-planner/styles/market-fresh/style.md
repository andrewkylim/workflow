# Market Fresh

The control: Whose Night dressed as every meal planner in the store, white and green with a big food photo on every dinner.

**Why:** the baseline the four directions are judged against. It copies the market's most common look, measured in `brand.colors` and `brand.fonts`: a white background (Mealime, Paprika, Samsung Food, Plan to Eat, NYT Cooking, Cozi all measure `#ffffff`), a fresh green accent (between Mealime's `#5ebd21` and HelloFresh's `#067a46`, per `food-reds-greens-and-family-blue`), Lato (Mealime, Cozi) for headings and Open Sans (Plan to Eat, Cozi) for body, and photo-first recipe cards (`photo-first-recipe-cards`, seen in Mealime, HelloFresh, Samsung Food, Plan to Eat). It still carries every principle's content (cook, headcount, minutes, merged rows, who ticked what), so the person compares only the look and the forms.

**Signature:** none, on purpose. A control has no signature; if anything is memorable it is the food photo at the head of every card, which is the market's own.

**Icons:** Phosphor, regular weight: the plain 1.5px outline the market's tab bars use (Mealime, Plan to Eat, HelloFresh).

**Colour from:** the market's measured palettes (Mealime and HelloFresh greens, the white grounds of six of seven competitors). No mood board: the control copies, it does not look for a source.

## Layout

- White page, grey `--color-surface` bands for grouped sections, the way Plan to Eat and Samsung Food separate content.
- Phone: a large-title header ("This week"), content in cards with 16px side margins, a standard bottom tab bar with four icons and labels (This week, Shopping list, Dinners, Family), as in Mealime and Plan to Eat.
- Section headers are small grey caps on the left with a green "See all" or action link on the right (HelloFresh's "Show More", Mealime's "FOR YOU").
- Desktop: a white top navigation bar with the green "Whose Night" wordmark on the left and text links, a main column of photo cards in a grid, a 320px right sidebar of grey panels.

## Type

- Lato 900 for screen titles and card names, Lato 700 for section titles. Open Sans 400 body, 600 for labels.
- Meta lines (cook, "4 eating", minutes) are Open Sans 13 to 14px in `--color-text-muted`, separated by "·", like Mealime's "25 min · 4 servings".
- Section labels: 12px, 700, uppercase, letter-spacing 0.06em, grey.

## Colour

- `--color-bg` white everywhere, `--color-surface` for panels and grouped bands.
- Green `--color-accent` for the primary button, active tab, checkboxes, links. `--color-accent-soft` for selected pills and the "Step 3 of 6" pill.
- Food photos carry all the other colour, as in the market.

## Components

- **Primary button** (`photo-first-recipe-cards`, market convention): a green pill, full width on phone, 52px tall, white label, light shadow. Mealime's "Next", HelloFresh's checkout buttons.
  ```html
  <button class="mf-primary">Make the shopping list (23 items)</button>
  ```
  ```css
  .mf-primary { display:flex; align-items:center; justify-content:center; gap:var(--space-2); width:100%; min-height:52px;
    border:0; border-radius:var(--radius-pill); background:var(--color-accent); color:var(--color-accent-text);
    font:var(--weight-strong) var(--text-md)/1 var(--font-body); box-shadow:var(--shadow-sm); }
  ```

- **Navigation, phone**: the registry `tab-bar` (standard), four tabs with regular-weight icons and labels, active tab green.
  ```html
  <nav class="tab-bar"><a class="is-active" href="#"><svg class="icon">…calendar-blank…</svg><span>This week</span></a> …</nav>
  ```
- **Navigation, desktop**: a white top bar, green wordmark, text links with a green underline on the active one, a round initial at the right.
  ```html
  <header class="mf-top"><b class="mf-logo">Whose Night</b><nav><a class="is-active">This week</a><a>Shopping list</a><a>Dinners</a><a>Family</a><a>Settings</a></nav></header>
  ```
  ```css
  .mf-top { display:flex; align-items:center; gap:var(--space-7); height:64px; padding:0 var(--space-7); border-bottom:var(--border-width) solid var(--color-border); background:var(--color-bg); }
  .mf-logo { font:var(--weight-display) var(--text-xl) var(--font-display); color:var(--color-accent); }
  .mf-top nav a { padding:21px 0; color:var(--color-text-muted); font-weight:600; text-decoration:none; }
  .mf-top nav a.is-active { color:var(--color-text); box-shadow:inset 0 -3px 0 var(--color-accent); }
  ```

- **Dinner card** (`photo-first-recipe-cards`, `no-cook-or-headcount-per-night`, `effort-missing-from-the-plan`): the market's recipe row, compact so all seven nights fit one phone screen above the button. Photo on the left (48px square on phone), day in small green caps running into the dinner name (Lato 700, 15px, wrapping in full), then one grey meta line: the cook's initial in a small grey 16px chip, the cook as grey text ("Nadia cooking"), "4 eating", minutes with a clock icon. The note below in one small grey line. The cook is an account initial, not a face, as the market would show it. Desktop keeps the big photo-on-top cards.
  ```html
  <article class="mf-dinner">
    <img src="../assets/market-fresh/fajitas.jpg" alt="">
    <div><p class="mf-day">Mon 7</p><h3>Sheet-pan chicken fajitas</h3>
      <p class="mf-meta"><i class="mf-cook">N</i>Nadia cooking · 4 eating · 35 min</p><p class="mf-note">Mild for Theo</p></div>
  </article>
  ```
  ```css
  .mf-dinner { display:grid; grid-template-columns:48px 1fr; gap:10px; align-items:start; padding:6px var(--space-2); background:var(--color-bg); border:var(--border-width) solid var(--color-border); border-radius:var(--radius-md); }
  .mf-dinner img { width:48px; height:48px; object-fit:cover; border-radius:var(--radius-sm); }
  .mf-dinner .mf-day { float:left; margin-right:6px; line-height:18px; }
  .mf-cook { display:inline-grid; place-items:center; width:16px; height:16px; margin-right:4px; border-radius:50%; background:var(--color-surface-2); color:var(--color-text-muted); font-size:9px; font-weight:700; }
  .mf-day { margin:0; font-size:var(--text-xs); font-weight:700; text-transform:uppercase; letter-spacing:.06em; color:var(--color-accent-ink); }
  .mf-dinner h3 { margin:2px 0; font:var(--weight-strong) var(--text-md)/var(--leading-tight) var(--font-display); }
  .mf-meta, .mf-note { margin:0; font-size:var(--text-sm); color:var(--color-text-muted); }
  ```
- **Night off row** (`week-as-day-rows-full-names`): a plain grey row with a house icon, no photo. "At Grandma Ruth's · Night off · Nothing to buy".
  ```css
  .mf-off { display:flex; gap:var(--space-3); align-items:center; padding:var(--space-3) var(--space-4); border-radius:var(--radius-lg); background:var(--color-surface); color:var(--color-text-muted); font-size:var(--text-sm); }
  ```
- **Split summary**: a grey pill row of counts, like Mealime's filter pills, one pill per person.
  ```html
  <ul class="mf-pills"><li><b>Nadia</b> 2 nights</li><li><b>Callum</b> 2</li>…</ul>
  ```
  ```css
  .mf-pills { display:flex; flex-wrap:wrap; gap:var(--space-2); margin:0; padding:0; list-style:none; }
  .mf-pills li { padding:6px var(--space-3); border-radius:var(--radius-pill); background:var(--color-accent-soft); color:var(--color-accent-ink); font-size:var(--text-sm); }
  ```
- **Sync line** (`family-sharing-is-the-paid-feature`, `shared-list-shows-no-one`): the registry `avatar` stack of two round green initials, then grey text. Initials, not portraits: the market shows accounts, not faces.
  ```css
  .mf-ini { display:inline-grid; place-items:center; width:28px; height:28px; border-radius:50%; background:var(--color-accent); color:var(--color-accent-text); font-size:var(--text-xs); font-weight:700; border:2px solid var(--color-bg); }
  ```
- **List row** (`list-shows-recipe-text-not-buy-amounts`, `item-names-its-meal`, `ticked-items-stay-in-place`): the market's grocery row. A 24px round checkbox on the left (green filled when ticked), item name in 16px, shop quantity bold on the right, the dinners and the recipe amount in small grey text beneath. Ticked rows grey and struck through in place, with the ticker's initial in a small grey circle.
  ```html
  <li class="mf-item is-done"><span class="mf-check">✓</span><div><b>Carrots</b><small>Sun soup</small></div><strong>4</strong><span class="mf-by">N</span></li>
  ```
  ```css
  .mf-item { display:grid; grid-template-columns:24px 1fr auto auto; gap:var(--space-3); align-items:center; min-height:56px; padding:var(--space-2) var(--space-4); border-bottom:var(--border-width) solid var(--color-border); }
  .mf-check { width:24px; height:24px; border-radius:50%; border:2px solid var(--color-border); }
  .mf-item.is-done .mf-check { background:var(--color-accent); border-color:var(--color-accent); color:var(--color-accent-text); }
  .mf-item.is-done b { text-decoration:line-through; color:var(--color-text-muted); }
  ```
- **Aisle header** (`list-grouped-by-aisle`): a grey band with the aisle in small caps and the remaining count on the right, as in Mealime and Paprika.
  ```css
  .mf-aisle { display:flex; justify-content:space-between; padding:var(--space-2) var(--space-4); background:var(--color-surface); font-size:var(--text-xs); font-weight:700; text-transform:uppercase; letter-spacing:.06em; color:var(--color-text-muted); }
  ```
- **At home row** (`cupboard-items-left-to-the-user`): a collapsed grey row with a caret, "At home (6)", the staples listed in one grey line.
- **Add item** (`list-cannot-leave-the-app`): on phone an "Add item" row at the top of the list, a green plus circle and green label, never a floating button over the rows; on desktop a green pill beside "Send list". "Send list" is a text link with the export icon in the header.
- **Cook step** (`step-text-is-the-biggest-thing`, `step-amounts-away-from-step`): recipe photo header (as Mealime's and Plan to Eat's recipe pages), a white card that overlaps it, "Step 3 of 6" in a green soft pill, step text in Lato 700 at 28px, ingredients as a bullet list under it (Mealime's layout).
  ```css
  .mf-step { font:var(--weight-strong) 28px/1.3 var(--font-display); }
  .mf-step-pill { display:inline-block; padding:4px var(--space-3); border-radius:var(--radius-pill); background:var(--color-accent-soft); color:var(--color-accent-ink); font-weight:700; font-size:var(--text-sm); }
  ```
- **Timer chip** (`hands-free-claimed-not-shown`): Mealime's soft-yellow "3 minutes ▸" chip, here in accent-soft with a timer icon: "20 min".
- **Next button** (`step-text-is-the-biggest-thing`): the green pill at 64px tall, full width, in the bottom third, with a grey "Back" square button beside it as in Mealime's cook mode.
- **Listing header** (`easy-simple-effortless-headlines`): the standard store header, rounded-square icon with the green ground and a white fork-knife, name, subtitle, category and a green "Get" pill.

## Imagery

Food photos of the six cooked dinners, as the market shows. Openly licensed (CC BY 2.0) photos found with `npm run photos -- meal-planner shared "<dish>" 4 --screens`, pinned on the shared mood board, and copied to `assets/market-fresh/`: `fajitas.jpg`, `meatballs.jpg`, `dal.jpg`, `salmon.jpg`, `pizza.jpg`, `soup.jpg`. Credits in `assets/README.md`. No people.

## Desktop

Top navigation bar, then a two-column layout: the week as a three-column grid of photo cards (photo on top, 4:3) and a 320px right sidebar with grey panels ("The household", "Next week's shop"). The list puts dinner chips in a row above the aisles and "Who's shopping" in the sidebar. Cook puts the photo and the step on the left and the step list and ingredient checklist on the right.

## Avoid

- Inventing a signature, a metaphor or a new component form: this style exists to look like the market.
- Portraits or illustrated people (the market shows accounts, not faces).
- Colours beyond white, grey and the one green, except in the photos.
- Calorie counts, PRO badges or locked features, even though the market has them: the content stays the brief's.
