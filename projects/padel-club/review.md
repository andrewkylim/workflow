# Visual review: padel-club

Round 1, 2026-12-06. Captures at 390×844 (phone) and 1440×900 (desktop), viewport and full page, for all nine screens. Judged against `brief.md` (content and Design notes) and each style's `style.md`.

Label and value pairs split into two columns ("Total" / "£28.00", "Refund" / "Full, if cancelled before then") are counted as the brief's wording: the column does the colon's job. Reworded, merged or missing strings are counted as content fails.

## Clubhouse

### home
1. First glance: phone, the serif "Riverside Padel" then the rose "Book a court" pill. Desktop, "Level 3.4" in the stats card (about 60px serif, the biggest type on the page) lands first, ahead of both entry buttons. Brief says the two entry buttons matter most. **fail**
2. Main action: "Book a court", full-width rose pill, 52px tall, at y 80 on phone, directly under the header; desktop 228×56 pill beside "Find a match". Top of the phone frame rather than the bottom half, which is what principle 1 asks for on home. **pass**
3. Hierarchy: phone has three levels (club name, Book a court, section headings). Desktop has four competing: "Level 3.4", "Riverside Padel" twice (sidebar and page header, both about 32px serif), the Book a court pill and section headings. **fail**
4. Content: every brief string present on phone and desktop, including "4 open", "Chat, 2 new", both posts, "Your game", "Matches played 38", "Win rate 72%", the trend line and both "Coming up" rows. Stats card in the right column, "Coming up" under the booking card in the left, as the brief says. **pass**
5. Principles: book-first, the two buttons first under the header; club-is-the-brand, name, round "RP" mark and rose on the first screen; level badges, "3.4" and "3.8" on the seat circles. `club-feed` asks for photos: neither post has one, only a 36px initials circle. **fail**
6. Distinct: the Signature team sheet appears only half-formed. The booking card has four small circles, but the open seats are grey circles with a "+", not dashed circles reading Join, and the feed posts have no seat row at all. Phone layout order (header, Book button, Find a match row with pill badge, booking card, feed) is the same as Ledger and Market Blue. **fail**
7. Finish: "Find a match" sits about 12px above the "Next booking" heading while every other section gap is 32px or more; level badges ("3.4") overlap the bottom of the initials circles; the sidebar "RP" mark is squashed into an oval about 30×44px; the right 160px of desktop and the area below the stats card are empty. **fail**
8. Desktop: left sidebar with club name and four destinations, two content columns, widths used to 1280px. **pass**
9. Believable: not yet. Biggest thing stopping it: the seat row on the booking card, grey "+" circles with badges overlapping the initials, which reads as a placeholder for the team sheet the style promises.

Fixes:
- Desktop: drop the page-header "Riverside Padel" and "RP" (the sidebar already carries them) and put "Good evening, Priya" as the page heading at `--text-xl`.
- Desktop stats card: set "Level 3.4" to `--text-2xl` (still the largest thing in the card) so the Book a court and Find a match pills, raised to 64px tall, are the first thing seen.
- Booking card seat row: draw the Signature team sheet as `style.md` gives it. Four 48px circles across the card; filled seats show initials with the level badge beneath the circle, not overlapping it; the two open seats are dashed `--color-accent` circles with the word "Join" inside.
- Feed posts: add a 16:9 club photo frame (`--radius-md`, tinted `--color-accent-soft` block, drawn court-line SVG inside, no caption text) under each post's text line, and the same four-seat row at 32px under the photo.
- Add `--space-6` between the Find a match button and the "Next booking" heading on phone and desktop.
- Sidebar logo: fix the "RP" mark to a 40×40px circle (`flex: none; aspect-ratio: 1`).

Round 2 (2026-12-06):
1. First glance: phone, the club name, then the rose "Book a court" pill (full width, 52px, y 105). Desktop, "Good evening, Priya" is now about 48px serif, the largest type on the page, and lands before both pills. Principle 1 wants the two buttons to be the largest things. **fail**
3. Hierarchy: phone, three levels. Desktop, greeting, pills, section headings: three, with one clear biggest thing (the greeting; its rank is scored under 1). **pass**
5. Principles: both posts now carry a court-line photo frame and a seat row with levels; the booking card shows 3.4 and 3.8 under the circles. **pass**
6. Distinct: Signature team sheet on the booking card (PS 3.4, TR 3.8, two dashed rose "Join" seats) and repeated under each post. **pass**
7. Finish: badges now sit under the circles, the RP mark is a true circle, 44px between Find a match and "Next booking". Still: phone greeting is 13px muted, 8px under the header and 4px above the Book a court pill; the "Join" labels in the 24px feed seats are about 7px; desktop left column ends at y 760 with a 450px hole beside the stats card. **fail**
9. Believable: phone, nearly. Biggest thing stopping it: the greeting, jammed against the button on phone and outsized on desktop.

