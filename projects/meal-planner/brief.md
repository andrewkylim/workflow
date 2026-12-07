# Whose Night

**Idea:** Every dinner this week has a cook and a headcount. A family meal planner: plan the week's dinners, turn the plan into a shopping list, and cook from it.
**Audience:** Two working parents sharing out the cooking, on Sunday evening when they plan the week, in the supermarket on Monday morning, and at the hob at six.

## The household

The Ferris family: Nadia, Callum, Isla (11) and Theo (7). Isla's friend June stays for Friday's pizza. Saturday is at Grandma Ruth's.

Dislikes: Isla, no mushrooms. Theo, nothing spicy.

## The week (Mon 7 to Sun 13 Dec 2026)

| Day | Dinner | Cook | Eating | Time | Note |
|---|---|---|---|---|---|
| Mon 7 | Sheet-pan chicken fajitas | Nadia | 4 eating | 35 min | Mild for Theo |
| Tue 8 | Turkey meatballs and spaghetti | Callum | 4 eating | 40 min | Cook double: 2 for Wednesday lunch |
| Wed 9 | Red lentil dal with rice | Nadia | 3 eating | 30 min | Callum home late |
| Thu 10 | Salmon, potatoes and green beans | Callum | 4 eating | 30 min | Prep on Wednesday: take the salmon out of the freezer |
| Fri 11 | Homemade pizza night | Everyone | 5 eating | 45 min | June stays |
| Sat 12 | At Grandma Ruth's | Night off | | | Nothing to buy |
| Sun 13 | Chicken noodle soup | Isla, Callum helps | 4 eating | 50 min | Isla's first time cooking it |

Split: **Nadia 2 nights · Callum 2 · Isla 1 · Everyone 1 · 1 night off**

## The shopping list

23 items for the week: **17 to buy · 6 at home**. Nadia shops the farmers market (Produce); Callum shops the supermarket (everything else). Each row is the thing to pick up, a shop quantity, and the dinners it's for.

| Aisle | Item | Shop quantity | For | Recipe needs | Ticked |
|---|---|---|---|---|---|
| Produce | Onions | 3 | Mon fajitas · Wed dal · Sun soup | you need 2½ | |
| Produce | Bell peppers | 3 | Mon fajitas | | |
| Produce | Limes | 2 | Mon fajitas | | |
| Produce | Green beans | 400 g | Thu salmon | | |
| Produce | Baby potatoes | 1 kg | Thu salmon | you need 800 g | |
| Produce | Carrots | 4 | Sun soup | | Nadia |
| Produce | Fresh basil | 1 bunch | Fri pizza | | |
| Meat & fish | Chicken thighs | 1.2 kg | Mon fajitas · Sun soup | 800 g + 400 g | Callum |
| Meat & fish | Turkey mince | 750 g | Tue meatballs | | Callum |
| Meat & fish | Salmon fillets | 4 | Thu salmon | | |
| Dairy | Mozzarella | 2 balls | Fri pizza | | |
| Dairy | Sour cream | 1 tub | Mon fajitas | | |
| Dairy | Parmesan | 1 small block | Tue meatballs | | |
| Bakery | Tortillas | 8 large | Mon fajitas | | Callum |
| Tins & dry | Red lentils | 500 g | Wed dal | | |
| Tins & dry | Spaghetti | 500 g | Tue meatballs | | |
| Tins & dry | Egg noodles | 250 g | Sun soup | | |

At home (6): Olive oil · Rice · Cumin · Chopped tomatoes, 2 tins · Pizza flour · Chicken stock cubes

## Screens

