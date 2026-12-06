# Clay Court

A clubhouse on a warm evening: a serif masthead, the red of the clay, and the club's name on every screen.

**Why:** serves `club-hosts` and `level-everywhere`. Every competitor leads with its product in blue, green or navy (`home-book-first`, `platform-headline`), so a club that puts its own name and clay first stands apart. The level sits on the player the way a club's ranking board would show it.

**Signature:** a red band across the top of every screen, with the club's name set in the display serif and the court you are on set into it.

**Icons:** Phosphor, duotone weight: warm and soft, like the clubhouse. `npm run icon -- <name> --weight duotone`.

**Colour from:** the red clay in `clay-court-a31f3312` (the court under the net), darkened to the accent for contrast. The paper is the pale peach of the sunlit court in `clay-court-0156fd60`, tinted towards it.

## Layout
- **Phone:** the signature band at the top. Under it, the home's first card is the next booking, pinned like a notice on a board, then the club's feed of played matches. A four-item bottom bar (`bottom-tab-bar`) on every main screen: Home, Book, Matches, Profile.
- Cards are surfaces with a one-pixel border and `--radius-md` corners. Headings are large display serif, often the biggest thing on the screen.
- **Desktop:** a left rail with the club's name at the top. The main column shows the notice board in two columns. The court timetable sits on the right.

## Type
- **Display:** Fraunces at `--weight-display`. The club's name, headings and big numbers such as a level.
- **Body:** DM Sans at `--weight-body`, with `--weight-strong` for prices and buttons.
- **Labels:** DM Mono at `--text-xs` for times, court numbers and levels.

## Colour
Paper and clay. The accent appears on the band, the primary button, the selected time and a level badge, and nowhere else. `--color-positive` marks a booking that is paid.

## Components
- **Primary button** (`cancel-cost-hesitation`, `price-on-row`): full width on the phone, `--radius-md` corners, the label is the verb and the price, and the terms sit on one line beneath.
  ```html
  <button class="primary">Book Court 2, £32</button>
  <p class="terms">Free cancellation until 24 hours before</p>
  ```
  ```css
  .primary { display:block; width:100%; padding:var(--space-4); border:0; border-radius:var(--radius-md);
    background:var(--color-accent); color:var(--color-accent-text);
    font-family:var(--font-body); font-weight:var(--weight-strong); font-size:var(--text-md); }
  .terms { margin:var(--space-2) 0 0; text-align:center; font-size:var(--text-xs); color:var(--color-text-muted); }
  ```
- **Notice card** (`home-book-first`, `club-feed`): the next booking, pinned to the top of home with a small mark.
  ```html
  <article class="notice"><span class="pin"></span><h3>Thursday, 18:00</h3><p>Court 2 with Maya and Tom</p></article>
  ```
  ```css
  .notice { position:relative; padding:var(--space-5); background:var(--color-surface);
    border:var(--border-width) solid var(--color-border); border-radius:var(--radius-md); box-shadow:var(--shadow-sm); }
  .pin { position:absolute; top:calc(var(--space-2) * -1); left:50%; width:12px; height:12px; border-radius:50%; background:var(--color-accent); }
  ```
- **Court timetable** (`time-grid-duration`): courts as rows, times across. Taken slots are muted and struck through; the selected slot takes the accent.
  ```html
  <div class="slot taken">18:00</div>
  <div class="slot selected">18:30</div>
  ```
  ```css
  .slot { padding:var(--space-3); text-align:center; font-family:var(--font-mono); font-size:var(--text-sm);
    border:var(--border-width) solid var(--color-border); border-radius:var(--radius-sm); }
  .slot.taken { color:var(--color-text-muted); text-decoration:line-through; }
  .slot.selected { background:var(--color-accent); color:var(--color-accent-text); border-color:var(--color-accent); }
  ```
- **Level badge** (`level-badge-avatars`): a small round badge with the level in DM Mono, on the avatar's bottom corner.
  ```html
  <span class="avatar">MT<b class="level">3.8</b></span>
  ```
  ```css
  .avatar { position:relative; display:inline-grid; place-items:center; width:var(--space-8); height:var(--space-8);
    border-radius:50%; background:var(--color-surface-2); font-family:var(--font-body); font-weight:var(--weight-strong); }
  .level { position:absolute; right:calc(var(--space-1) * -1); bottom:calc(var(--space-1) * -1); padding:0 var(--space-1);
    border-radius:var(--radius-pill); background:var(--color-accent); color:var(--color-accent-text);
    font-family:var(--font-mono); font-size:var(--text-xs); font-weight:400; }
  ```

## Imagery
One photograph: `assets/clay-court/clay-court-clay.jpg`, a player on clay in warm light. On the home screen it sits as a 180px strip under the band, cropped tight, with a 15% accent tint. Credit it in the screen's footer line. See `assets/README.md`.

## Desktop
The band runs across the top. The left rail carries the club's name in the display serif and the four main places. Two columns of notices fill the middle, and the timetable runs down the right.

## Avoid
Blue, green or navy; sans-only headings; gradients; icon-only tabs; a screen that does not show the club's name; drop shadows beyond `--shadow-sm`.