Fixes (round 2):
- Greeting: `--text-lg` on phone, `--text-xl` on desktop, `--space-4` below it on both, so the pills stay the largest things.
- Desktop: move the "Your game" card to the top of the right column, above "From the club" (it is now at y 970, below the feed).
- Feed seat circles: 32px, "Join" at `--text-xs`.

### book
1. First glance: the 44px serif "Book a court" title, then the rose "Thu 10" and "18:00" fills. Brief says pick court, time and duration, then see the price. **pass**
2. Main action: phone, "Book Court 3" is a full-width rose pill at y 755, with only its top 25px showing above the tab bar and the label hidden. Desktop, a 160×54 pill at y 337 in the right column, not full width as the style's primary button. **fail**
3. Hierarchy: title, then the rose selected tiles, then the receipt's bold mono values. Three levels. **pass**
4. Content: all strings present, including the seven dates, three durations, nine times, "Open to players" with "2 free seats", the court row, the four receipt lines, the button and the line under it. Desktop puts the "Players" list ("Priya Shah (you)", three "Open seat") in the left column under the switch; the brief puts it in the right column under the button. **fail**
5. Principles: time grid, dates then duration chips then tiles, 17:30 and 20:00 struck through, 18:00 filled; money before the button, receipt directly under the court row and above the button; split as a receipt line; Open to players is one switch. Cancellation line under the button is hidden behind the tab bar in the phone viewport, so on phone it is not visible before booking. **fail**
6. Distinct: no Signature on this screen. The players are plain ruled text rows, not the seat circles; receipt is a ruled two-column list like Market Blue's. Would be described in the same words as the other two book screens. **fail**
7. Finish: phone, the date row sits 2px under the title and the "Duration" label 4px under the date row; the Refund value "Full, if cancelled before then" wraps to two lines in bold mono. Desktop, the right column ends at y 420, leaving a 480px empty area under the button. **fail**
8. Desktop: sidebar, two columns, grid and receipt side by side. **pass**
9. Believable: no. Biggest thing stopping it: the Book Court 3 button cut in half by the tab bar on phone.

Fixes:
- Phone: tighten the vertical rhythm so the button and its terms line clear the tab bar: title at `--text-2xl`, drop the duplicate "Riverside Padel" header row, time tiles at `--space-2` vertical padding. The button must end above y 770.
- Phone and desktop: add `padding-bottom` on the page equal to the tab bar height plus `--space-6`.
- Desktop: move the "Players" list into the right column under the terms line and render it as the Signature team sheet: four 56px seat circles, "Priya Shah (you)" filled with "3.4" badge, three dashed "Open seat" circles.
- Desktop: make "Book Court 3" full width of the right column, 56px tall.
- Set the Refund value in `--font-body` at `--weight-body`, so the line reads as a sentence on one line, and keep `--font-mono` for amounts and times only.
- Add `--space-3` above the date row and above each section label.

Round 2 (2026-12-06):
2. Main action: phone, "Book Court 3" full-width rose pill at y 653 to 708, terms line fully visible above the tab bar. Desktop, full width of the right column, 56px, at y 605. **pass**
4. Content: all strings present, Players list now in the right column. New: desktop shows the "Players" heading and seats twice, once with names and again as a nameless second row (`clubhouse/book.html` lines 163 to 181). **fail**
5. Principles: phone, receipt directly above the button, cancel line under it. Desktop, the two Players blocks (about 230px) sit between the receipt and the button, so the money no longer sits just above it. **fail**
6. Distinct: Signature team sheet on desktop: Priya filled with 3.4 badge, three dashed "Join" seats. **pass**
7. Finish: Refund now one line in body type; button clears the tab bar. The duplicated Players row reads as a rendering bug. **fail**
9. Believable: phone, yes. Desktop, no. Biggest thing stopping it: the second Players row.

