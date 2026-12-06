# Market Blue

The control. It is what the club's app would look like if it looked like the rest of the market: white, one bright blue, Inter, a bottom bar and a court photo on top.

**Why:** the baseline for `book-and-join-first` and `time-grid-duration`. Built from Playtomic's measured accent (`#335fff`) and the typefaces of the two most-measured competitors (Inter, Playtomic and Reservadeportes). The two directions are judged against it.

**Signature:** none. The control has no signature on purpose.

## Layout
- Home opens with a search and a court photo, then the Book and Find a match actions, then upcoming bookings.
- Cards on white with `--color-border` and `--radius-md`. Sections separated by space rather than rules.
- Bottom tab bar on phone: Home, Book, Matches, Profile.

## Type
- Inter everywhere at `--weight-body` and `--weight-display`. Headings sentence case.
- Numbers in Geist Mono for times and prices.

## Colour
- White background, `--color-accent` (blue) for the primary action and selected states, `--color-positive` for confirmations.

## Components
- **Primary button** (`book-and-join-first`): full width, rounded, blue.
  ```html
  <button class="primary">Book a court</button>
  ```
  ```css
  .primary { display:block; width:100%; padding:var(--space-4); border:0; border-radius:var(--radius-md);
    background:var(--color-accent); color:var(--color-accent-text); font:var(--weight-strong) var(--text-md) var(--font-body); }
  ```
- **Time tile grid** (`time-grid-duration`): three columns of tiles, the selected one blue.
  ```css
  .slots { display:grid; grid-template-columns:repeat(3,1fr); gap:var(--space-2); }
  .slot { padding:var(--space-3); border-radius:var(--radius-sm); border:var(--border-width) solid var(--color-border); font:var(--text-sm) var(--font-mono); }
  .slot[aria-selected="true"] { background:var(--color-accent); color:var(--color-accent-text); }
  ```
- **Bottom tab bar** (`bottom-tab-bar`): four labelled items, blue when active.

## Imagery
Court photos are a placeholder: a tinted block with a caption. No stock photos or competitor art.

## Desktop
Left sidebar with the club's name and the four destinations (Home, Book, Matches, Profile), the same on every screen, as the brief's Navigation section asks. Content sits in two columns beside it. Phone keeps the bottom tab bar.

## Avoid
- Anything that makes the control look like a direction: no signature, no custom type.
