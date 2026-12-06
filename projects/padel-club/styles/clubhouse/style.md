# Clubhouse

Warm and social, like the club's own bar and noticeboard, in blush and rose. The app should feel like the place people already go on a Thursday, not a booking system bolted onto a club.

**Why:** serves `club-is-the-brand` and `every-seat-says-who`. The market is blue, green and near-black with a court photo on top. Clubs show a branded app as an offer (`club-branded-app`), and no player app makes the club's own people the centre of the screen. This direction does.

**Signature:** the team sheet. Every match card has four seat circles across its top. A filled seat shows the player's avatar with its level badge, and an open seat is a dashed circle reading Join. The same card appears on home, in bookings and in the club feed.

## Layout
- Home opens with the club's name and logo in the header, then the two entry actions (`home-book-first`), then the next booking card, then the club feed.
- Cards are `--color-surface` on `--color-bg`, `--radius-md`, `--shadow-sm`. Use `--color-surface-2` for grouped rows.
- Bottom tab bar on phone: Home, Book, Matches, Profile (`bottom-tab-bar`).
- Generous space between sections (`--space-6` and up). Nothing is squeezed.

## Type
- Display: Young Serif at `--weight-display`, sentence case, for the club name, screen titles and the next booking's time.
- Body: Nunito Sans at `--weight-body`. Labels at `--text-sm` in `--color-text-muted`.
- Numbers in court times and levels use `--font-mono` so they line up.

## Colour
- Background is a blush off-white, tinted towards the rose accent. Rose (`--color-accent`) is used only for the primary action, the selected time and the current level badge.
- Level badges are `--color-accent-soft` with `--color-text` numbers. Positive states use `--color-positive`.

## Components
- **Primary button** (`home-book-first`): full width, pill, rose. Label is the verb: "Book a court", "Join this match".
  ```html
  <button class="primary">Book a court</button>
  ```
  ```css
  .primary { display:block; width:100%; padding:var(--space-4); border:0; border-radius:var(--radius-pill);
    background:var(--color-accent); color:var(--color-accent-text); font:var(--weight-strong) var(--text-md) var(--font-body); }
  ```
- **Team sheet, match card** (`level-badge-avatars`, `invite-status-lost`): four seats across the top of a match card. A filled seat shows initials with its level badge inside the circle; the name and status sit under the circle. An open seat is a dashed circle reading Join. On desktop the seats form a two-by-two grid.
  ```html
  <div class="seats">
    <div class="seat-cell"><span class="seat filled"><span>PS<b>3.4</b></span></span><span class="name">Priya Shah</span><small>Organiser, joined</small></div>
    <div class="seat-cell"><span class="seat open">Join</span><span class="name">Open seat</span><small>Join</small></div>
  </div>
  ```
  ```css
  .seats { display:grid; grid-template-columns:repeat(4,1fr); gap:var(--space-2); }
  .seat-cell { display:grid; justify-items:center; align-content:start; gap:var(--space-1); text-align:center; }
  .seat { width:56px; aspect-ratio:1; border-radius:50%; display:grid; place-items:center; font:var(--weight-strong) var(--text-sm) var(--font-body); }
  .seat.filled { background:var(--color-surface-2); }
  .seat.open { border:var(--border-width) dashed var(--color-accent); color:var(--color-accent); font:var(--weight-strong) var(--text-xs) var(--font-body); }
  .seat b { font:var(--text-xs) var(--font-mono); background:var(--color-accent-soft); padding:0 var(--space-1); border-radius:var(--radius-sm); }
  .seat-cell small { font:var(--text-xs) var(--font-body); color:var(--color-text-muted); }
  ```
- **Team sheet, booking card** (`level-badge-avatars`): the same seats on home's next-booking card, with the level badge below the circle so it never covers the initials. Filled seats show initials; open seats are dashed and read Join.
  ```html
  <div class="seats">
    <div class="seat-cell"><span class="seat filled">PS</span><b>3.4</b></div>
    <div class="seat-cell"><span class="seat open">Join</span></div>
  </div>
  ```
  ```css
  .seats { display:flex; gap:var(--space-3); }
  .seat-cell { display:grid; justify-items:center; gap:var(--space-1); }
  .seat { width:48px; aspect-ratio:1; border-radius:50%; display:grid; place-items:center; font:var(--weight-strong) var(--text-sm) var(--font-body); }
  .seat-cell b { font:var(--text-xs) var(--font-mono); background:var(--color-accent-soft); padding:0 var(--space-1); border-radius:var(--radius-sm); }
  ```
- **Players list, booking screen** (`open-court-separate`): the same seat markup as the booking card, in the desktop right column under the receipt. Each seat carries its name as a caption under the circle, and the badge goes below as well: "Priya Shah (you)" filled, then "Open seat" dashed circles reading Join.
- **Club feed post** (`club-feed`): a card with a 16:9 photo frame (a tinted `--color-accent-soft` block with a drawn court line, no caption), the players' names and a like count, and the same seat row at 32px beneath the photo. Posts are about matches the club hosted.
  ```html
  <article class="post"><p><strong>Alex D.</strong> played at <strong>Sports Club</strong></p><p class="meta">Level 3 to 4 · 145 likes</p></article>
  ```
  ```css
  .post { background:var(--color-surface); border-radius:var(--radius-md); padding:var(--space-4); box-shadow:var(--shadow-sm); }
  .post .meta { color:var(--color-text-muted); font-size:var(--text-sm); }
  .photo { aspect-ratio:16/9; border-radius:var(--radius-md); background:color-mix(in srgb, var(--color-accent-soft) 70%, var(--color-surface-2)); }
  ```
- **Time tile grid** (`time-grid-duration`): duration chips above, then a three-column grid of tiles. Taken slots are struck through; the selected slot fills with rose.
  ```css
  .slots { display:grid; grid-template-columns:repeat(3,1fr); gap:var(--space-2); }
  .slot { padding:var(--space-3); border-radius:var(--radius-sm); background:var(--color-surface); border:var(--border-width) solid var(--color-border); font:var(--text-sm) var(--font-mono); }
  .slot[aria-selected="true"] { background:var(--color-accent); color:var(--color-accent-text); }
  .slot[disabled] { text-decoration:line-through; color:var(--color-text-muted); }
  ```
## Imagery
No screens exist yet, so no pictures are drawn. Club photos come from the club and are shown in a 16:9 frame with `--radius-md`. No stock photos and no competitor art. Drawn assets, if any, go in `projects/padel-club/assets/clubhouse/` when the mockups are made.

## Desktop
Left sidebar with the club's logo and the same four destinations. Home becomes two columns: the booking card and matches on the left, the club feed on the right. The team sheet is a row of match cards.

## Avoid
- Blue or green as the main colour: the market already has both.
- Pure black or pure white backgrounds.
- Uppercase display type and hard edges.
- Icon-only buttons with no label on the primary action.
