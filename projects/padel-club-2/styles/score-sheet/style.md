# Score Sheet

A scorecard. Every seat is a row with a status and a level in fixed columns, and the numbers are tall and condensed like a scoreboard.

**Why:** serves `seat-status` and `level-everywhere`. Competitors show a seat as an avatar with no status (`invite-status-lost`) and keep levels small (`level-badge-avatars`). This sheet keeps every status and every decline in a column, with the level set as large as the name.

**Signature:** every match is a scorecard. One row per seat, with fixed columns for the seat, the player, the level and the status, and a green rule under the header that carries the match's level range.

**Icons:** Phosphor, bold weight: heavy marks that match the condensed numbers. `npm run icon -- <name> --weight bold`.

**Colour from:** the green of the printed scorecard in `score-sheet-41790fac`, taken as the accent at its own value, `#006030`. The page is the pale green-grey of a card, with near-black ink from the same card.

## Layout
- **Phone:** the next match at the top as a scorecard: the header row with the level range and the time, then one row per seat. Below it, the booking: a grid of times across the top and courts down the side, each cell a tick, a cross or blank.
- Rows and columns are hairlines (`--border-width`). Nothing is rounded beyond `--radius-md`. Numbers align right in fixed-width columns.
- **Bottom bar** (`bottom-tab-bar`): four items, Home, Book, Matches, Profile, in capitals at `--text-xs`.
- **Desktop:** a wide scorecard across the top of the home, with two columns beneath: the booking grid on the left, the player's trend on the right.

## Type
- **Display:** Big Shoulders Display at `--weight-display` (800) in capitals. Scores, levels and the match's time are the biggest things on the card.
- **Body:** Source Sans 3 at `--weight-body`. Names and rules.
- **Mono:** Roboto Mono for the grid's numbers and the status codes.

## Colour
Pale card and near-black ink, with one scorecard green. The accent marks the primary action, the header rule and the ticks in the grid. `--color-positive` is for a seat that is in; `--color-negative` for a declined seat. `--color-chart-4` (ochre) is used once per screen, for a level that changed.

## Components
- **Primary button** (`cancel-cost-hesitation`): a square bar that states the court, the time and the price in one line, with the cancellation rule beneath it.
  ```html
  <button class="primary">Book Court 2, 18:00, £32</button>
  <p class="terms">Free cancellation until 24 hours before</p>
  ```
  ```css
  .primary { display:block; width:100%; padding:var(--space-4); border:0; border-radius:var(--radius-sm);
    background:var(--color-accent); color:var(--color-accent-text);
    font-family:var(--font-display); font-weight:var(--weight-display); font-size:var(--text-lg); text-transform:uppercase; letter-spacing:var(--tracking-display); }
  .terms { margin:var(--space-2) 0 0; font-size:var(--text-xs); color:var(--color-text-muted); }
  ```
- **Scorecard row** (`invite-status-lost`, `level-badge-avatars`): one row per seat, with the status in the last column, and a declined row stays on the card.
  ```html
  <div class="row" data-status="declined"><span>3</span><span>Tom</span><span>3.8</span><span>DECLINED 12:40</span></div>
  ```
  ```css
  .row { display:grid; grid-template-columns:var(--space-7) 1fr var(--space-8) auto; align-items:center;
    padding:var(--space-3) var(--space-4); border-bottom:var(--border-width) solid var(--color-border); font-family:var(--font-body); }
  .row span:nth-child(3) { font-family:var(--font-display); font-weight:var(--weight-display); font-size:var(--text-xl); text-align:right; }
  .row[data-status="declined"] { color:var(--color-negative); }
  .row[data-status="open"] { color:var(--color-text-muted); }
  ```
- **Scoring grid** (`time-grid-duration`): times across, courts down. A booked cell is a tick, a taken cell is a cross, a selected cell fills with the accent.
  ```html
  <div class="cell tick">✓</div><div class="cell selected">18:30</div>
  ```
  ```css
  .cell { padding:var(--space-2); text-align:center; font-family:var(--font-mono); font-size:var(--text-sm);
    border:var(--border-width) solid var(--color-border); }
  .cell.tick { color:var(--color-positive); }
  .cell.selected { background:var(--color-accent); color:var(--color-accent-text); }
  ```
- **Tally stats** (`stats-trend`): the profile's played, won and the last five results, with the level set largest.
  ```html
  <section class="tally"><p class="level">4.1</p><p>Played 24, won 13</p><p class="last">W W L W L</p></section>
  ```
  ```css
  .tally { padding:var(--space-5); background:var(--color-surface); border-top:var(--space-1) solid var(--color-accent); }
  .tally .level { margin:0; font-family:var(--font-display); font-weight:var(--weight-display); font-size:var(--text-4xl); line-height:var(--leading-tight); }
  .tally .last { font-family:var(--font-mono); letter-spacing:var(--tracking-display); color:var(--color-text-muted); }
  ```

## Imagery
None. The scorecard is drawn with CSS and text. No photography and nothing in `assets/`. Icons are inline SVG.

## Desktop
A wide scorecard across the top of the home. Beneath it, the booking grid on the left, and the player's trend card on the right, with the last five results set in a row.

## Avoid
Avatars without a status, rounded pills, photos of stadiums, gradients, decorative shadows, and any seat with no status on the card.
