# Visual review: Whose Night

Round 1, 2026-12-07. Reviewer: a separate Claude agent that did not write the screens. Method: every screen rendered with Playwright at 390×844 and 1440×900 (viewport) and 390 wide full-page; every capture read by eye; brief text checked word for word against the text that is actually visible (a script flagged text that exists only in hidden, clipped or off-screen elements); icon weights matched against the Phosphor source; step size and Next button height measured in the DOM. Separating "·" replaced by chips, table rows or list items is counted as present when every item is visible word for word.

Round 2, 2026-12-07, same reviewer and method: every screen re-rendered after the round-1 fixes, failed questions re-scored, and the fixed screens looked over again for anything the fixes broke. The remix `tally-x-supper-table` is scored in full below.

## Supper Table

### week
1. First glance: the column of round cook portraits down the left of each night, then the dinner names in Caprasimo. The brief's question is "is the week shared out fairly", and the faces answer it first. **pass**
2. Main action: "Make the shopping list (23 items)", full-width beetroot pill at the bottom of the phone frame (y 772 to 828, 56px). Desktop: inside the "Next week's shop" panel, wrapping to two lines. **pass**
3. Hierarchy: title, then dinner names, then everything else at body size. Three levels. **pass**
4. Content: all seven nights with day, dinner, cook, headcount, minutes and note; Saturday reads "At Grandma Ruth's · Night off · Nothing to buy"; the split line, sync line and both dates are there. Desktop has the nav, "The household" with ages and dislikes, "Next week's shop", "17 to buy · 6 at home", the shoppers line and "Free for the whole household". **pass**
5. Principles: cook portrait and "4 eating" with a row of mini faces on every row (`no-cook-or-headcount-per-night`); seven rows and the button fit 844px, names wrap (`week-as-day-rows-full-names`); minutes on every row (`effort-missing-from-the-plan`); cook-double and prep notes in beetroot (`leftovers-and-prep-on-the-calendar`); the sync line under the two portraits (`family-sharing-is-the-paid-feature`). **pass**
6. Distinct: the only style where every night is led by a face; the place-card row (Nadia, Callum, Isla, Everyone, Ruth's) is the Signature. Nothing like Tally's ledger or Fridge Door's magnets. **pass**
7. Finish: the drawn portraits are let down by two of them. Ruth, the grandmother, is drawn as a young woman in a headwrap with a scowling brow, with nothing that says grandmother; Nadia is crying with laughter, with a tear on her cheek, on every screen she appears. Theo (7) reads nearer a teenager. Desktop sidebar "At the table" repeats the household panel, and Theo's line says "Fri pizza", which means nothing. **fail**
8. Desktop: linen sidebar, two-column grid of night cards, right column of household and shop panels. Width used. **pass**
9. Believable: yes. Biggest thing in the way: Ruth's scowling young portrait on the night off.

Fixes:
- Redraw `assets/supper-table/person-ruth.svg` with `npm run art -- meal-planner supper-table person ruth`, choosing an older face (grey or white hair, smiling or neutral mouth, no frown), and keep the beetroot top so it matches.
- Redraw `person-nadia.svg` with a plain smile and no tear.
- Redraw `person-theo.svg` with a rounder, younger face (child proportions) so he reads 7 beside Isla.
- Desktop sidebar: under "At the table", replace Theo's "Fri pizza" with "nothing spicy" and Isla's "1 night" stays; or drop the sidebar list entirely, since "The household" panel already shows the family.

Round 2 (2026-12-07):
7. Finish: Ruth is redrawn with white hair and a smile and reads as a grandmother; Nadia smiles with no tear; Theo is a smaller, rounder boy's face. The sidebar now reads "Theo · nothing spicy". Nothing else on the screen moved: seven nights and the button still fit 844px. **pass**
9. Believable: yes.

Style-level: the portrait problems recur on every screen that shows the family. Add to `style.md` Imagery: "Ruth is in her seventies (grey hair, soft face); children are drawn with child proportions; no tears, frowns or open-mouth shouts."

Round 2 (2026-12-07): the style-level portrait fix holds on list and cook too (the ticker faces and the seat row use the new Nadia and Theo).

### list
1. First glance: "Shopping list", then Nadia's place card heading her half of the list ("Nadia · farmers market"). Who's shopping what comes before the items, as the brief wants. **pass**
2. Main action: ticking a row (round tick targets on the right of every row, in thumb reach). "Send list" and "Add item" are two equal outline pills at the top. **pass**
3. Hierarchy: title, shopper headers, item names (18px) with bold quantities. Three levels. **pass**
4. Content: all 17 items in aisle order with bold shop quantity, the dinners and "you need 2½", "you need 800 g", "800 g + 400 g"; Carrots ticked with Nadia's face, chicken, turkey and tortillas with Callum's; "4 of 17 in the basket"; "At home (6)" with all six staples, "Chopped tomatoes, 2 tins". Desktop: chips Mon to Sun with "Sat · Night off" and the "Who's shopping" panel. **pass**
5. Principles: one row per thing with the quantity beside the name and recipe amount beneath (`duplicate-items-not-merged`, `list-shows-recipe-text-not-buy-amounts`); dinners named on each row and as chips (`item-names-its-meal`); sync card and ticker portraits (`shared-list-shows-no-one`); aisles in order, ticked rows struck through in place (`list-grouped-by-aisle`, `ticked-items-stay-in-place`); staples under "At home" (`cupboard-items-left-to-the-user`); "Send list" at the top (`list-cannot-leave-the-app`). **pass**
6. Distinct: the list is split into two place cards, one per shopper, which no other style does. **pass**
7. Finish: clean. "all 1 in the basket" on Bakery reads oddly; desktop right column is empty below the At home panel (a sidebar ending early, acceptable). **pass**
8. Desktop: sidebar, two shopper columns, right panel. **pass**
9. Believable: yes. Small thing: "all 1 in the basket".

Fixes:
- Bakery header count: change "all 1 in the basket" to "done".

Round 2 (2026-12-07): Bakery header now reads "done". Nothing else changed.

### cook
1. First glance: the step text in a white card (28px), then the beetroot Next step. **pass**
2. Main action: "Next step", beetroot pill 68px tall at y 682, bottom third; Back beside it. **pass**
3. Hierarchy: step text is the clear biggest thing; title and Next are a step down. **pass**
4. Content: header, "Nadia cooking · 4 eating · Eat at 6:30", "Step 3 of 6", the full step, all five amounts as chips, "Step 4 · Roast for 20 minutes, turning halfway" with "20 min", Back, "Say 'next'", "All ingredients", "Screen stays on". Desktop: six steps with amounts and timers, all ten ingredients for 4 with the first four ticked. **pass**
5. Principles: 28px step, 68px Next (`step-text-is-the-biggest-thing`); amounts as chips directly under the step, "All ingredients" one tap (`step-amounts-away-from-step`); timer chip on the next step, labelled "Say 'next'" toggle, "Screen stays on" (`hands-free-claimed-not-shown`). **pass**
6. Distinct: the row of who's eating with Nadia's seat highlighted and "from Nadia's kitchen" on the step card are this style's own. **pass**
7. Finish: no defects found. **pass**
8. Desktop: top nav, steps left, step centre, ingredients right. **pass**
9. Believable: yes.

### listing
1. First glance: the plate app icon and "Whose Night", then the row of family place cards. **pass**
2. Main action: "Get", beetroot pill under the name, top third, as stores place it. **pass**
3. Hierarchy: name, then the three lines, then screenshots. **pass**
4. Content: icon, name, subtitle, "Food & Drink · Free", Get, the three lines, the price sentence, three captioned screenshots (the third is in the horizontal carousel on phone, off the right edge as on a real store). Desktop shows all three in a row. **pass**
5. Principles: no "easy/simple/effortless"; the family's own outcomes (`easy-simple-effortless-headlines`); price once in a dashed card, "Free for the whole household" beside Get (`checkout-before-the-first-meal`, `premium-badges-on-everyday-actions`). **pass**
6. Distinct: the family laid out as place cards beside the name; screenshots are this style's own screens. **pass**
7. Finish: the scowling young Ruth sits in the family row, last in line. **fail**
8. Desktop: store top bar, header with family grid at right, screenshots in a row. **pass**
9. Believable: yes, once Ruth is redrawn.

Fixes:
- Same portrait fix as the week (Ruth redrawn as an older, smiling woman).

Round 2 (2026-12-07):
7. Finish: the family row now ends with the white-haired, smiling Ruth; Theo reads 7. **pass**
9. Believable: yes.

## Tally

### week
1. First glance: "THIS WEEK" in mono caps, then the receipt block with "6 DINNERS · 1 OFF" and "17 TO BUY · 6 AT HOME". Then the day rows. **pass**
2. Main action: "MAKE THE SHOPPING LIST (23 ITEMS)", full-width olive bar above the tab bar (y ~718, 56px). Desktop: under the table, 460px wide. **pass**
3. Hierarchy: title, dinner names, everything else in small mono. **pass**
4. Content: on phone, "Nadia and Callum" exists in the HTML only for desktop; the phone shows two initial boxes, N and C, with no names. Everything else is present (minutes are visible as "35 min" through CSS). Desktop has all of it. **fail**
5. Principles: initial box and "Nadia · 4 eating" on every row (`no-cook-or-headcount-per-night`); seven rows plus the button fit 844px with full names (`week-as-day-rows-full-names`); minutes in a right column (`effort-missing-from-the-plan`); cook-double and prep notes inline (`leftovers-and-prep-on-the-calendar`); sync line with time stamp (`family-sharing-is-the-paid-feature`). **pass**
6. Distinct: a ledger with dotted leaders and a torn receipt total, nothing pictorial. Signature present. **pass**
7. Finish: crisp; desktop leaves 200px of empty ground under the table, which is the page's end. **pass**
8. Desktop: top bar, ledger table with columns for minutes, cook, eating and list items, right column of household, shop and sharing. **pass**
9. Believable: yes.

Fixes:
- Phone header: show "Nadia and Callum" in `--text-xs` mono beneath the N and C boxes (top right), or put it at the start of the sync line: "Nadia and Callum · 19:32 Callum added Thursday's salmon · 8 min ago".

Round 2 (2026-12-07):
4. Content: "Nadia and Callum" now sits in mono under the N and C boxes, top right, on phone. The header grew by one line; seven rows, the button and the tab bar still fit 844px. **pass**

### list
1. First glance: "SHOPPING LIST", then the tally marks and "4 OF 17 IN THE BASKET". **pass**
2. Main action: ticking (olive square boxes, left edge, 28px). Send list and Add item are equal outline buttons at the top. **pass**
3. Hierarchy: title, item names (17px) with mono quantities at the same size, small dinners. **pass**
4. Content: all 17 items with quantities, dinners and recipe amounts; the four ticked rows carry N or C; "At home (6)" with the six staples. Desktop: dinner chips (Sat struck through, still readable), "Who's shopping" with both lines, and a sync log. **pass**
5. Principles: quantity right-aligned on a dotted leader with recipe amount beneath it (`duplicate-items-not-merged`, `list-shows-recipe-text-not-buy-amounts`); dinners under every name, underlined as links (`item-names-its-meal`); initials on ticked boxes, sync line and log (`shared-list-shows-no-one`); aisles in order with counts, ticked rows in place (`list-grouped-by-aisle`, `ticked-items-stay-in-place`); At home row (`cupboard-items-left-to-the-user`); Send list (`list-cannot-leave-the-app`). **pass**
6. Distinct: a receipt with dotted leaders and a torn edge, tally marks as progress. **pass**
7. Finish: clean. **pass**
8. Desktop: top bar, two aisle columns on one receipt, right column. **pass**
9. Believable: yes.

### cook
1. First glance: the step text (30px heavy sans), then Next step. **pass**
2. Main action: "NEXT STEP", olive, 68px tall at y 722, with Back beside it. **pass**
3. Hierarchy: step text clearly biggest; tally block and title smaller. **pass**
4. Content: all present. The five amounts show as a visible two-column table ("800 g | chicken thighs" …); the brief's one-line string also sits in a `<p class="sr">` that is visually hidden. That hidden copy does not count, but the visible table carries every amount and name word for word, so the content is present. Desktop: six steps with amounts and timer chips, all ten ingredients with four ticked. **pass**
5. Principles: 30px step, 68px Next (`step-text-is-the-biggest-thing`); "This step · For 4" table directly under the step (`step-amounts-away-from-step`); timer chip, "Say 'next'" toggle and "Screen stays on" labelled (`hands-free-claimed-not-shown`). **pass**
6. Distinct: receipt tally "STEP 3 OF 6 ........ 35 MIN" with segment bar; the amounts as a ledger. **pass**
7. Finish: the control row labels are 11px mono caps, small at arm's length but legible. **pass**
8. Desktop: method list left, step centre, ingredients right. **pass**
9. Believable: yes.

Fixes:
- Delete the visually hidden `<p class="sr">800 g chicken thighs · …</p>` under the amounts table: it exists only to match the brief's string and makes screen readers read the amounts twice.

Round 2 (2026-12-07): the hidden `.sr` copy is gone; the visible amounts table is unchanged. No question changes.

### listing
1. First glance: the olive tally-mark icon and "WHOSE NIGHT", then the full-width GET. **pass**
2. Main action: "GET", full-width olive bar under the header. **pass**
3. Hierarchy: name, the tally receipt, three lines. **pass**
4. Content: all present; the third screenshot is in the carousel on phone. **pass**
5. Principles: no banned words (`easy-simple-effortless-headlines`). The price appears twice: in the sentence and again in a ledger ("WHOSE NIGHT PLUS ........ $29.99 A YEAR"), against "price stated once" (`checkout-before-the-first-meal`). **fail**
6. Distinct: receipt totals "7 NIGHTS … 1 COOK EACH / 1 LIST … 2 PHONES / 1 STEP … AT A TIME" are the Signature. **pass**
7. Finish: desktop right column is empty below the price ledger (sidebar ending early). **pass**
8. Desktop: store bar, header with Get, screenshots row, lines below. **pass**
9. Believable: yes.

Fixes:
- Delete the "WHOSE NIGHT PLUS ........ $29.99 A YEAR" ledger row; keep Category, Price, Sharing.

Round 2 (2026-12-07):
5. Principles: $29.99 appears once, in the price sentence; the ledger below keeps Category, Price and Sharing. **pass**

## Fridge Door

### week
1. First glance: the coloured magnet strip, then the two-column grid of bold day tiles. **pass**
2. Main action: "MAKE THE SHOPPING LIST (23 ITEMS)" as the eighth tile, cobalt, beside Sunday, at y 640 to 765. Desktop: cobalt button top right. **pass**
3. Hierarchy: phone fine. Desktop: the magnets (60px letters) and the day headers ("MON 7") stack on top of each other, so the giant letters, "THIS WEEK", the dinner names and the yellow minute badges compete: four sizes at once, and the magnets win over the dinners. **fail**
4. Content: all seven nights with cook, headcount, minutes and notes; split as a colour key (items separated by the key's own dots); "Nadia and Callum" and the sync line; desktop household and shop panels and "Free for the whole household". **pass**
5. Principles: cook dot and name plus "4 eating" on every tile (`no-cook-or-headcount-per-night`); all seven tiles and the button inside 844px, names wrap (`week-as-day-rows-full-names`); minutes badge on every tile (`effort-missing-from-the-plan`); cook-double and prep notes (`leftovers-and-prep-on-the-calendar`); sync line (`family-sharing-is-the-paid-feature`). **pass**
6. Distinct: magnets and coloured cook tiles; the only style that reads as a fridge planner. Signature present. **pass**
7. Finish: on phone the notes ("Mild for Theo", "Cook double…") and "4 eating" are 11px and the "MIN" in each badge is 9px, in a style whose `style.md` puts "tiny type" on its Avoid list and promises "readable from across the kitchen". **fail**
8. Desktop: top nav, seven columns, three panels below. **pass**
9. Believable: yes, though the double header row on desktop looks unedited.

Fixes:
- Desktop: merge the magnet strip into the column heads, as `style.md` says ("grows into the planner's column heads"): one magnet per column carrying "MON 7", 72px tall, and delete the separate M T W T F S S row. That frees ~110px.
- Phone: notes and "4 eating" to 13px minimum; the "MIN" label inside the minutes badge to 10px minimum; shrink the food emoji from ~34px to 26px to keep seven tiles plus the button inside 844px.

Round 2 (2026-12-07):
3. Hierarchy: desktop now has one row of magnet column heads ("MON 7", "TUE 8" …) instead of the strip plus headers; the heads, the dinner names and the minute badges are three clear steps, and the bottom panels gained room. **pass**
7. Finish: phone type is fixed (no text under 12px measured). The fix broke something else, though: the minute badge moved up into each tile's top-right corner, and the food emoji now sits squeezed behind it, half off the tile's right edge (the taco, the spaghetti and the fish are cut off by the border). It reads as a collision. **fail**
9. Believable: not yet on phone. Biggest thing stopping it: the clipped emoji behind the minute badges.

Round 2 fixes:
- Phone tiles: take the food emoji out of the top-right corner. Either drop it on phone (desktop keeps it), or put it at 22px inside the coloured header band, straight after the date ("MON 7 🌮"), with the minute badge alone in the corner. Nothing may overhang the tile's border.

Round 3 (2026-12-07):
7. Finish: on phone each food emoji now sits at 22px inside the coloured header band, straight after the date ("MON 7 🌮"), and the minute badge has the top-right corner to itself, overhanging the tile top by about 8px on purpose. Nothing is clipped or cut by a border; on Mon, Thu and Sun the emoji ends 2 to 3px short of the badge, tight but clear. Seven tiles, the button and the tab bar still fit 844px, and no text is under 12px. Desktop unchanged. **pass**
9. Believable: yes.

### list
1. First glance: "SHOPPING LIST", the magnet strip, then "4 OF 17 IN THE BASKET" with a box per item. **pass**
2. Main action: ticking (round check targets on the right, 32px). Send list and Add item stacked top right. **pass**
3. Hierarchy: title, aisle bars, item names (20px) with yellow quantity pills. **pass**
4. Content: all items, quantities, dinners, recipe amounts, ticker initials (N, C on the check), At home with all six, desktop chips and "Who's shopping". **pass**
5. Principles: quantity pill beside the name, recipe amount beneath (`duplicate-items-not-merged`, `list-shows-recipe-text-not-buy-amounts`); day magnets plus underlined dinner link per row (`item-names-its-meal`); sync card and initial on each tick (`shared-list-shows-no-one`); aisles in order, ticks in place (`list-grouped-by-aisle`, `ticked-items-stay-in-place`); At home (`cupboard-items-left-to-the-user`); Send list (`list-cannot-leave-the-app`). **pass**
6. Distinct: day magnets on each row and thick-bordered aisle boards. **pass**
7. Finish: desktop lays the five aisles out as five columns of very different lengths; Meat & fish, Dairy, Bakery and Tins & dry end 250 to 330px above the fold, leaving the bottom right third of the screen empty. **fail**
8. Desktop: top nav, chip row, aisle columns. **pass**
9. Believable: yes on phone; the ragged desktop columns look unfinished.

Fixes:
- Desktop: three columns instead of five. Column 1 Produce; column 2 Meat & fish then Dairy; column 3 Bakery, Tins & dry, then At home (6). Boards stack with `--space-4` gaps.

Round 2 (2026-12-07):
7. Finish: desktop is now three stacked columns (Produce; Meat & fish and Dairy; Bakery, Tins & dry and At home), all ending within about 70px of each other, with no hole. Phone unchanged. **pass**
9. Believable: yes.

### cook
1. First glance: the cobalt "3" magnet and step text (28px), then the cobalt Next step. **pass**
2. Main action: "NEXT STEP", 72px tall at y 689, full width. **pass**
3. Hierarchy: step text biggest; the "3" magnet is a strong second. **pass**
4. Content: all present; the five amounts are visible chips (the " · " separators between them are hidden spans, but every item is visible). Desktop: six steps and ten ingredients, four ticked. **pass**
5. Principles: 28px step, 72px Next (`step-text-is-the-biggest-thing`); amount chips directly under the step with "All ingredients" as the last chip (`step-amounts-away-from-step`); 20 MIN badge, "Say 'next'" toggle, "Screen stays on" top right (`hands-free-claimed-not-shown`). **pass**
6. Distinct: step number as a magnet, magnet strip with "TONIGHT". **pass**
7. Finish: "MIN" in the 20 badge is 9px (see week). Otherwise clean. **pass**
8. Desktop: top nav, steps left, step centre, ingredients right. **pass**
9. Believable: yes.

### listing
1. First glance: the M T W T icon, the name, then the cobalt GET with the magnet strip beside it. **pass**
2. Main action: "GET", cobalt, under the header. **pass**
3. Hierarchy: name, three numbered lines, screenshots. **pass**
4. Content: all present; third screenshot in the phone carousel. **pass**
5. Principles: no banned words; price once in a dashed card. **pass**
6. Distinct: magnet strip beside Get and in every screenshot. **pass**
7. Finish: screenshot minis are clean; "min" inside their badges is 7px, but they are miniatures. **pass**
8. Desktop: header left, lines right, screenshots in a row. **pass**
9. Believable: yes.

## The Pass (wildcard)

### week
1. First glance: "THIS WEEK" in tall caps, then the stack of paper tickets on the steel rail. **pass**
2. Main action: "MAKE THE SHOPPING LIST (23 ITEMS)", amber, full width above the tab bar at y ~738. Desktop: in the "Next week's shop" panel, wrapping to two lines. **pass**
3. Hierarchy: phone fine. Desktop: "THIS WEEK" (56px), ticket titles (28px), the station numbers "2 NIGHTS" (30px amber) and "17 TO BUY · 6 AT HOME" (40px amber, two lines) all compete; the shop total is louder than any dinner. **fail**
4. Content: all seven tickets with cook ("CHEF: NADIA"), headcount, minutes and notes; split as the stations strip with names as labels; sync line; desktop household, shop and free line. **pass**
5. Principles: "CHEF:" and "4 eating" plus "4 COVERS" on every ticket (`no-cook-or-headcount-per-night`); seven tickets and the button fit 844px, names in full (`week-as-day-rows-full-names`); minutes on each (`effort-missing-from-the-plan`); notes with red markers (`leftovers-and-prep-on-the-calendar`); N and C tags, "Nadia and Callum", sync line (`family-sharing-is-the-paid-feature`). **pass**
6. Distinct: a ticket rail with fire times and a red "NIGHT OFF" stamp. Signature on every night. **pass**
7. Finish: desktop leaves a 470×270px empty block under the Stations panel, beside the household panel. Saturday's ticket says the same thing twice (stamp, then "At Grandma Ruth's · NIGHT OFF · Nothing to buy"). **fail**
8. Desktop: steel sidebar, seven tickets on one rail, three panels. **pass**
9. Believable: yes.

Fixes:
- Desktop: set "17 TO BUY · 6 AT HOME" to `--text-xl` on one line and the station numbers to `--text-lg`, so ticket titles stay the biggest thing after the page title.
- Desktop: put Stations and The household in one column under the rail's left half, or make Stations span the full width above the three panels, so nothing leaves a hole.
- Saturday: keep the stamp "NIGHT OFF · AT GRANDMA RUTH'S" and reduce the line beneath to "Nothing to buy".

Round 2 (2026-12-07):
3. Hierarchy: desktop "17 TO BUY · 6 AT HOME" is now one line at about 30px and the station numbers are smaller; the ticket titles read as the biggest thing after the page title. **pass**
7. Finish: Stations and The household stack in the left two-thirds under the rail with the shop panel beside them, so the hole is gone; Saturday's ticket is the stamp plus "Nothing to buy" on phone and desktop. **pass**

### list
1. First glance: "4 OF 17 IN THE BASKET" in amber with its segment bar, then the order sheet. **pass**
2. Main action: ticking (square boxes, left); Send list amber and Add item outlined, top right. **pass**
3. Hierarchy: title, progress, station bars, rows. **pass**
4. Content: all items quantity first ("3 Onions"), dinners, recipe amounts, ticked rows with N or C, At home (6). Desktop chips and "Who's shopping" (the shop and item count on two lines). **pass**
5. Principles: quantity leads the row, recipe amount beneath (`duplicate-items-not-merged`, `list-shows-recipe-text-not-buy-amounts`); dinners under each row (`item-names-its-meal`); sync line, ticker tags (`shared-list-shows-no-one`); stations in aisle order, ticks in place (`list-grouped-by-aisle`, `ticked-items-stay-in-place`); At home "86 FROM THE LIST" (`cupboard-items-left-to-the-user`); Send list (`list-cannot-leave-the-app`). **pass**
6. Distinct: an order sheet clipped to the rail with "STATION ·" bars. **pass**
7. Finish: clean. **pass**
8. Desktop: sidebar, dinner tickets as chips on the rail, two-column order sheet, right panels. **pass**
9. Believable: yes.

### cook
1. First glance: the step in tall condensed caps (38px), then the amber Next step. **pass**
2. Main action: "NEXT STEP", amber, 72px tall at y 740. **pass**
3. Hierarchy: step text biggest by far. **pass**
4. Content: all present on phone, including the one-line amounts string, visible on a paper strip. Desktop: the rail's step 3 card shortens the step to its first sentence; the full text is in the centre. **pass**
5. Principles: 38px step, 72px Next (`step-text-is-the-biggest-thing`); amounts strip under the step (`step-amounts-away-from-step`); 20:00 timer, "Say 'next'" toggle, "Screen stays on" (`hands-free-claimed-not-shown`). **pass**
6. Distinct: the called ticket, "CALLING STEP 3", sent/called/waiting states on the rail. **pass**
7. Finish: the all-caps condensed step is slower to read than mixed case, but large. Clean otherwise. **pass**
8. Desktop: top bar, prep list left, ticket centre, rail right. **pass**
9. Believable: yes.

Fixes:
- Desktop rail, step 3 card: show the full step, including "Keep a quarter of the pan free of chilli flakes for Theo."

Round 2 (2026-12-07): the rail's step 3 card now shows the whole step. No question changes.

### listing
1. First glance: the ticket-on-rail icon and "WHOSE NIGHT", then the amber GET. **pass**
2. Main action: "GET", amber, under the subtitle. **pass**
3. Hierarchy: name, screenshot captions, the "What it does" ticket. **pass**
4. Content: all present; the third screenshot is in the phone carousel. **pass**
5. Principles: no banned words; price once on the ticket. **pass**
6. Distinct: "What it does" as a paper ticket with a torn edge. **pass**
7. Finish: the week screenshot leaves ~70px of empty dark frame under its last ticket. **pass**
8. Desktop: store bar, header, three screenshots and the ticket in a row. **pass**
9. Believable: yes.

## Market Fresh (control)

### week
1. First glance: the food photos on each card, then the dinner names. Who cooks is grey 14px text inside the meta line; the brief's "shared out fairly" is the split chips, which are small. **fail**
2. Main action: "Make the shopping list (23 items)", green pill floating above the tab bar at y ~707. **pass**
3. Hierarchy: title, photos, dinner names. **pass**
4. Content: all seven nights with cook, headcount, minutes, notes; split as chips; sync line; desktop household, shop and free line. **pass**
5. Principles: cook and headcount on every card as text (`no-cook-or-headcount-per-night`), minutes (`effort-missing-from-the-plan`), notes (`leftovers-and-prep-on-the-calendar`), sync line (`family-sharing-is-the-paid-feature`). Only four nights fit the phone screen; Fri to Sun are under the button and tab bar (`week-as-day-rows-full-names`). **fail**
6. Distinct: white cards, photos, green; reads like Mealime, not like any direction. **pass**
7. Finish: clean. **pass**
8. Desktop: top nav, 4×2 photo card grid, right sidebar. **pass**
9. Believable: yes; it looks like the market, which is its job.

Fixes:
- Expected for a control. If it is to be a fair comparison: shrink the photo thumbnails to 48px and drop the notes to one line so all seven nights fit above the button; put the cook's initial circle on each card beside the name.

Round 2 (2026-12-07):
1. First glance: photos are now 56px thumbnails, so the eye goes to the dinner names, then the photo column; who cooks is still grey 14px text, now behind a small grey initial chip. Left that way on purpose, as the market does it, so it still fails the brief's "shared out fairly" first glance. **fail** (expected for the control)
5. Principles: all seven nights now fit above the button on phone (Sun 13 ends at y ~690, button at 707), names in full. **pass**
9. Believable: yes. Desktop unchanged apart from the initial chips.

### list
1. First glance: "Shopping list", the green progress bar, then the rows. **pass**
2. Main action: ticking (circles left); "Add item" as a green floating button bottom right, "Send list" top right. **pass**
3. Hierarchy: title, item names, everything else. **pass**
4. Content: all items, quantities, dinners, recipe amounts, ticker initials, At home; desktop chips and "Who's shopping" (two lines each). **pass**
5. Principles: merged rows with quantity (`duplicate-items-not-merged`, `list-shows-recipe-text-not-buy-amounts`); dinners under each (`item-names-its-meal`); sync line, initials (`shared-list-shows-no-one`); aisles, ticks in place (`list-grouped-by-aisle`, `ticked-items-stay-in-place`); At home (`cupboard-items-left-to-the-user`); Send list (`list-cannot-leave-the-app`). **pass**
6. Distinct: a plain checklist, unlike every direction. **pass**
7. Finish: the "Add item" floating button sits on top of the Salmon fillets row and covers its quantity "4". **fail**
8. Desktop: top nav, two aisle columns, right sidebar. **pass**
9. Believable: no. Biggest thing stopping it: the floating button covering a quantity.

Fixes:
- Phone: add `padding-bottom` to the list equal to the FAB height plus `--space-4` (about 72px) and move the FAB 16px left so it never sits over the quantity column; or move "Add item" to the header beside "Send list".

Round 2 (2026-12-07):
7. Finish: "Add item" is now a green row above Produce; nothing floats over the list, every quantity is visible. **pass**
9. Believable: yes.

### cook
1. First glance: the fajitas photo banner, then the 28px step text. **pass**
2. Main action: "Next step", green pill 64px tall at y 713. **pass**
3. Hierarchy: photo, step, Next. **pass**
4. Content: all present; amounts as a bold-amount list. Desktop: six steps and ten ingredients, four ticked. **pass**
5. Principles: 28px step, 64px Next (`step-text-is-the-biggest-thing`); amounts list under the step (`step-amounts-away-from-step`); 20 min chip, "Say 'next'", "Screen stays on" pill (`hands-free-claimed-not-shown`). **pass**
6. Distinct: photo header and green pills; a recipe app. **pass**
7. Finish: clean. **pass**
8. Desktop: top nav, step card, steps and ingredients sidebar. **pass**
9. Believable: yes.

### listing
1. First glance: the green fork-and-knife icon and name, then the screenshots. **pass**
2. Main action: "Get", green pill beside "Food & Drink · Free". **pass**
3. Hierarchy: name, screenshots, lines. **pass**
4. Content: all present; third screenshot in the carousel. **pass**
5. Principles: no banned words; price once. **pass**
6. Distinct: generic store look, as intended. **pass**
7. Finish: clean. **pass**
8. Desktop: store page with breadcrumb, header, three screenshots in a row. **pass**
9. Believable: yes.

## Tally × Supper Table (remix)

Made with `npm run remix -- meal-planner tally supper-table`: Tally's layouts, components and Signature with Supper Table's colours (beetroot accent on cream), Tally's fonts kept. Scored 2026-12-07 in round 2. Every screen copies Tally's round-2 state, so Tally's fixes (names on the phone week, no hidden amounts, price once) are already in.

### week
1. First glance: "THIS WEEK", then the receipt block with "17 TO BUY · 6 AT HOME" in beetroot, then the day rows. **pass**
2. Main action: "MAKE THE SHOPPING LIST (23 ITEMS)", beetroot bar above the tab bar (y ~718, 56px), cream text on beetroot reads clearly. **pass**
3. Hierarchy: title, dinner names, small mono. **pass**
4. Content: as Tally's round 2, all present on phone and desktop, "Nadia and Callum" under the N and C boxes. **pass**
5. Principles: as Tally (cook initial and headcount per row, seven rows fit, minutes, notes, sync line). **pass**
6. Distinct: from Supper Table, a different product (ledger and initials, no faces). From Tally, only the colour changes: the layout, components and type are identical, so someone would describe the two with the same words. **fail** (a remix is a colour comparison by design)
7. Finish: the swap holds up. Beetroot initial boxes, rules and accent text all read on cream; no contrast or overflow problems found. **pass**
8. Desktop: Tally's top bar, ledger table and right column. **pass**
9. Believable: yes.

Round 3 (2026-12-07):
6. Distinct: the N, C, ALL and I+C boxes are now Supper Table portraits in a 24px square beetroot frame (Everyone as four overlapped faces, Isla with Callum as a small helper face on Sunday), on phone and desktop, in the header, the cook column, the household panel and the sharing panel. Tally prints letters, Supper Table deals place cards; this is a ledger with faces, which neither parent does. Seven rows and the button still fit 844px. **pass**
9. Believable: yes.

### list
1. First glance: "SHOPPING LIST", then beetroot tally marks and "4 OF 17 IN THE BASKET". **pass**
2. Main action: ticking (square boxes, left); ticked boxes now filled beetroot with the white initial. **pass**
3. Hierarchy: title, item names with mono quantities, small dinners. **pass**
4. Content: all present on phone and desktop. **pass**
5. Principles: as Tally. **pass**
6. Distinct: Tally's receipt in beetroot; same form as Tally. **fail** (by design)
7. Finish: clean; the struck-through Sat chip on desktop stays readable. **pass**
8. Desktop: as Tally. **pass**
9. Believable: yes.

Round 3 (2026-12-07):
6. Distinct: ticked rows now carry the ticker's face in the square box (Nadia on Carrots, Callum on chicken, turkey and tortillas), and the header and "Who's shopping" show the two faces. A receipt that shows who picked things up, unlike either parent. **pass**
9. Believable: yes.

### cook
1. First glance: the 30px step, then the beetroot Next step. **pass**
2. Main action: "NEXT STEP", beetroot, 68px tall in the bottom third. **pass**
3. Hierarchy: step text biggest. **pass**
4. Content: all present; amounts as the visible table, no hidden copy. **pass**
5. Principles: as Tally. **pass**
6. Distinct: same form as Tally's cook screen. **fail** (by design)
7. Finish: clean. **pass**
8. Desktop: as Tally. **pass**
9. Believable: yes.

Round 3 (2026-12-07):
6. Distinct: the round-3 fix left the phone cook screen identical to Tally's, since Tally prints no initials there (only desktop's top bar gained faces). **fail**, fixed in this round: I added Nadia's 24px framed portrait at the start of "Nadia cooking · 4 eating · Eat at 6:30" in the header (phone and desktop), the line set as a flex row with `--space-2` gap. Re-rendered: the face sits on the line's centre, the text is unchanged word for word, and the step, tally and Next step did not move enough to matter (Next still in the bottom third). **pass**
9. Believable: yes.

### listing
1. First glance: the beetroot tally-mark icon and "WHOSE NIGHT", then the beetroot GET. **pass**
2. Main action: "GET", full-width beetroot bar. **pass**
3. Hierarchy: name, tally receipt, three lines. **pass**
4. Content: all present; $29.99 once. **pass**
5. Principles: as Tally. **pass**
6. Distinct: same form as Tally's listing. **fail** (by design)
7. Finish: clean. **pass**
8. Desktop: as Tally. **pass**
9. Believable: yes.

Round 3 (2026-12-07):
6. Distinct: faces only appeared inside the miniature screenshots; the listing's own header and receipt were Tally's. **fail**, fixed in this round: I added the four household faces (16px, overlapped, in the beetroot frame) on the receipt's first line, between the leader and "1 COOK EACH". Re-rendered on phone and desktop: the line still fits on one row, and nothing below moved. **pass**
9. Believable: yes.

Fixes (only if this remix is to be taken forward rather than used as a colour test; applied in round 3):
- Bring Supper Table's form in where Tally prints a letter: replace the N, C, I+C and ALL initial boxes in the week's cook column and on ticked list rows with the 24px round portraits from `assets/supper-table/`, keeping the square 1px beetroot frame. That makes it "Tally's ledger with the family's faces", a different thing from both parents, and fixes Q6 on all four screens.

## Riffs

`riffs/week-supper-table` (2026-12-07): I looked at all four variants at 390×844 and at their `.phone.jpg` previews. Each one changes how the work is shared out, not just how it looks. Deal the nights: a hand of place cards and a face being dropped onto Thursday. Claim your nights: two tick columns with a clash and a "Give it to Callum" fix. Fair share: plate stacks for the last four weeks and a one-tap split. Tonight first: tonight's cook large, the rest folded into a strip of faces. All four keep Supper Table's place cards and fit the primary action inside 844px. Problems seen:
- Fair share: the plate stacks are pale lines on a pale card and barely read as stacks at phone size, and the counts under them ("11 + 2") are small grey text. Darken the plate rims to `--color-text-muted` and set the counts at `--text-sm` bold.
- Deal the nights: the face being dragged covers the left edge of Thursday's card and the start of its date line. That is intended as a mid-drag moment, but it hides "Thu 10". Move the dragged card 24px left of the row so the date stays readable.
- Tonight first: at 40px in the place-card row, Theo's portrait is hard to tell from Callum's (same skin tone and hair shape). Raise this row's portraits to 52px, the size the week uses, where Theo reads clearly as a child.

## Summary

Fails per screen, round 1 → round 2 → round 3 (a single number means the screen never changed):

| Style | week | list | cook | listing | Total |
|---|---|---|---|---|---|
| Supper Table | 1 → 0 | 0 | 0 | 1 → 0 | 2 → 0 |
| Tally | 1 → 0 | 0 | 0 | 1 → 0 | 2 → 0 |
| Fridge Door | 2 → 1 → 0 | 1 → 0 | 0 | 0 | 3 → 1 → 0 |
| The Pass | 2 → 0 | 0 | 0 | 0 | 2 → 0 |
| Market Fresh (control) | 2 → 1 | 1 → 0 | 0 | 0 | 3 → 1 |
| Tally × Supper Table (remix, from round 2) | 1 → 0 | 1 → 0 | 1 → 0 | 1 → 0 | 4 → 0 |
| Supper Table deep dive (19 screens, see its section; its week, list, cook and listing) | 0 | 0 | 0 | 0 | 8 → 0 |

Still failing after round 3:
- Market Fresh's week (question 1): who cooks is grey text, so the first glance doesn't answer "is the week shared fairly". Left on purpose, because the control copies the market.

Everything else passes. Round 3 fixed Fridge Door's phone week (the emoji moved into the header band) and turned the remix into a ledger with the family's faces (portraits in place of initials; I added the cook's face to its cook header and the household to its listing receipt).

Take Supper Table forward. It is the only direction where the first thing you see on every screen is the people, which is what "Whose Night" promises: a face and a headcount on each night, the list split by who's shopping, and the people eating sitting above the step in cook mode. It has had no fails since round 2, and the redrawn portraits (a white-haired Ruth, a Theo who reads 7) fixed the one thing holding it back. Tally is the close second and the most exact. The remix shows that Tally's ledger survives Supper Table's beetroot well, so if the person prefers a list-first product, Tally's layout in these colours, with the family's faces where it prints initials, is the hybrid to try.

## Supper Table deep dive (2026-12-07)

Reviewer: a separate Claude agent that wrote none of the dive. Method as above: all 19 screens in `deep-dives/supper-table/` rendered at 390×844, 1440×900 and 390-wide full page; every capture read by eye; visible text checked word for word against the dive's `brief.md`; a DOM script looked for text overflowing its box. Question 6 compares each screen with the dive's explore screens (`listing`, `week`, `list`, `cook`) rather than other styles.

Settled before scoring: phone navigation. Night, dinners, recipe, family, person and settings had the bottom tab bar the brief asks for; week, week-empty, list, list-offline and tonight had none. Those five now carry the same tab bar, copied from `dinners.html` (This week active on week, week-empty and tonight; Shopping list on list and list-offline), with the fixed primary button directly above it (`bottom: 72px`) and bottom padding so nothing hides behind either. Night and recipe moved their button from 64px to 72px, because at 64px it touched the bar. On week the tab bar cost 73px, so the phone spacing was tightened (night-card padding 6→4px, gaps 5→4px, split-card plates 34→30px) to keep all seven nights above the button: Sunday now ends at y 694, the button starts at 708. Desktop sidebars were already identical on every non-full-screen screen (This week, Shopping list, Dinners, Family, Settings, with the current one on a white card; Settings marks Settings, person marks Family). `style.md` Navigation now describes the phone tab bar.

### listing
1. First glance: the beetroot app icon and "Whose Night", then the family's place cards. **pass**
2. Main action: "Get", beetroot pill under the name with "Free for the whole household" beside it. **pass**
3. Hierarchy: name, then the three lines, then the screenshots. **pass**
4. Content: unchanged copy of the explore listing (reviewed above); all present. **pass**
5. Principles: the price appears once, in the dashed card on desktop. **pass**
6. Distinct: this is a reference screen; it matches the explore listing byte for byte apart from its two stylesheet links. **pass**
7. Finish: the week screenshot inside it shows the week before the tab bar was added; at that size it doesn't read as wrong. **pass**
8. Desktop: store header, place cards and price card on the right, three screenshot panels. **pass**
9. Believable: yes.

### welcome
1. First glance: "Whose Night" in Caprasimo, then the line under it. **pass**
2. Main action: "Set the table", full-width beetroot pill at y 702 to 758; "I've been invited" under it. **pass**
3. Hierarchy: name, line, three points. **pass**
4. Content: name, "Every dinner this week has a cook and a headcount.", "Share out the nights", "One list on two phones", "Cook one step at a time", "Set the table", "I've been invited", "No account needed to plan your first week." **pass**
5. Principles: no account, card or badge before the first week; the small line says so. **pass**
6. Distinct: the laid table (plates round a runner) is this dive's own form of the place cards. **pass**
7. Finish: the table is six blank pink discs round an empty grey pill. With no faces and no words it reads as a loading skeleton, on phone and as the whole right half of the desktop card. **fail**
8. Desktop: centred wide card, content left, the table right. **pass**
9. Believable: no. The skeleton table.

Fixes:
- Empty plates (`.setting` with no portrait): a rim line (inset 1px `--color-border` ring 7px in) and the Phosphor `fork-knife` duotone icon at 42% in `--color-accent-ink`, 0.6 opacity, instead of the flat pink disc. Same in household and invite-partner.
- The runner (`.table-top`): centred Caprasimo text in `--color-accent-ink`, `--text-sm` on phone and `--text-lg` on desktop: "Your table" here.

Round 2 (2026-12-07):
7. Finish: six laid places, each a cream plate with a rim and a fork and knife, round a runner reading "Your table". It reads as a table waiting for people. **pass**
9. Believable: yes.

### household
1. First glance: "Who's at the table?", then the four place cards. **pass**
2. Main action: "Next", full-width pill at the bottom of the phone; on desktop under the cards. **pass**
3. Hierarchy: heading, names in Caprasimo, then notes and chips. **pass**
4. Content: "1 of 2", the heading, Nadia "Adult · cooks", Callum "Adult · cooks", Isla "11 · can cook with help" with "no mushrooms", Theo "7" with "nothing spicy", "Add someone", "Servings start at 4. Change any night.", "Next". **pass**
5. Principles: a face on every person; dislikes as chips on the person (`one-diet-profile-per-household`). **pass**
6. Distinct: place cards plus the laid table, which fills as people are added. **pass**
7. Finish: the table's runner is an empty grey pill and the two spare seats are blank pink discs, so the drawing looks unfinished. **fail**
8. Desktop: wide card, form left, the table right under "At the table". **pass**
9. Believable: nearly; the blank runner is what gives it away.

Fixes:
- As welcome: fork-and-knife empty plates, and the runner reads "4 at the table".

Round 2 (2026-12-07):
7. Finish: the runner reads "4 at the table" and the two spare places are laid. **pass**
9. Believable: yes.

### invite-partner
1. First glance: the heading, then Callum's place card with "Not joined yet". **pass**
2. Main action: "Send invite to Callum", full-width pill with "Skip for now" under it. **pass**
3. Hierarchy: heading, Callum's card, the two options. **pass**
4. Content: "2 of 2", "Who else plans dinner?", Callum "Not joined yet", "Send a link by message", "Copy link", "Free. Callum gets his own login and sees the same week and list.", both buttons. **pass**
5. Principles: sharing is free and by link (`family-sharing-is-the-paid-feature`); "Free." in herb green. **pass**
6. Distinct: Callum's seat at the table is dashed and faded until he joins. **pass**
7. Finish: same blank runner and blank spare plates as household. **fail**
8. Desktop: wide card, options side by side, the table on the right. **pass**
9. Believable: nearly; the blank runner.

Fixes:
- As welcome: fork-and-knife empty plates, and the runner reads "4 at the table".

Round 2 (2026-12-07):
7. Finish: the runner reads "4 at the table"; Callum's dashed seat still stands out as the one to fill. **pass**
9. Believable: yes.

### week-empty
1. First glance: Monday's highlighted empty night, then the column of dashed "Who's cooking?" cards. **pass**
2. Main action: "Fill Monday", full-width pill directly above the tab bar (y 662 to 718), "Start from last week's favourites" under it. **pass**
3. Hierarchy: title, "Who's cooking?" in Caprasimo, then small labels. **pass**
4. Content: "This week", "Mon 7 – Sun 13 Dec", Callum "Joined just now", seven nights with "Who's cooking?" and "4 eating", Saturday "Night off · Nothing to buy", the helper line, both buttons. Desktop adds "Start here" and the household. **pass**
5. Principles: the empty state is the week itself, with a headcount on every night already. **pass**
6. Distinct: the explore week's night cards, emptied: a dashed plate where the cook's face goes. **pass**
7. Finish: all seven nights and the button fit above the tab bar; spacing even. **pass**
8. Desktop: sidebar, two-column grid of nights, right column with the actions. **pass**
9. Believable: yes.

### week
1. First glance: the column of cook portraits, then the dinner names. **pass**
2. Main action: "Make the shopping list (23 items)", full-width pill directly above the tab bar (y 708 to 764). **pass**
3. Hierarchy: title, dinner names, the rest. **pass**
4. Content: as the explore week; all seven nights, the split, the sync line. **pass**
5. Principles: seven nights fit above the button even with the tab bar (Sunday ends at y 694). **pass**
6. Distinct: reference screen; only the tab bar and tighter phone spacing differ from the explore week. **pass**
7. Finish: tighter but even; nothing cut. **pass**
8. Desktop: unchanged. **pass**
9. Believable: yes.

### night
1. First glance: "Wed 9 Dec", then the dal and the cook cards with Nadia selected. **pass**
2. Main action: "Save night", full-width pill above the tab bar; desktop beside "Mark as night off". **pass**
3. Hierarchy: date, dinner name, section labels. **pass**
4. Content: "Red lentil dal with rice" with "30 min", "Change", Nadia/Callum/Isla/Everyone, Callum off with "Home late", "3 eating", "Cook double", "Turn on to save 3 portions for Thursday lunch", the prep note, "Save night", "Mark as night off". **pass**
5. Principles: cook and headcount are the two biggest choices; leftovers and prep are on the night. **pass**
6. Distinct: the who's-eating seats with Callum's dashed and faded match the week's tone. **pass**
7. Finish: desktop, "Everyone" (Caprasimo `--text-md`) runs 4px past the right edge of its cook card. **fail**
8. Desktop: sidebar, two columns of cards, the week down the right with Wednesday marked "editing". **pass**
9. Believable: yes, once the overflow is fixed.

Fixes:
- Desktop cook cards: names at `--text-sm`, card side padding `--space-1`, gap `--space-2`, so "Everyone" fits.

Round 2 (2026-12-07):
7. Finish: "Everyone" sits inside its card with room to spare; no overflow left on the screen. **pass**

### dinners
1. First glance: "Choosing for Wednesday · Nadia cooking · 3 eating" banner, then the dal card with its beetroot outline. **pass**
2. Main action: tapping a dinner; the dal is picked. **pass**
3. Hierarchy: title, dinner names, meta. **pass**
4. Content: search, three shelves, all seven dinners with minutes, pans, who it suits and a face; "Theo asked", "Isla asked", "6 weeks ago", "2 months ago". **pass**
5. Principles: minutes on every card, never calories; a face on every dinner. **pass**
6. Distinct: dinners as people's dishes, each led by the face of who asked or cooks it. **pass**
7. Finish: clean; desktop cards in a row vary in height but align at the top. **pass**
8. Desktop: sidebar, three-column shelves, the week down the right. **pass**
9. Believable: yes.

### recipe
1. First glance: "Red lentil dal with rice", then the servings stepper at 3. **pass**
2. Main action: "Add to Wednesday", full-width pill with "Cook now" under it, both above the tab bar. **pass**
3. Hierarchy: title, the "3", ingredient lines. **pass**
4. Content: "30 min · 1 pan · 2 pots with the rice", "Nadia cooks it most · cooked 7 times", "3 eating on Wednesday", all eight ingredients, "Adds 2 items to the list: Red lentils, Onions (merged)", both buttons, "About 520 kcal a serving". **pass**
5. Principles: amounts scaled to the headcount; the merge into the list is shown before adding. **pass**
6. Distinct: Nadia's face on the recipe and the eating faces by the stepper. **pass**
7. Finish: the duotone minus and plus show their filled square, which is how Phosphor draws them. **pass**
8. Desktop: sidebar, servings and actions left, ingredients right, the week on the far right. **pass**
9. Believable: yes.

### cupboard-check
1. First glance: "Already in the cupboard?", then the six beetroot chips. **pass**
2. Main action: "Show the list (17 to buy)", full-width pill at the bottom. **pass**
3. Hierarchy: heading, chips, the count card. **pass**
4. Content: the line, six chips on, three off, "6 at home · 17 to buy", the button. **pass**
5. Principles: staples are handled once, before the list (`cupboard-items-left-to-the-user`). **pass**
6. Distinct: on chips use the list's beetroot tick; the two shoppers' faces sit by the split bar. **pass**
7. Finish: desktop, the right panel holds the logo and four place cards, then about 420px of empty linen, more than a card. **fail**
8. Desktop: wide card with the household beside it. **pass**
9. Believable: yes, apart from the empty panel.

Fixes:
- Add a "Who's shopping" card under the place cards in the desktop panel: Nadia's plate, "Nadia", "Farmers market · Produce, 7 items"; Callum's plate, "Callum", "Supermarket · 10 items" (the list brief's wording).

Round 2 (2026-12-07):
7. Finish: the "Who's shopping" card fills the panel and says where the 17 go. **pass**

### list
1. First glance: "Shopping list", then Nadia's half headed by her place card. **pass**
2. Main action: ticking rows; "Send list" and "Add item" at the top. **pass**
3. Hierarchy: title, shopper headers, item names. **pass**
4. Content: as the explore list; the last rows and "At home (6)" clear the tab bar in the full-page capture (104px bottom padding). **pass**
5. Principles: as the explore list. **pass**
6. Distinct: reference screen; only the tab bar was added. **pass**
7. Finish: nothing hidden behind the bar. **pass**
8. Desktop: unchanged. **pass**
9. Believable: yes.

### list-offline
1. First glance: the amber banner with Callum's face and an offline badge. **pass**
2. Main action: ticking rows. **pass**
3. Hierarchy: title, banner, shopper headers, items. **pass**
4. Content: "Callum's phone is offline · last synced 9:02", "His ticks will appear when he's back", "Waiting to sync" on Chicken thighs, Turkey mince and Tortillas, "Synced" on Carrots, "4 of 17 in the basket". **pass**
5. Principles: who ticked what stays visible offline (`shared-list-shows-no-one`). **pass**
6. Distinct: Callum's tick faces go dashed while unsynced, the list's own form. **pass**
7. Finish: banner wraps cleanly; nothing behind the tab bar. **pass**
8. Desktop: as list with the banner across both halves. **pass**
9. Believable: yes.

### list-done
1. First glance: the basket on a plate with a tick, then "All 17 in the basket". **pass**
2. Main action: "Back to the week", full-width pill, "Send list" under it. **pass**
3. Hierarchy: heading, the two shoppers, the week of faces. **pass**
4. Content: heading, "Nadia 7 · Callum 10", "6 already at home. See you at six.", the week as faces, both buttons. **pass**
5. Principles: the shop credits who did it. **pass**
6. Distinct: place cards for the two shoppers and a week of cooks' faces. **pass**
7. Finish: desktop, the right panel ends after the place cards with about 250px of empty linen. **fail**
8. Desktop: wide card with the household beside it. **pass**
9. Believable: yes.

Fixes:
- Add a "Tonight" card under the place cards in the desktop panel: Nadia's plate, "Sheet-pan chicken fajitas", "Mon 7 · Nadia · 4 eating · Start by 5:55", pointing to the next screen in the flow.

Round 2 (2026-12-07):
7. Finish: the "Tonight" card closes the gap and leads on to tonight. **pass**

### tonight
1. First glance: Nadia's large portrait and "Nadia's cooking", then the dinner name. **pass**
2. Main action: "Start cooking", full-width pill directly above the tab bar (y 708 to 764). **pass**
3. Hierarchy: the portrait, "Sheet-pan chicken fajitas", the chips. **pass**
4. Content: "Tonight", "Nadia's cooking", the dinner with "35 min", "4 eating", "Eat at 6:30", "Start by 5:55", the four eating faces, "Mild for Theo", "Everything's in: 7 items bought today", Tomorrow "Tue 8 · Callum · Turkey meatballs and spaghetti". **pass**
5. Principles: the cook and the headcount are the screen. **pass**
6. Distinct: the cook's seat highlighted in the row of eaters, as in cook mode. **pass**
7. Finish: even spacing; tomorrow's night card matches the week's. **pass**
8. Desktop: sidebar, the cook and the dinner side by side in one card, the household on the right. **pass**
9. Believable: yes.

### cook
1. First glance: the step text at 28px. **pass**
2. Main action: "Next step", 68px beetroot pill in the bottom third. **pass**
3. Hierarchy: step, dinner name, the rest. **pass**
4. Content: as the explore cook. **pass**
5. Principles: the step is the screen. **pass**
6. Distinct: reference screen, unchanged. **pass**
7. Finish: as reviewed above. **pass**
8. Desktop: top bar, steps, step card, ingredients. **pass**
9. Believable: yes.

### cook-done
1. First glance: Nadia's place card, then "Dinner's on the table". **pass**
2. Main action: "Back to the week", full-width pill at the bottom. **pass**
3. Hierarchy: heading, the rating card, the tomorrow line. **pass**
4. Content: heading, Nadia, "Sheet-pan chicken fajitas · 4 eating · 6:31 pm", "How did it go?", "Again soon", "Fine", "Not again", "Tomorrow: Callum's turkey meatballs and spaghetti, 40 min.", the button. **pass**
5. Principles: the cook is credited; tomorrow's cook named. **pass**
6. Distinct: the cook's place card leads, as on tonight. **pass**
7. Finish: desktop, the right panel is empty below the place cards for about 330px. **fail**
8. Desktop: wide card with the household beside it. **pass**
9. Believable: yes.

Fixes:
- Add a "This week" card under the place cards in the desktop panel: seven rows of day, cook's plate (32px) and short dinner name (Fajitas, Meatballs, Dal, Salmon, Pizza, Night off, Soup), Monday with a green duotone check.

Round 2 (2026-12-07):
7. Finish: the "This week" card fills the panel and shows Monday done. **pass**

### family
1. First glance: the four place cards. **pass**
2. Main action: read-only: who usually cooks. Every card says so. **pass**
3. Hierarchy: names, notes, the week strip. **pass**
4. Content: Nadia "Cooks Mon and Wed", Callum "Cooks Tue and Thu", "Isla, 11" "Cooks Sunday with help" with "no mushrooms", "Theo, 7" "Nothing spicy", June "Fri pizza", Grandma Ruth "Sat, we're at hers", "Sharing: Nadia and Callum · both on the list", "Settings". **pass**
5. Principles: one profile per person (`one-diet-profile-per-household`). **pass**
6. Distinct: the household as place cards, guests as smaller ones, the week as a strip of cooks' faces. **pass**
7. Finish: phone, "Grandma Ruth" runs past the right edge of her guest card (121px of text in 113px). **fail**
8. Desktop: sidebar, four big place cards, guests, the week strip, sharing on the right. **pass**
9. Believable: yes, once the overflow is fixed.

Fixes:
- Phone guest names: allow wrapping (`white-space: normal; line-height: 1.05`), so "Grandma Ruth" breaks onto two lines inside the card.

Round 2 (2026-12-07):
7. Finish: "Grandma / Ruth" wraps inside the dashed card. **pass**

### person
1. First glance: Isla's large portrait and "Isla". **pass**
2. Main action: the "Show Isla her night on Sunday morning" toggle, second on phone. **pass**
3. Hierarchy: name, section labels, values. **pass**
4. Content: "11", "Sunday, with Callum" under Cooks, the "mushrooms" chip, "Add a dislike", "Chicken noodle soup" under Asked for, "Chicken noodle soup, 3 times" under Cooked, the toggle on. **pass**
5. Principles: a child's own profile and night. **pass**
6. Distinct: her Sunday shown as the week's night card. **pass**
7. Finish: clean. **pass**
8. Desktop: sidebar, profile card and details in two columns, household on the right with Isla marked. **pass**
9. Believable: yes.

### settings
1. First glance: "Settings", then the household row with four faces. **pass**
2. Main action: read for the plan: "Your plan: Free" and the Plus card, stated once. **pass**
3. Hierarchy: title, row values, labels. **pass**
4. Content: "The Ferris family · 4 people", "Nadia and Callum · free", "Free", "Whose Night Plus", "$29.99 a year · adds recipe import from any website", "Try Plus free for 14 days", "Send all dinners as a file", "Metric", the free line. **pass**
5. Principles: the price once, here; no badges; "free" in green on sharing. **pass**
6. Distinct: faces on the household and sharing rows. **pass**
7. Finish: clean. **pass**
8. Desktop: sidebar, settings rows left, Plus card right. **pass**
9. Believable: yes.

Round 1 found 8 fails on 8 screens (welcome, household, invite-partner, night, cupboard-check, list-done, cook-done, family), all question 7. Round 2 fixed all of them. Nothing still fails. Style-level: the empty-place form (rim plus fork and knife) and the labelled runner apply to the laid table wherever it appears.
