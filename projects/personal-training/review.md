# Visual review: Steady (personal-training)

Reviewed 2026-12-05 against `brief.md` (Design principles and per-screen Design notes) and each project style's `style.md`. Screens were rendered at 390×844 and 1440×900, plus full-page phone captures, because the stored previews are too small to read.

**Scope.** Only the three project styles are reviewed here: Coach's Notebook, Clear Ledger and Market Dark. Editorial, Swiss and Dark Athletic are earlier shared styles, kept in the manifest for comparison. They were not reviewed or edited; they are only used as reference points in question 6.

**Market Dark has no Signature.** It is the control and its `style.md` defines no **Signature:** line, so question 6 for it asks only whether it reads differently from the two directions.

Round 1 fails: Coach's Notebook 3, Clear Ledger 5, Market Dark 5. Round 2 fails: 0, 0, 0. Round 3 was a check of the round 2 polish only.

## Coach's Notebook

### home
1. First glance: "Morning, Priya" in large serif, then the "Lower body B" card with Marcus's italic note inside it. The session and its reason come first, as the brief asks. **pass**
2. Main action: "Start Lower body B", a full-width clay pill, about 56px tall, its top at about y 422 on phone (bottom half, inside 844). The terms line sits directly beneath. **pass**
3. Hierarchy: the greeting is biggest, the session title a step down, the note in italic `--text-lg`. Three levels, nothing else competing. **pass**
4. Content: every brief item is present on phone and desktop, word for word, including "1 unread", "22 of 23" and "Wrist felt fine on the floor press." **pass**
5. Principles: `coach-note-on-data` is the note inside the session card above the button. `price-under-cta` is the muted line under it. `week-strip` uses green done, clay-outlined today, dashed rest. `a-person-one-tap-away` is the MH avatar with a clay dot in the tab bar and at the top of the rail. **pass**
6. Distinct: soft linen cards, serif headings and an italic signed note (the Signature) under the session title. Clear Ledger is ruled sections with no cards and Market Dark is a black hero card, so all three need different words. **pass**
7. Finish: on phone the week tiles are too narrow for their labels ("Lower B" runs past the Sat tile's clay outline, "Upper A" touches the tile edges). On desktop the coach column is empty from y 400 to the reply box at y 820, about 420px, which is larger than any card. **fail**
8. Desktop: rail, then a two-column main grid, then the coach thread. The full width is used. **pass**
9. Believable: almost. The biggest thing stopping it is the clipped week tiles.

Fixes:
- Week strip: make the grid `repeat(7, 1fr)` instead of narrowing Tue and Thu to `.6fr`, give tiles `2px` side padding, and let labels wrap (`white-space: normal`, `text-align: center`) so nothing crosses a tile edge.
- Desktop coach thread: anchor the messages to the reply box (`margin-top: auto` on the first message, the reply box no longer pushed down), so the thread reads as a chat with the newest message just above the composer.

Round 2 (2026-12-05): 7. Tile labels now sit inside every tile. Session names wrap onto two lines ("Upper / A"), which is legible. On desktop the thread's messages sit just above "Reply to Marcus", so the gap now reads as chat history. **pass**

### workout
1. First glance: the black rest card with "0:48", then "Next: set 3 · 26 kg × 10". That is what `timer-hierarchy` asks for. **pass**
2. Main action: set 3's "Done", a 56px clay circle at about y 707 on phone, inside the first 844px. "Record set 3" is a secondary pill below it. **pass**
3. Hierarchy: "0:48" (`--text-4xl`) is clearly biggest, then the "Next" line, then the set weights. **pass**
4. Content: every brief item is present, including "Done" with Romanian deadlift and "Up next" with all four exercises (below the fold on phone, in the left list on desktop). **pass**
5. Principles: `set-row-last-vs-today` puts today large with "Last 24 kg × 10" beneath it. `set-commit-state` fills the done rows green with "Saved". `coach-cue-in-set` is the italic cue with a 24px avatar directly above set 3. `exercise-tools-row` has three labelled pills. `form-check-as-task` is a clay task card under set 3. No video sits behind numbers. **pass**
6. Distinct: the rest card is a rounded ink block with a centred clock, and the cue is italic serif. Clear Ledger has a left-aligned clock and a set table; Market Dark has a neon clock. The Signature is present. **pass**
7. Finish: on desktop the thread column is empty from y 440 to y 820, about 380px. **fail**
8. Desktop: rail, exercise list, main column, coach thread. **pass**
9. Believable: yes, apart from the empty thread column.

Fixes:
- Desktop thread: anchor the 07:12 note and the form-check message to the bottom of the column, directly above "Message Marcus".

Round 2 (2026-12-05): 7. The messages now sit above the composer. **pass**

### plan
1. First glance: "Week 6 of 8 · Build" in serif, then "What changed from week 5" with clay new values. **pass**
2. Main action: the brief gives Plan no primary button. The ownership note is the most prominent block after the changes (an ink card in `--text-xl` serif). **pass**
3. Hierarchy: the week title is biggest, then the section headings, then the clay numbers. **pass**
4. Content: "Still 4 sessions of about 45 min" is shown as "Still 4 × about 45 min". Everything else matches. **fail**
5. Principles: every change shows old → new with the new value in clay, and Marcus's reason sits beside it in an italic note signed "Marcus" (`coach-says-why`, `same-workouts`). Goblet squat by week is a line chart in real kg (`progress-in-kilos`). The ownership note is an ink card, not fine print (`coach-continuity`). **pass**
6. Distinct: changes are notebook entries with signed italic notes, the Signature. Clear Ledger lays them out as a table, Market Dark as tiles. **pass**
7. Finish: nothing clipped. The 8-week block card has about 90px of empty space at its foot, which is less than a card. **pass**
8. Desktop: rail plus a 2:1 grid, with changes and ownership on the left and the block, chart and sessions on the right. **pass**
9. Believable: yes.

Fixes:
- Sessions change row: change the text to "Still 4 sessions of about 45 min", with the new value in clay as it is now.
- While there, write the chart header as "16 kg → 26 kg" so the unit sits on both sides, as everywhere else.

Round 2 (2026-12-05): 4. "Still 4 sessions of about 45 min" is shown word for word and wraps under "Sessions" on desktop. **pass**

## Clear Ledger

### home
1. First glance: "Lower body B" at display size, then the teal "Start Lower body B" bar. **pass**
2. Main action: a full-width teal bar, 60px tall, with a right arrow, its top at about y 440 on phone. The terms line sits under it. **pass**
3. Hierarchy: one biggest thing, the session title. The facts row and the note sit below it. **pass**
4. Content: "about 45 min" is shown as "~45 min" and "dumbbells and bench" as "DB + bench". On desktop the progress snapshot reads "16 → 26 kg" without the first unit. **fail**
5. Principles: `price-under-cta` is the line under the button, and the terms block gives $39 and 14 Dec as large numbers with Pause and Cancel at equal weight. `coach-note-on-data` is the teal-ruled note directly above the button. `week-strip` uses ink bars for done, a teal bar for today and a dashed bar for rest. **pass**
6. Distinct: ruled sections with numbered mono labels (the Signature) and no cards. It is plainly not Coach's Notebook's cards or Market Dark's hero. Compared with the earlier Swiss style it is warmer (teal, a grotesque with character), but it is the closest of the three to Swiss. **pass**
7. Finish: on desktop the left column ends at y 630 and leaves about 830×270px empty below the week strip, more than a card. **fail**
8. Desktop: top bar with text tabs and the coach on the right, and two columns. **pass**
9. Believable: yes once the desktop gap is filled.

Fixes:
- Facts row: write "about 45 min" and "dumbbells and bench" in full. Let the row wrap (`flex-wrap`) and set the values at `--text-md` so they read as details, not headlines.
- Desktop: move "Progress since 14 Sep" from the right column into the left column under the week strip, numbered 03. Renumber the right column to 04 Membership, then 05 Your coach. Set the two progress numbers at `--text-2xl` and write "16 kg → 26 kg".
- Style-wide: the Signature in `style.md` taught "24 → 26 kg", which drops a unit the brief uses. It now reads "24 kg → 26 kg", and the Change row rule says to write numbers exactly as the brief does.

Round 2 (2026-12-05): 4. All brief strings are present. **pass** 7. The progress row fills the left column to y 830 and both columns end close together. **pass**

### workout
1. First glance: "0:48" in very large display type, then "Next: set 3 · 26 kg × 10". **pass**
2. Main action: set 3's "Done", a 56px teal-outlined square at about y 735 on phone. **pass**
3. Hierarchy: the countdown is biggest. "Goblet squat · 26 kg" and the Next line share the second level. **pass**
4. Content: "Next: set 3 · 26 kg × 10" is split into a "Next" label over "Set 3 · 26 kg × 10". "Up from 24 kg." became "Up from 24 kg → 26 kg.". Romanian deadlift reads "3 × 10 · 2 × 20 kg" instead of "3 × 10 at 2 × 20 kg". The "Up next" heading is missing, and list entries use "·" where the brief has ", ". **fail**
5. Principles: "Saved on this phone, even offline" heads the table (`fragile-logging`). The set table has Last time, Today and a 56px Done column, with teal-filled saved rows (`set-row-last-vs-today`, `set-commit-state`). Marcus's cue is directly above set 3. The tools are three labelled boxes. The form check is a dashed "Task on set 3". **pass**
6. Distinct: a set table with column headings and a left-aligned clock, the only table in the three. Numbered section labels are present. **pass**
7. Finish: on phone, set 3's outlined Done button touches the row's 2px border on the right. On desktop the thread column is empty from y 375 to the bottom, about 500px. **fail**
8. Desktop: exercise list, main column and session thread under a top bar. **pass**
9. Believable: yes after the edge collision is fixed.

Fixes:
- Write "Next: set 3 · 26 kg × 10" as one line, write "Up from 24 kg." as the brief has it, and change Romanian deadlift to "3 × 10 at 2 × 20 kg". Add mono "Done" and "Up next" group labels to the exercise list, and write the entries as "3 × 8 each leg, 12 kg", "3 × 12, 30 kg" and "3 × 15, bodyweight".
- Set rows: add `padding-right: var(--space-1)` so every tick target clears the row edge.
- Desktop thread: make it a flex column and push the messages down to sit above "Message Marcus".

Round 2 (2026-12-05): 4. All brief strings are present, with "Done" and "Up next" as list groups. **pass** 7. The Done button clears the border and the thread's messages sit above the composer. **pass**

### plan
1. First glance: "Week 6 of 8 · Build" with "Build" in teal, then the change table. **pass**
2. Main action: none in the brief. The ownership note is a teal-soft block with a display headline. **pass**
3. Hierarchy: the title, then "24 → 26 kg" in large display, then the rest of the table. **pass**
4. Content: "24 kg → 26 kg" is shown as "24 → 26 kg", and "Still 4 sessions of about 45 min" as "4 × about 45 min". **fail**
5. Principles: the change table puts the numbers (new value in teal) beside Marcus's reason with the MH initials. Goblet squat by week is a bar chart with kg labels. The ownership note is a headline block. **pass**
6. Distinct: a three-column change table is the Signature, and nothing like it appears in the other two styles. **pass**
7. Finish: clean. The struck-out old values read clearly. **pass**
8. Desktop: top bar, then the change table with sessions and ownership under it, and the block timeline and bar chart on the right. **pass**
9. Believable: yes.

Fixes:
- Goblet squat row: change it to "24 kg → 26 kg". Sessions row: change it to "Still 4 sessions of about 45 min". Chart headline: change it to "16 kg → 26 kg". The style-wide cause is the Signature wording, fixed in `style.md` (see home).

Round 2 (2026-12-05): 4. All three strings now match the brief. **pass**

## Market Dark (control)

### home
1. First glance: "MORNING, PRIYA", then the neon Sat tile, then Marcus's note above the "LOWER BODY B" hero. **pass**
2. Main action: "START LOWER BODY B", a neon pill 58px tall at about y 530 on phone, with the terms line under it. **pass**
3. Hierarchy: the hero title "LOWER BODY B" is biggest. The greeting is a step down. **pass**
4. Content: chips read "About 45 min" and "Dumbbells and bench", capitalised where the brief is lower case. **fail**
5. Principles: the note sits directly above the session it explains, with a neon "26 kg". The terms line is under the button. Week tiles use olive for done, neon for today and dashed for rest. MH appears with a pink dot in the tab bar, the header and the rail. **pass**
6. Distinct: near-black, a neon pill and heavy uppercase type, clearly different from both directions. It is almost the same screen as the earlier Dark Athletic (black, lime hero card, lime pill), which is expected for a control built from the market. **pass**
7. Finish: on phone the week strip, the note card and the hero card butt together with no gap. The `.col` wrapper is only a flex column on desktop. The decorative ring in the hero is filler, but it is the market's own habit. **fail**
8. Desktop: labelled left rail, main column and a coach plus progress column. **pass**
9. Believable: yes. It looks like Ladder or Fitbod, which is the point.

Fixes:
- Chips: change them to "about 45 min" and "dumbbells and bench".
- Make `.col` a flex column with `gap: var(--space-3)` at phone size too, so the cards separate.

Round 2 (2026-12-05): 4. Chips now match the brief. **pass** 7. The cards are separated by 12px. The Start button moved to about y 555, still inside 844. **pass**

### workout
1. First glance: the neon "0:48", far larger than anything else. **pass**
2. Main action: set 3's "DONE", a neon-outlined pill 56px tall at about y 707 on phone. **pass**
3. Hierarchy: the clock, then "GOBLET SQUAT / 26 KG", then the set rows. The neon saved rows are loud but stay below the clock. **pass**
4. Content: all present. **pass**
5. Principles: the set rows show last time beneath today. Saved rows are filled with a neon tick and "SAVED". The cue sits above set 3. The tools are labelled with icons. The form check is a dashed task with "RECORD SET 3". **pass**
6. Distinct: the market's version of the same components. It is different from both directions in colour, type and density. **pass**
7. Finish: on desktop a 300×200 striped grey box captioned "HOW TO: GOBLET SQUAT DEMO, SIDE VIEW" sits beside the sets. It is the clearest wireframe tell in the set, and it pushes the form-check task away from set 3. **fail**
8. Desktop: rail, main area and an exercise list plus thread column. **pass**
9. Believable: no, because of the striped placeholder.

Fixes:
- Remove the demo placeholder. Let the exercise, tools, sets and form-check task span the main column, so the task sits directly under set 3 as `form-check-as-task` asks.

Round 2 (2026-12-05): 7. The placeholder is gone and the task sits under set 3, inside 900px. **pass**

### plan
1. First glance: "WEEK 6 OF 8 · BUILD" with neon "BUILD", then the neon new values. **pass**
2. Main action: none in the brief. The ownership note has a neon border. **pass**
3. Hierarchy: the title, then the neon change values. **pass**
4. Content: the swap card is headed "Upper body press", which is not in the brief. **fail**
5. Principles: the change cards show old struck through → new in neon, with Marcus's reason and avatar beneath. Goblet squat by week is a bar chart in kg. The ownership note is a bordered uppercase block. **pass**
6. Distinct: tiles and neon, different from the notebook entries and the ledger table. **pass**
7. Finish: on phone "4 CHANGES" wraps onto two lines beside the two-line heading. **fail**
8. Desktop: rail, block timeline across the top, 2×2 change tiles, and sessions plus chart on the right. **pass**
9. Believable: yes.

Fixes:
- Swap card: remove the invented "Upper body press" heading and keep the "SWAPPED" tag right-aligned. The card already reads "PUSH-UP → DUMBBELL FLOOR PRESS".
- Section header: give the count `white-space: nowrap; flex: none` so it stays on one line.

Round 2 (2026-12-05): 4. **pass** 7. "4 CHANGES" is on one line. **pass**

## Still weak (not failing)

- Coach's Notebook: week tile session names wrap to two lines on phone. This is legible, but a wider tile or a shorter label system would read better.
- Coach's Notebook and Clear Ledger, desktop: the thread columns hold a short conversation above the composer, with open space above it. This is believable as chat, but a longer history would fill it better.
- Market Dark is close to the earlier Dark Athletic. That is expected for the control.