Fixes (round 2):
- Delete the second `<section class="desk-only">` (the `.seat-row` version).
- Desktop: move the remaining Players section below the terms line, so the receipt sits directly above "Book Court 3".

### match
1. First glance: the two-line serif title "Level 3 to 4 · Thu 10 Dec, 18:00", then the dashed rose "Join" seat and the rose "Join this match" button. **pass**
2. Main action: "Join this match", full-width rose pill, 52px, at y 707 on phone; desktop 170×54 pill at y 345 in the right column. **pass**
3. Hierarchy: title, the four seat circles, the button. Three. **pass**
4. Content: all strings present: four seats with names, levels and statuses, "Declined", "Maria Sousa", "3.2", "Declined on Mon 9 Dec", the five cost lines, the button and line, "Chat for this match" and both messages. Desktop team sheet is one row of four circles; the brief asks for a two-by-two grid. **fail**
5. Principles: each seat states its status in words; Maria stays under "Declined"; levels on every filled seat. The cancel-by time appears only in the line under the button, not above it as `money-before-the-button` asks. Chat sits on the match under its own heading. **fail**
6. Distinct: Signature present: four seat circles, open seat dashed with Join. Neither other style uses circles. **pass**
7. Finish: phone, "Ben Whitfield" is wider than its 80px circle and spills over the edge; status text inside the circles is about 10px; the Team sheet and Declined cards sit 2px apart. Desktop, 300px empty under both columns. **fail**
8. Desktop: sidebar, two columns. **pass**
9. Believable: no. Biggest thing stopping it: names and statuses crammed inside the grey seat circles and spilling out of them.

Fixes:
- Seat circles: keep only initials and the level badge inside a 56px circle (phone) or 72px (desktop); put the name at `--text-sm` and the status at `--text-xs` under each circle, centred, two lines allowed.
- Desktop: lay the four seats out as a two-by-two grid as the brief says, each cell a circle with name and status beside it.
- Cost card: add a row "Cancel by" / "Wed 9 Dec, 18:00" at the bottom of the cost card, above the button, in `--font-mono`.
- Add `--space-4` between the Team sheet and Declined cards on phone.

Round 2 (2026-12-06):
4. Content: desktop team sheet is now a two-by-two grid. New: the "Declined" heading is gone on phone and desktop; Maria Sousa's row sits inside the Team sheet card with no heading. **fail**
5. Principles: "Cancel by" / "Wed 9 Dec, 18:00" sits directly above Join this match on both devices; Maria stays on the sheet. **pass**
7. Finish: initials and badge inside 56px (phone) and 72px (desktop) circles, names and statuses beneath, nothing spills; 18px between cards. The page ending at y 580 on desktop is no longer counted (see the Round 2 note at the end). **pass**
9. Believable: yes, the closest of the nine. Only thing left: Maria's row reads as a footnote to the seats.

Fixes (round 2):
- Put Maria's row in its own block under the team sheet card with a "Declined" heading in the same label style as "Team sheet", on phone and desktop.

## Ledger

### home
1. First glance: the full-width indigo "Book a court" block, then the 22px bold "Thu 10 Dec, 18:00 to 19:30". **pass**
2. Main action: "Book a court", full-width indigo block, 50px tall, at y 85 on phone; desktop 604×50 at y 103. **pass**
3. Hierarchy: phone has three levels. Desktop has the Book a court block, "Level 3.4" at about 40px, and three booking times at the same 22px bold ("Thu 10 Dec", "Sat 12 Dec", "Tue 15 Dec"), so the next booking does not stand out from "Coming up". **fail**
4. Content: all strings present. "Matches played 38" and "Win rate 72%" are merged into one line "Matches played 38 · Win rate 72%". The "Your game" card is in the left column under "Coming up"; the brief puts it in the right column. **fail**
5. Principles: book-first, both actions first; club brand, name, round "RP" mark and indigo; feed under the booking; level badges on the seat circles. The first post has a photo frame, the second none. **fail**
6. Distinct: phone is laid out like Clubhouse home: header, full-width filled button, white "Find a match" row with a pill badge, a booking card with PS/TR/+/+ circles, feed cards. The Signature receipt strip is not on home, though `style.md` says the next booking is shown as one. **fail**
7. Finish: grey dashed box captioned "Club photo", 140px tall, is the largest thing in the feed on phone and desktop; "Find a match" sits about 10px above "Next booking". Desktop right column ends at y 470, leaving 430px empty. **fail**
8. Desktop: sidebar with mark and name, two columns. **pass**
9. Believable: no. Biggest thing stopping it: the grey dashed "Club photo" placeholder.

