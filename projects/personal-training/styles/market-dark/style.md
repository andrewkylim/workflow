# Market Dark (control)

What Steady would look like if it looked like the market: near-black, one loud neon accent, heavy uppercase type. Built from the measured palettes and type of Ladder (#0e0e0e, #e6ff00, SF Pro Heavy uppercase) and Fitbod (#191923, pink #ef3356), with Strava's orange as a chart colour.

**Why:** the control. Four of six competitors look like this (`dark-neon-intensity`). Showing Steady in the market's own clothes makes it easy to see what the two directions gain or lose. It keeps the principles (the content and components are the same) but takes the market's visual habits.

## Layout
- Dark cards (`--color-surface`, `--radius-md`) on near-black, dense, stacked. Big hero card for today's session.
- Desktop: a left icon rail with labels, dashboard grid.

## Type
- `--font-display` (Archivo 900, uppercase) for session and exercise names and big numbers, as Ladder does. Body in Inter. Labels in mono, uppercase.

## Colour
- Neon `--color-accent` on the primary button, the current set and the key number. Pink `--color-negative` for alerts and unread dots.

## Components
- Same components as the directions, in the market's styling: full-width neon pill button with a label naming the action; set rows with last time beneath today and a round tick target; the rest countdown as the largest number; the coach note in a dark card with the coach's avatar; the week strip as tiles; the terms line under the button.

## Avoid
- Nothing the market wouldn't do. This is a baseline, not a recommendation.