### This week (`week`)
Purpose: Sunday 6 Dec, 7:40 pm. Nadia checks next week is shared out fairly, everyone's fed, and the list is ready to make.
Content:
- Title "This week", dates "Mon 7 – Sun 13 Dec".
- Who's sharing: "Nadia and Callum" with their portraits or initials, and the sync line "Callum added Thursday's salmon · 8 min ago".
- The split: "Nadia 2 nights · Callum 2 · Isla 1 · Everyone 1 · 1 night off".
- All seven nights from the week table: day, dinner in full, the cook, the headcount ("4 eating"), minutes, and the note. Saturday reads as a night off ("At Grandma Ruth's · Night off · Nothing to buy"), not as a gap. Tuesday's note reads "Cook double: 2 for Wednesday lunch".
- Primary action: "Make the shopping list (23 items)".
- Desktop also shows: navigation (This week, Shopping list, Dinners, Family, Settings); a "The household" panel listing Nadia, Callum, Isla (11) "no mushrooms", Theo (7) "nothing spicy"; a "Next week's shop" panel: "17 to buy · 6 at home", "Nadia: farmers market · Callum: supermarket"; and the line "Free for the whole household".

Design notes:
- Every row carries cook and headcount (`no-cook-or-headcount-per-night`, a finding that fails in the market: we do it).
- Seven rows fit one phone screen, full dinner names that wrap rather than truncate, dinners only (`week-as-day-rows-full-names`).
- Minutes on every row, never calories (`effort-missing-from-the-plan`).
- Cook double and the prep note show on the plan (`leftovers-and-prep-on-the-calendar`).
- Sharing is visible and free: who's in and when they last edited (`family-sharing-is-the-paid-feature`).

### Shopping list (`list`)
Purpose: Monday 7 Dec, 9:10 am. Callum is at the supermarket, Nadia at the farmers market; they shop one list at the same time.
Content:
- Title "Shopping list", subtitle "For Mon 7 – Sun 13 Dec".
- Who's on it: "Nadia and Callum · synced just now", with the latest event "Callum ticked turkey mince · just now".
- Progress: "4 of 17 in the basket".
- The 17 items in the list table, grouped by aisle in this order: Produce, Meat & fish, Dairy, Bakery, Tins & dry. Each row: item name, shop quantity in bold, the dinners it's for in small text (the "For" column), the recipe amount where given ("you need 2½"). Ticked rows stay in place, struck through, with the ticker's initial or portrait (Carrots: Nadia; Chicken thighs, Turkey mince, Tortillas: Callum).
- A collapsed row "At home (6)" listing Olive oil, Rice, Cumin, Chopped tomatoes 2 tins, Pizza flour, Chicken stock cubes.
- Actions: "Send list" (shares it as plain text) and "Add item".
- Desktop also shows: the week's dinners as chips Mon to Sun ("Mon · Fajitas", "Tue · Meatballs", "Wed · Dal", "Thu · Salmon", "Fri · Pizza", "Sat · Night off", "Sun · Soup") that open the recipe, and a "Who's shopping" panel: "Nadia · Farmers market · Produce, 7 items" and "Callum · Supermarket · 10 items".

Design notes:
- One merged row per thing to buy, shop quantity first, recipe amount beneath (`duplicate-items-not-merged`, `list-shows-recipe-text-not-buy-amounts`).
- Each row names its dinners and leads back to the recipe (`item-names-its-meal`).
- Who's on the list and who ticked what is visible (`shared-list-shows-no-one`).
- Grouped by aisle with item names the largest text; ticked rows don't move (`list-grouped-by-aisle`, `ticked-items-stay-in-place`).
- Staples parked under "At home" (`cupboard-items-left-to-the-user`); "Send list" exports plain text (`list-cannot-leave-the-app`).