Fixes:
- Make "Book a court" and "Find a match" two equal blocks side by side (each half width, 64px tall, "4 open" inside Find a match), as `style.md` Layout says.
- Render the next booking as the receipt strip: hairlines above and below, label and value pairs "When" / "Thu 10 Dec, 18:00 to 19:30", "Court" / "Court 3, indoor, 90 min", "Players" / "Level 3 to 4 · 2 of 4 seats joined", values in `--font-mono` right-aligned, seat circles and "Chat, 2 new" on the strip's last row. No card shadow.
- Desktop: move "Your game" to the right column above "From the club"; show "Matches played" / "38" and "Win rate" / "72%" as two separate label and value pairs.
- "Coming up" rows: set the times at `--text-md` regular, so only the next booking's time is at `--text-xl`. Better still, render "Coming up" as a two-row table (date and time, court, status) as `style.md` Desktop describes.
- Replace the dashed "Club photo" box with a 4:3 club photo frame on both posts, `--radius-sm`, filled with a drawn court-line SVG on `--color-surface-2`, no caption.
- Add `--space-6` above "Next booking".

Round 2 (2026-12-06):
3. Hierarchy: desktop, "38" and "72%" at about 40px bold are now the largest type on the page, with "Level 3.4" at 15px beneath. Competing: 38/72%, the Book a court block, the mono booking values, section headings. Four. **fail**
4. Content: "Your game" now in the right column, pairs split. Regressions: the level trend line is gone; "Level 3.4" is not the largest type in the card; the second "Coming up" row reads "Court 5" / "1 of 4 seats", dropping "Find a match" and "joined". **fail**
5. Principles: both posts now have photo frames; level badges on the booking seats; feed under the booking. **pass**
6. Distinct: Book a court and Find a match side by side, next booking drawn as the receipt strip (When, Court, Players, mono values). **pass**
7. Finish: phone, greeting at y 52 then the button blocks at y 60, "Next booking" 4px under the blocks; "Find a match" wraps to two lines and "4 open" stacks; the Players value wraps "joined" alone onto a second line. Desktop, "Your game" sits 2px above "Matches played" and reads as one label; photo frames are 350px tall grey boxes with a plain outline, the largest thing in the right column. **fail**
9. Believable: no. Biggest thing stopping it: the crushed top of the phone screen, header, buttons and heading touching.

Fixes (round 2):
- Stats card: "Your game" as the card heading with `--space-3` below; "Level 3.4" at `--text-3xl`, the largest in the card; "Matches played" / "38" and "Win rate" / "72%" at `--text-xl`; restore the 60px SVG polyline ending at 3.4.
- "Coming up" row two: court cell "Court 5, Find a match", status cell "1 of 4 seats joined".
- Phone: `--space-4` between the greeting and the button blocks, `--space-6` above "Next booking"; "Find a match" `white-space: nowrap` at `--text-md` with the "4 open" badge on one line.
- Receipt strip open seats: replace "+" with "Join" in dashed `--color-accent` circles, per principle 2.
- Photo frames: 16:9, max 220px tall on desktop.

### book
1. First glance: "Book a court" title, then the indigo "Thu 10" and "18:00". **pass**
2. Main action: "Book Court 3", full-width indigo block, 50px tall, at y 721 on phone; desktop full width of the right panel at y 671. **pass**
3. Hierarchy: title, selected tiles, receipt values. Three. **pass**
4. Content: "Split four ways: your share £7.00" is broken up. Phone shows only "Your share" / "£7.00"; "Split four ways" does not appear on phone at all. Desktop puts "Split four ways" as a column heading beside "Priya Shah (you)", whose row then has no amount, while the three "Open seat" rows show "£7.00". **fail**
5. Principles: time grid, struck-through 17:30 and 20:00, filled 18:00; money before the button, receipt strip directly above it; Open to players as one switch. Split payment is not one line in the receipt (see 4). The cancellation line under the button is hidden behind the phone tab bar. **fail**
6. Distinct: Signature receipt strip present as a ruled 2×2 grid with mono values; desktop has a receipt panel holding court, receipt, players and button. Reads as a receipt, which the other two do not. **pass**
7. Finish: desktop has a 110px empty band between the title and the "Date" label; the left column ends at y 590, leaving 310px empty. Phone, "Full, if cancelled before then" wraps to three lines in bold mono, and the terms line under the button is cut by the tab bar. **fail**
8. Desktop: sidebar, two columns, receipt panel on the right. **pass**
9. Believable: no. Biggest thing stopping it: the empty band under the title on desktop, which looks like a missing element.

