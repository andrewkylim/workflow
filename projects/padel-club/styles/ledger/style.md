# Ledger

Plain and accountable, like a good receipt. Every price, fee and cancellation rule is written down before anyone is asked to press a button.

**Why:** serves `money-before-the-button` and `price-stated-plainly`. The market hides prices (`hidden-price`), charges fees players didn't expect (`price-on-row`, `cancel-cost-hesitation`) and splits payments by bank transfer (`group-booking-split`). This direction answers all three by putting the money first.

**Signature:** the receipt strip. Every booking and every payment screen ends with a strip showing the total, what is charged now, the cancel-by time and any refund. The strip is the same on every screen, so people learn where to look.

## Layout
- Home opens with the club's name, then Book a court and Find a match as two equal blocks, then the next booking as a receipt strip.
- Surfaces are `--color-surface` on `--color-bg`, separated by `--color-border` hairlines. Cards use `--radius-md` and almost no shadow.
- Bottom tab bar on phone: Home, Book, Matches, Profile (`bottom-tab-bar`).
- Dense where it helps: booking lists are tables with aligned times and amounts.

## Type
- Display: Schibsted Grotesk at `--weight-display`, tight tracking, for screen titles and the total on a receipt.
- Body: Public Sans at `--weight-body`. Labels at `--text-sm` in `--color-text-muted`.
- Every amount, time and fee uses `--font-mono` and sits right-aligned, so columns can be compared at a glance.

## Colour
- Background is a cool off-white. Indigo (`--color-accent`) marks the primary action and the selected slot. Everything else is ink on white.
- `--color-positive` for paid, `--color-negative` for a failed or charged cancellation. Never use colour alone; pair it with a word.

## Components
- **Primary button with terms** (`price-on-row`, `cancel-cost-hesitation`): the button is labelled with the amount, and a terms line sits directly under it.
  ```html
  <button class="primary">Book for £30.00</button>
  <p class="terms">Charged now £30.00 · free cancellation until Sat 16:00</p>
  ```
  ```css
  .primary { display:block; width:100%; padding:var(--space-4); border:0; border-radius:var(--radius-md);
    background:var(--color-accent); color:var(--color-accent-text); font:var(--weight-strong) var(--text-md) var(--font-body); }
  .terms { margin:var(--space-2) 0 0; font:var(--text-sm) var(--font-body); color:var(--color-text-muted); }
  ```
- **Receipt strip** (`price-on-row`, `group-booking-split`): the Signature. Total, charged now, cancel-by time and refund in one row.
  ```html
  <dl class="receipt"><div><dt>Total</dt><dd>£30.00</dd></div><div><dt>Charged now</dt><dd>£15.00</dd></div><div><dt>Cancel by</dt><dd>Sat 16:00</dd></div></dl>
  ```
  ```css
  .receipt { display:flex; gap:var(--space-5); padding:var(--space-3) var(--space-4); border-top:var(--border-width) solid var(--color-border); border-bottom:var(--border-width) solid var(--color-border); margin:0; }
  .receipt dt { font:var(--text-xs) var(--font-body); color:var(--color-text-muted); }
  .receipt dd { margin:0; font:var(--weight-strong) var(--text-md) var(--font-mono); }
  ```
- **Seat status row** (`invite-status-lost`): one row per invited player with a word for the status, not just a colour.
  ```html
  <li class="seat-row"><span>Maria S.</span><span class="status">Declined</span></li>
  ```
  ```css
  .seat-row { display:flex; justify-content:space-between; padding:var(--space-3) 0; border-bottom:var(--border-width) solid var(--color-border); list-style:none; }
  .status { font:var(--text-xs) var(--font-mono); color:var(--color-text-muted); text-transform:uppercase; }
  ```
- **Bottom tab bar** (`bottom-tab-bar`): four items, labelled, with the active one in `--color-accent`.

## Imagery
No screens exist yet, so no pictures are drawn. Club photos only where the club supplies them, in a 4:3 frame with `--radius-sm`. Icons are line icons drawn inline. Drawn assets, if any, go in `projects/padel-club/assets/ledger/` when the mockups are made.

## Desktop
Left sidebar with the club's name and the four destinations. Bookings become a table: time, court, players, total and cancel-by in columns. A receipt panel sits to the right of the selected booking.

## Avoid
- Decorative photos above the booking.
- Prices that appear only after a tap.
- Colour as the only status signal.
- Serif or script type, and gradients.
