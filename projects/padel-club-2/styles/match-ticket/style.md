# Match Ticket

A printed ticket. Exact, plain numbers, a perforated stub, and the cancellation rule set in the same voice as the price.

**Why:** serves `money-before-commit` and `seat-status`. Competitors hide or qualify their prices (`hidden-price`) and make cancelling feel costly (`cancel-cost-hesitation`). This style prints every line of a booking before the button, and it keeps each seat's status on the printed sheet.

**Signature:** every booking is a printed ticket with a dashed perforation and a stub. The stub carries the total and the last time to cancel for free, on the home screen as well as the booking.

**Icons:** Phosphor, regular weight: plain printed marks, like a ticket's. `npm run icon -- <name> --weight regular`.

**Colour from:** the blue-black ink on the printed receipts in `match-ticket-1643effd`. No photo's blue clears every competitor, so the accent is the nearest clear colour from `npm run palette`, `#291174`, which keeps the ink's feel. The paper is a cool grey-white, not the cream of the receipts, so the numbers read as data.

## Layout
- **Phone:** the home's first thing is the next booking as a ticket, stub at the bottom. The booking screen is a single column of receipt lines: court, time, price, fee, charged now, with the Book button at the foot.
- Everything sits on a hairline grid. Use `--border-width` rules, not cards with shadows. Each section is separated by a dashed line.
- Labels and times are set in the mono face in capitals.
- **Bottom bar** (`bottom-tab-bar`): four items, Home, Book, Matches, Profile, in capitals at `--text-xs`.
- **Desktop:** a two-column ticket. The booking ticket sits on the left with the stub across its foot; the seat list is on the right, with the price lines beneath.

## Type
- **Display:** Hanken Grotesk in capitals at `--weight-display`, letter-spaced. Court names, the total, the headings.
- **Body:** IBM Plex Sans at `--weight-body`, for rules and names. Amounts use `--weight-strong` and tabular figures.
- **Mono:** JetBrains Mono for times, booking numbers and the stub's codes.

## Colour
White on paper, with blue-black ink and one indigo accent. The accent marks the primary action, the total and the selected time. `--color-positive` is paid, and `--color-negative` is cancelled.

## Components
- **Primary button** (`cancel-cost-hesitation`, `price-on-row`): a square button with the amount in the label and the cancellation line beneath it in one sentence.
  ```html
  <button class="primary">Pay £32.00 and book</button>
  <p class="terms">Free cancellation until 18:00 on Wednesday</p>
  ```
  ```css
  .primary { display:block; width:100%; padding:var(--space-4); border:0; border-radius:var(--radius-md);
    background:var(--color-accent); color:var(--color-accent-text);
    font-family:var(--font-display); font-weight:var(--weight-display); font-size:var(--text-md); text-transform:uppercase; letter-spacing:var(--tracking-display); }
  .terms { margin:var(--space-2) 0 0; font-size:var(--text-xs); color:var(--color-text-muted); }
  ```
- **Booking ticket** (`home-book-first`): the next booking, with the stub carrying the total.
  ```html
  <article class="ticket"><div class="main"><h3>Court 2</h3><p>Thu 14 Dec, 18:00 to 19:30</p></div><div class="stub">£32.00</div></article>
  ```
  ```css
  .ticket { display:grid; grid-template-columns:1fr auto; background:var(--color-surface);
    border:var(--border-width) solid var(--color-text); border-radius:var(--radius-lg); }
  .main { padding:var(--space-5); }
  .stub { padding:var(--space-5); border-left:var(--border-width) dashed var(--color-border);
    font-family:var(--font-mono); font-weight:var(--weight-strong); align-self:center; }
  ```
- **Price lines** (`price-on-row`, `no-commission-claim`): what is charged, as receipt lines, with any fee shown as its own line, even when it is zero.
  ```html
  <dl class="lines"><div><dt>Court 2, 90 min</dt><dd>£32.00</dd></div><div><dt>Fee</dt><dd>£0.00</dd></div><div class="total"><dt>Charged now</dt><dd>£32.00</dd></div></dl>
  ```
  ```css
  .lines { margin:0; }
  .lines > div { display:flex; justify-content:space-between; padding:var(--space-2) 0; border-bottom:var(--border-width) solid var(--color-border); }
  .lines dd { margin:0; font-family:var(--font-mono); }
  .lines .total { font-weight:var(--weight-display); border-bottom:0; }
  ```
- **Seat list** (`invite-status-lost`): each seat is a line with its status in capitals, and a decline stays on the list.
  ```html
  <ul class="seats"><li data-status="joined">Seat 1 · Maya · 3.8 · JOINED</li><li data-status="declined">Seat 3 · Tom · DECLINED 12:40</li><li data-status="open">Seat 4 · OPEN</li></ul>
  ```
  ```css
  .seats { list-style:none; margin:0; padding:0; font-family:var(--font-mono); font-size:var(--text-sm); }
  .seats li { padding:var(--space-2) 0; border-bottom:var(--border-width) solid var(--color-border); }
  .seats li[data-status="declined"] { color:var(--color-negative); }
  .seats li[data-status="open"] { color:var(--color-text-muted); }
  ```

## Imagery
None. The ticket is drawn in CSS, with the perforation and the stub. No photography, so nothing is copied into `assets/`. Any pictures a screen needs are inline SVG icons.

## Desktop
Two columns. The booking ticket and its price lines fill the left, the seat list and the cancellation rule fill the right, and the bottom bar becomes a left rail with the same four labels.

## Avoid
Rounded pills for every control, gradients, shadows, playful copy, emoji, and any screen where the price is not on the screen before the button.