Fixes:
- Receipt strip: label the second cell "Split four ways: your share" with "£7.00", on phone and desktop.
- Desktop players list: remove the "Split four ways" column heading; give "Priya Shah (you)" the same "£7.00" as the open seats.
- Remove the 110px top margin above the Date row on desktop, so the left column starts at y 120.
- Set the Refund value in `--font-body`, not bold mono, so it fits one line on desktop and two on phone.
- Phone: add `padding-bottom` equal to the tab bar height plus `--space-6`, and cut the space between the switch and the court row to `--space-4`, so the terms line ends above y 780.

Round 2 (2026-12-06):
4. Content: "Split four ways: your share" / "£7.00" on phone and desktop; Priya Shah (you) now shows £7.00; no stray column heading. **pass**
5. Principles: phone, receipt above the button, terms line visible at y 715 above the tab bar. Desktop, the Players rows sit between receipt and button but each carries £7.00, so they read as part of the money block. **pass**
7. Finish: Refund in body type, one line on desktop, two on phone. Not fixed: the 110px empty band between the title (y 85) and "Date" (y 230) on desktop. Desktop receipt cells are uneven: Total and Split squeezed into the left 230px, Cancel by and Refund one per row. **fail**
9. Believable: phone, yes. Desktop, no. Biggest thing stopping it: the empty band under the title.

Fixes (round 2):
- Remove the top margin above the desktop form so "Date" starts level with the top of the receipt panel (about y 120).
- Receipt grid: `grid-template-columns: 1fr 1fr` for all four cells, so Total, Split, Cancel by and Refund form an even 2×2.

### match
1. First glance: the bold title, then the uppercase mono statuses down the right edge of the team sheet, then the indigo "Join this match". **pass**
2. Main action: "Join this match", full width, 50px, at y 735 on phone; desktop full width of the right panel at y 588. **pass**
3. Hierarchy: title, seat names, receipt values. Three. **pass**
4. Content: all strings present. "Organiser, joined" is split into "3.4 · Organiser" and "JOINED", both words kept. Cost lines, receipt, button, terms line, "Declined", "Chat for this match" and both messages present; desktop team sheet is a two-by-two grid as asked. **pass**
5. Principles: every seat has a status word (JOINED, INVITED, NO ANSWER YET, JOIN, DECLINED ON MON 9 DEC); Maria stays under "Declined"; levels on every filled seat; total, charged now and cancel-by sit in the receipt strip above the button; chat under its own heading. **pass**
6. Distinct: Signature receipt strip above the button. Desktop team sheet is four bordered cards in a 2×2 grid with the status at the right, the same form as Market Blue's match. **fail**
7. Finish: desktop has the same 110px empty band under the title as book; the 2×2 seat cards touch vertically (0px gap) but sit 24px apart horizontally; the Refund value wraps to three lines in the desktop receipt. **fail**
8. Desktop: sidebar, two columns. **pass**
9. Believable: closest of the Ledger screens. Biggest thing stopping it: the empty band under the title on desktop.

Fixes:
- Desktop team sheet: render it as a table, as `style.md` Desktop describes: columns Player, Level, Status, four rows, hairline rules, levels and statuses in `--font-mono` right-aligned. Keep the 2×2 brief layout by splitting it into two two-row tables side by side, or keep the grid but drop the card borders and use hairlines between cells.
- Remove the 110px top margin above "Team sheet" on desktop.
- Set the Refund value in `--font-body` so it fits two lines.
- Use the same `--space-3` gap vertically and horizontally between seat cells.