### Cook (`cook`)
Purpose: Monday 7 Dec, 6:02 pm. Nadia is at the hob, phone propped against the backsplash, hands oily.
Content:
- Header: "Sheet-pan chicken fajitas", "Nadia cooking · 4 eating · Eat at 6:30", "Step 3 of 6".
- Current step (the biggest thing): "Toss the chicken with the spices and oil, then lay it over the vegetables. Keep a quarter of the pan free of chilli flakes for Theo."
- That step's ingredients, scaled for 4: "800 g chicken thighs · 2 tbsp olive oil · 2 tsp cumin · 1 tsp smoked paprika · ½ tsp chilli flakes".
- Up next: "Step 4 · Roast for 20 minutes, turning halfway" with a timer chip "20 min".
- Controls: "Next step" (big, bottom third), "Back", a "Say 'next'" microphone toggle, "All ingredients", and the line "Screen stays on".
- All six steps (for desktop and any step list):
  1. Heat the oven to 220°C and line a large sheet pan.
  2. Slice the onions and peppers into strips and spread them on the pan. (2 onions · 3 bell peppers)
  3. The current step above.
  4. Roast for 20 minutes, turning halfway. (timer 20 min)
  5. Warm the tortillas in foil on the bottom shelf for the last 5 minutes. (8 large tortillas · timer 5 min)
  6. Squeeze over the limes and serve with sour cream. (2 limes · 1 tub sour cream)
- Desktop also shows: the six steps as a list with step 3 current, and the full ingredient checklist for 4 (2 onions, 3 bell peppers, 800 g chicken thighs, 2 tbsp olive oil, 2 tsp cumin, 1 tsp smoked paprika, ½ tsp chilli flakes, 8 large tortillas, 2 limes, 1 tub sour cream), with the first four ticked.

Design notes:
- The step text is the largest element, at least 28px on phone; Next is at least 64px tall in the bottom third (`step-text-is-the-biggest-thing`).
- The step's amounts sit under it; the full list is one tap away (`step-amounts-away-from-step`).
- The timer is a chip inside the step; "Say 'next'" is labelled; screen-on is stated (`hands-free-claimed-not-shown`).

### Store listing (`listing`)
Purpose: what someone sees before installing, in the store.
Content:
- App icon, name "Whose Night", subtitle "Every dinner this week has a cook and a headcount.", "Food & Drink · Free".
- Button "Get".
- Three lines:
  1. "Share out the week: who cooks each night, who's home, how many to feed."
  2. "One shopping list on two phones, merged by aisle, with the dinner each item is for."
  3. "Cook one step at a time, amounts included, big enough to read from the hob."
- Price line: "Free for the whole household. Whose Night Plus is $29.99 a year and adds recipe import from any website."
- Three store screenshots, captioned "Every night has a cook", "One list, two phones", "The step is the screen", each a framed copy of the top of the week, list and cook screens.
- Desktop shows it as the store's web page: the same content, screenshots in a row.

Design notes:
- Outcome in the family's words, never "easy", "simple" or "effortless" (`easy-simple-effortless-headlines`).
- The price stated once, plainly, sharing free (`checkout-before-the-first-meal`, `premium-badges-on-everyday-actions`).

## Design principles

From `research.json` → `direction.principles`:

1. **Every dinner shows who's cooking and how many are eating** (`every-night-has-a-cook`). The cook's face and name and a headcount sit on every night; servings and the list follow the headcount; a cooked-double dinner fills the next night or lunch.
2. **The shared list says who's on it and who ticked what** (`list-shows-the-family`). Names and sync time at the top, the ticker's initial on ticked rows, inviting a partner free.
3. **One list row per thing to pick up, with the dinners it's for** (`one-row-per-thing-to-buy`). Merged shop quantities by aisle, dinners in small text, staples under "At home", ticked rows stay put.
4. **The whole week fits one phone screen, in minutes not calories** (`week-in-one-glance`). Seven nights, names in full, minutes on each, nights off shown.
5. **In cook mode the current step is the biggest thing, amounts inside it** (`step-is-the-screen`).
6. **A week of dinners before any account, card or badge** (`dinner-before-the-paywall`). No PRO badges; price once, plainly; list exports free.

## From research

- `week` answers `one-cook-per-plan`, `family-size-portions` and `plan-to-list`.
- `list` answers `shared-list-breaks`, `list-merging-fails` and `list-loses-recipe`.
- `cook` answers `step-cook-mode`.
- `listing` answers `paywall-resentment`.
