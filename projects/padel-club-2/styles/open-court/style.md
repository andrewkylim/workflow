# Open Court

A court you can open with one switch. Bright, quick and social: the seats fill as friends join, and every tile says how many spots are left.

**Why:** serves `open-in-one-step` and `seat-status`. Competitors make opening a court a second job (`open-court-separate`), and a declined invite disappears (`invite-status-lost`). Here the switch sits on the booking, and every seat is a dot that is open, invited or filled.

**Signature:** four seat dots on every court tile and every match. A dot fills violet when a player joins, stays dashed while it is open and turns to a cross when someone declines.

**Icons:** Phosphor, fill weight: solid and quick to read at a glance. `npm run icon -- <name> --weight fill`.

**Colour from:** the violet of the neon course in `score-sheet-70319878` (now filed under the open-court board), taken as the accent. The paper is a lilac-tinted white from the same photograph's light, so the page feels bright without being flat white.

## Layout
- **Phone:** home is a "Play now" board: courts as large tiles, each with its time, its spots left and the open chip. Below the tiles, the next match with its four seat dots. Booking is one sheet: the time grid, then a single **Open to players** switch, then the Book button.
- Tiles are `--radius-lg` surfaces with `--shadow-sm`. There are no hairlines between sections; the spacing does the separating.
- **Bottom bar** (`bottom-tab-bar`): four icons with labels, Home, Book, Matches, Profile. The active item takes the accent and a soft pill behind it.
- **Desktop:** a tile grid for the day, four courts across, with the booking sheet slid out from the right. The seat dots scale up on the match view.

## Type
- **Display:** Outfit at `--weight-display` (800). Headings and the court numbers are set big and heavy.
- **Body:** Karla at `--weight-body` (500). Short, warm lines, such as invitations and seat names.
- **Mono:** Space Mono for times and prices, `--text-sm`.

## Colour
White and lilac on a bright page. The violet accent marks the open switch, the primary button and the filled seat dots. `--color-positive` is for a seat that is confirmed. `--color-chart-3` (amber) is the one warm colour, for a spot that is nearly full.

## Components
- **Primary button** (`cancel-cost-hesitation`, `open-court-separate`): full width, a pill, and the label says both steps: book and open.
  ```html
  <button class="primary">Book and open to players</button>
  <p class="terms">Free cancellation until 24 hours before</p>
  ```
  ```css
  .primary { display:block; width:100%; padding:var(--space-4); border:0; border-radius:var(--radius-pill);
    background:var(--color-accent); color:var(--color-accent-text);
    font-family:var(--font-display); font-weight:var(--weight-display); font-size:var(--text-md); }
  .terms { margin:var(--space-2) 0 0; text-align:center; font-size:var(--text-xs); color:var(--color-text-muted); }
  ```
- **Court tile** (`home-book-first`): a tile on the Play now board, with the spots left in a chip.
  ```html
  <article class="tile"><h3>Court 3</h3><p>18:00 · 60 min</p><span class="chip">2 spots left</span></article>
  ```
  ```css
  .tile { padding:var(--space-5); background:var(--color-surface); border-radius:var(--radius-lg); box-shadow:var(--shadow-sm); }
  .chip { display:inline-block; margin-top:var(--space-3); padding:var(--space-1) var(--space-3); border-radius:var(--radius-pill);
    background:var(--color-accent-soft); color:var(--color-accent); font-family:var(--font-mono); font-size:var(--text-xs); }
  ```
- **Open switch** (`open-court-separate`): one switch on the booking, with the free seats beside it.
  ```html
  <label class="open-switch"><input type="checkbox" checked> Open to players <span>2 seats free</span></label>
  ```
  ```css
  .open-switch { display:flex; align-items:center; gap:var(--space-3); padding:var(--space-4); border-radius:var(--radius-lg);
    background:var(--color-surface-2); font-weight:var(--weight-strong); }
  .open-switch input { accent-color:var(--color-accent); width:var(--space-6); height:var(--space-6); }
  .open-switch span { margin-left:auto; font-family:var(--font-mono); font-weight:400; color:var(--color-text-muted); }
  ```
- **Seat dots** (`invite-status-lost`, `level-badge-avatars`): four dots, one per seat. Filled is joined, dashed is open, a cross is declined. The level sits under a filled dot.
  ```html
  <div class="seats"><i class="joined"></i><i class="joined"></i><i class="open"></i><i class="declined"></i></div>
  ```
  ```css
  .seats { display:flex; gap:var(--space-2); }
  .seats i { width:var(--space-5); height:var(--space-5); border-radius:50%; border:var(--border-width) solid var(--color-accent); }
  .seats .joined { background:var(--color-accent); }
  .seats .open { border-style:dashed; background:transparent; }
  .seats .declined { border-color:var(--color-negative); background:var(--color-negative); }
  ```

## Imagery
One photograph: `assets/open-court/open-court-doubles.jpg`, mixed doubles on a grass court. It sits as the top of the Play now board, cropped wide, with a violet tint at 20%. Credit it in the footer line. See `assets/README.md`.

## Desktop
A tile grid for the day across the top, with the booking sheet sliding out from the right. The match view widens the seat dots and puts the four players' names beside them.

## Avoid
Grey and muted greys for the main surfaces, long paragraphs, separators where spacing would do, anything that buries the switch, and any seat with no status.