Round 2 (2026-12-06):
6. Distinct: desktop team sheet unchanged, four bordered cards in a 2×2 with the status at the right, the same form as Market Blue's match. **fail**
7. Finish: none of the round 1 fixes landed. Desktop still has the 110px band between the subtitle (y 100) and "Team sheet" (y 215); seat cards still touch vertically (0px) but sit 24px apart horizontally; Refund is still bold mono over three lines on phone and desktop, and "Wed 9 Dec, 18:00" wraps on desktop. Phone, Join this match ends at y 785 against the tab bar and its terms line is behind it. **fail**
9. Believable: no. Biggest thing stopping it: the empty band under the title on desktop, plus the three-line bold Refund.

Fixes (round 2):
- Apply the round 1 fixes: team sheet as hairline table cells (no card borders), top margin removed, Refund in `--font-body`, `--space-3` gap both ways.
- Phone: `padding-bottom` equal to the tab bar height plus `--space-6`, and trim the receipt strip so the terms line ends above y 780.

## Market Blue

### home
1. First glance: the blue "Book a court" block, then "Good evening, Priya". **pass**
2. Main action: "Book a court", full-width blue block, 52px, at y 122 on phone; desktop 660×52 at y 154. **pass**
3. Hierarchy: greeting, Book a court, section headings. Inside the booking card, "Court 3, indoor, 90 min" is in 18px mono while the booking time is the smallest, greyest line in the card. **fail**
4. Content: the logo mark is a rounded square, not the round mark the brief asks for. Desktop "Level 3.4" is 18px mono, not the largest type in the stats card (the "Your game" heading is the same size). "Matches played 38" and "Win rate 72%" merged into one line. The level trend line is replaced by a tinted box captioned "Level trend, ends at 3.4". Second "Coming up" row reads "Find a match · Court 5" and "1 of 4 seats joined", not "Court 5, Find a match, 1 of 4 seats joined". **fail**
5. Principles: book-first and club brand are on the first screen; feed under the booking. `level-badge-avatars`: the booking card shows no players at all, and feed avatars have no level. **fail**
6. Distinct: reads as the same stack as both directions (header, filled button, outlined Find a match row with badge, booking card, feed). `style.md` says the control opens with a search and a court photo; neither is here, which is the one thing that would make it read as the market's layout. **fail**
7. Finish: two tinted placeholder blocks with captions ("Match photo", 140px; "Level trend, ends at 3.4", 60px); the tab bar is text only, no icons. Desktop, 180px empty under both columns. **fail**
8. Desktop: top navigation and two columns. The brief's Navigation section asks for a left sidebar on desktop for every style. **fail**
9. Believable: no. Biggest thing stopping it: the captioned placeholder blocks, especially the trend line drawn as a box of text.

Fixes:
- Draw the trend line as an inline SVG polyline ending at 3.4, 60px tall, stroke `--color-accent`, and set "Level 3.4" at `--text-2xl`.
- Split "Matches played 38" and "Win rate 72%" into two label and value pairs.
- Logo mark: `border-radius: 50%`.
- Booking card: time at `--text-lg` `--weight-strong` in `--font-body`; "Court 3, indoor, 90 min" at `--text-sm` muted; add four 32px seat circles (PS 3.4, TR 3.8, two open) above "Chat, 2 new".
- Feed avatars: add the level badge under each initials circle.
- Second "Coming up" row: "Court 5, Find a match, 1 of 4 seats joined" as one line.
- Add, per `style.md`, a search field and a 16:9 court photo block (tinted `--color-accent-soft`, no caption) between the header and the greeting.
- Tab bar: add a 22px line icon above each label.
- Desktop navigation: see the `style.md` change below.

Round 2 (2026-12-06):
3. Hierarchy: booking time now the strongest line in the card, court line smaller and muted. Greeting, Book a court, headings: three. **pass**
4. Content: round RP mark; "Level 3.4" largest in the stats card with a drawn trend line; pairs split; second "Coming up" row word for word. The extra Search field moves Book a court from y 122 to y 182 on phone and hides nothing. **pass**
5. Principles: book-first, brand and feed placement hold; booking seats show 3.4, 3.8 and two dashed Join. `club-feed`: posts have tinted "Match photo" placeholders and Maria's post has no photo at all. **fail**
6. Distinct: search field and a court photo block under the header, per `style.md`; reads as the market's layout, apart from both directions. **pass**
7. Finish: tab bar icons drawn. Still: "Court photo" and "Match photo" captions on tinted blocks (round 1 said no caption); the level chip under Alex's avatar stretches into a 40×120px column with "3 to / 4" wrapping; booking seat circles show levels only, no initials. Desktop sidebar nav renders as two rows, "Home Book" and "Matches Profile", because `.side nav` has no layout and its spans are inline. **fail**
8. Desktop: left sidebar with name, mark and the four destinations, two columns. The nav wrap is scored under 7. **pass**
9. Believable: no. Biggest thing stopping it: the captioned "Court photo" block in the middle of the next booking card.

