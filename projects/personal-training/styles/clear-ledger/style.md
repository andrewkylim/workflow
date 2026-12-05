# Clear Ledger

Calm, exact and honest, like a well-kept account. Every number, date and term is easy to find and impossible to misread. Nothing is hidden behind a tap.

**Why:** serves `price-in-plain-sight`, `confirm-dont-type`, `rest-is-the-big-number` and `progress-in-kilos`. The market's loudest complaints are about billing and about logging that loses sets (`billing-trust`, `set-commit-state`). This style answers them by making terms and states the clearest things on screen. A deep teal accent no competitor uses, on warm off-white with a confident grotesque, keeps it away from both the dark trackers and the pastel coaching apps.

## Layout
- A strict 4-column grid on phone (8 on desktop). Sections are separated by space and a single `--border-width` line, not cards. Content aligns hard left; numbers align right in tables.
- Numbered section labels in mono ("01 Today's session").
- Desktop: a top bar with the four sections as text tabs and the coach's name and photo on the right; content in two or three columns.

## Type
- `--font-display` (Bricolage Grotesque, `--weight-display`, tight tracking) for headings and key numbers. Key numbers are large: the price, the next charge, today's weight, the countdown.
- Body in `--font-body` (Figtree). Labels and units in `--font-mono`, `--text-xs`, muted.
- Sentence case everywhere (`plain-task-copy`).

## Colour
- Off-white, ink, one teal. Teal marks the primary action and any number that changed (shown as "24 → 26 kg" with the new value in teal). Saved states use teal too, as a filled tick.

## Components
- **Terms block** (`price-under-cta`, `trial-terms-at-cta`): price and next charge as two large display numbers side by side with mono labels, and "Pause" and "Cancel in two taps" as equal text buttons directly beneath. Also a one-line version under every primary button.
- **Primary button** (`start-button`): full width, `--radius-md`, teal fill, label names the action and object, with a right arrow.
- **Change row** (`coach-says-why`, `same-workouts`): a three-column table row: what changed, the numbers ("24 → 26 kg", new value in teal), and the coach's reason in body text with the coach's initials.
- **Set table** (`set-row-last-vs-today`, `set-commit-state`): columns Set · Last time · Today · Done. Today's values prefilled in display weight; the done column is a 56px tick target. Saved rows show a filled teal tick and "Saved" in mono; the whole table has a "Saved on this phone" line at the top.
- **Rest timer** (`timer-hierarchy`): the countdown in display at `--text-4xl`, with a thin progress bar and the next set beneath.
- **Coach note** (`coach-note-on-data`): a left-ruled block (teal `--border-width` × 3 line) with the coach's name and time in mono and the note in body, placed under the data it explains.
- **Week strip** (`week-strip`): seven equal columns with a thick bar each: ink for done, teal for today, line for planned, empty for rest.
- **Progress** (`progress-in-kilos`): bar or line charts in real kg, labelled values on each bar, the change over the block as a large number.
- **Coach button** (`coach-one-tap-away`): coach initials in a square avatar in the tab bar and top bar, with a teal unread dot.

## Imagery
- None beyond square photo placeholders for the coach in `--color-surface-2` with initials. Charts are the imagery.

## Desktop
- Real multi-column layouts: the set table beside the exercise list and the coach thread; the plan's change table beside the 8-week timeline and the chart.

## Avoid
- Shadows, gradients, pastel blocks, emoji, icon-only controls (`exercise-tools-row`), and anything that makes a number decorative. Not Swiss: no blue, no hairline-only austerity; use the teal, the warm ground and the grotesque's character.