Fixes (round 2):
- All three screens: `.side nav { display: flex; flex-direction: column; gap: var(--space-1); }` and `.side nav span { display: block; }`.
- Remove the "Court photo" and "Match photo" captions; draw a court-line SVG (`--color-accent` stroke on `--color-accent-soft`), 16:9; give Maria's post one too.
- Feed level chip: `white-space: nowrap; align-self: start`, a 20px pill at `--text-xs` under the avatar.
- Booking seats: initials inside (PS, TR), level as a badge under the circle.

### book
1. First glance: "Book a court", then the blue "Thu 10", "90 min" and "18:00" fills. **pass**
2. Main action: "Book Court 3", full-width blue block, 50px, at y 725 on phone; desktop full width of the right column at y 340. **pass**
3. Hierarchy: title, selected chips and tiles, button. Three. **pass**
4. Content: the "Open to players" switch is not drawn, and "2 free seats" is clipped to "2 free se" on phone and desktop. Desktop "Players" list is in the left column; the brief puts it in the right column. **fail**
5. Principles: time grid correct; money before the button, receipt card between the court row and the button; split as a receipt line; no fee in the line under the button. `open-court-separate`: there is no visible switch, only a label. Terms line under the button is half covered by the phone tab bar. **fail**
6. Distinct: generic market form (outlined tiles, filled blue selection, boxed receipt), different from Ledger's ruled strip and Clubhouse's rose pills. **pass**
7. Finish: the toggle `<span>` is inline, so its 44×26px size never applies and it renders as nothing; "2 free seats" overflows and is clipped. Desktop right column ends at y 425, 470px empty under it. **fail**
8. Desktop: top navigation and two columns; brief asks for a left sidebar. **fail**
9. Believable: no. Biggest thing stopping it: "Open to players" with no switch and a clipped "2 free se".

Fixes:
- `.switch .toggle`: add `display: inline-block; vertical-align: middle;` so the 44×26px pill draws; give the right-hand span `display: flex; align-items: center; gap: var(--space-2); white-space: nowrap`.
- Desktop: move the "Players" list into the right column under the terms line.
- Phone: add `padding-bottom` equal to the tab bar height plus `--space-6`.

Round 2 (2026-12-06):
4. Content: switch drawn, "2 free seats" in full, Players list in the right column under the terms line, Refund line word for word. **pass**
5. Principles: switch visible; receipt between court row and button; terms line fully visible on phone at y 715. **pass**
7. Finish: desktop sidebar nav wraps into two rows ("Home Book" / "Matches Profile"), with the active "Book" pill floating mid-row. **fail**
8. Desktop: left sidebar, two columns. Nav wrap scored under 7. **pass**
9. Believable: phone, yes. Desktop, no. Biggest thing stopping it: the wrapped sidebar nav.

Fixes (round 2):
- Same `.side nav` fix as home.

### match
1. First glance: the bold title, then the four seat cards; the dashed "Open seat" card stands out. **pass**
2. Main action: "Join this match" is a full-width blue block at y 787 on phone, with only its top 20px above the tab bar and its label hidden. Desktop, full width of the right column at y 294. **fail**
3. Hierarchy: title, seat names, button. Three. **pass**
4. Content: all strings present, "Priya Shah: paid" shown as "Priya Shah" / "paid". Desktop team sheet is two-by-two. **pass**
5. Principles: every seat says its status in words; Maria stays under "Declined"; levels on every avatar. `money-before-the-button`: the cost card sits above the button but the cancel-by time appears only below it. **fail**
6. Distinct: as a control it reads differently from Clubhouse's seat circles. It shares its form with Ledger's match (rows on phone, bordered 2×2 cards on desktop); that fix is on Ledger's side. **pass**
7. Finish: phone, button cut off by the tab bar. Desktop, the left column ends at y 455 and the right at y 515, leaving about 400px empty. **fail**
8. Desktop: top navigation and two columns; brief asks for a left sidebar. **fail**
9. Believable: no. Biggest thing stopping it: the Join button hidden under the tab bar on phone.

Fixes:
- Phone: cut the seat cards to 56px tall (avatar 36px, status on the same line as the name) so "Join this match" ends above y 790; add `padding-bottom` equal to the tab bar height plus `--space-6`.
- Cost card: add "Cancel by" / "Wed 9 Dec, 18:00" as the last row, above the button.
- Desktop: move "Chat for this match" into the left column under "Declined" to balance the columns, or widen the chat messages to fill the right column down to y 700.

Round 2 (2026-12-06):
1. First glance (changed by the fix): phone now runs title, Cost card, Join this match, then the team sheet from y 432. The eye lands on the cost and the button before seeing who is in the match, the reverse of the brief's purpose. **fail**
2. Main action: "Join this match", full width, 44px, at y 321 on phone; desktop full width of the right column at y 231. **pass**
5. Principles: "Cancel by" / "Wed 9 Dec, 18:00" is the last row of the cost card, above the button. **pass**
7. Finish: desktop sidebar nav wraps, and the active "Matches" pill covers the lower half of "Home". Level badges overlap the bottom of the avatar circles. Each seat states its status twice ("Joined" under the name and again at the right). **fail**
8. Desktop: left sidebar, two columns. Nav wrap scored under 7. **pass**
9. Believable: phone, yes. Desktop, no. Biggest thing stopping it: the wrapped nav with "Home" half hidden.

Fixes (round 2):
- Phone order: title, team sheet, Cost card, button, terms, Declined, chat. Seat rows 52px (36px avatar), status once, at the right; this keeps the button above y 780.
- Badge: place the level under the avatar, not over its edge.
- Same `.side nav` fix as home.

## Shared fixes (style.md and all screens)

- **Phone tab bar overlap, all three styles.** On every phone screen the page has no bottom padding for the fixed tab bar, and on four screens (Clubhouse book, Ledger book, Market Blue book and match) the primary button or its terms line is behind it in the first viewport. Each writer should add `padding-bottom: calc(<tab bar height> + var(--space-6))` to the page and keep the primary action above y 780.
- **Clubhouse `style.md`.** The Signature team sheet is only fully drawn on match. Add to Components: the booking card version (four 48px circles, badge under the circle, open seat dashed with "Join") and say the Players list on book uses it too. Fix the snippet's `.seat b` so the badge sits below the circle, not overlapping it.
- **Ledger `style.md`.** Add the home version of the receipt strip (When, Court, Players, Chat) to Components, since home has no money in the brief but the Signature should still be on it. Add a desktop table snippet for the team sheet and "Coming up".
- **Market Blue `style.md`.** Desktop section says top navigation, which contradicts the brief's Navigation (left sidebar on every screen). Change it to a left sidebar with the club's name and the four destinations, and update all three screens to match.
- **Refund value, all styles that use bold mono.** "Full, if cancelled before then" is a sentence, not a figure; set it in `--font-body` in Clubhouse and Ledger.

## Round 2 summary (2026-12-06)

Fresh captures at 390×844 and 1440×900, viewport and full page. Only round 1 fails were re-scored, plus anything the fixes changed. One change of standard: a desktop page that simply ends above y 900 is no longer counted as an empty area under question 7; holes inside the layout still are.

- **Clubhouse**, 6 fails left (home 1 and 7; book 4, 5 and 7; match 4). Seat circles, photos and the tab bar overlap are fixed. New faults: book's desktop Players list is drawn twice, and match lost its "Declined" heading.
- **Ledger**, 6 fails left (home 3, 4 and 7; book 7; match 6 and 7). Home's receipt strip and side-by-side buttons landed, but the stats card lost its trend line and "Coming up" lost words. Match took none of its round 1 fixes, and book still has the 110px band under the title.
- **Market Blue**, 5 fails left (home 5 and 7; book 7; match 1 and 7). Content, switch, trend line and the left sidebar landed. The sidebar's nav wraps into two rows on all three desktop screens (one CSS rule), and the photo blocks still carry captions.

Most serious: Ledger match, where none of the round 1 fixes were applied.
