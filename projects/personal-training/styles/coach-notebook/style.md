# Coach's Notebook

A coach's training notebook that happens to be an app: warm, personal, unhurried, and precise where it matters. The coach is the most visible thing on every screen.

**Why:** serves `a-person-one-tap-away` and `coach-says-why`. The two human-coached competitors that earn the warmest reviews are light and face-led (`soft-coached-look`, `coach-faces-first`); the trackers are near-black with neon (`dark-neon-intensity`). This takes the light, human side without copying Trainwell's lavender or Future's steel blue: pale linen, ink green-black and a clay accent nobody in the market uses.

## Layout
- Soft cards on a linen ground (`--color-bg`), cards in `--color-surface` with `--radius-md` and `--shadow-sm`. Generous padding (`--space-5`).
- One clear column on phone. Desktop: a slim left rail (coach photo at the top, then Today, Plan, Coach, Progress), a wide main column, and a right column for the coach thread.
- The first thing on a screen is the person's next action or the coach's latest word, never a stat.

## Type
- `--font-display` (Newsreader) for headings and for everything the coach says. Coach notes are set in **italic** display at `--text-lg`, like handwriting in a printed notebook, followed by the coach's name.
- Body and controls in `--font-body` (Instrument Sans). Numbers in body at `--weight-strong`, never in the serif: weights and reps must read like a tool.
- Small labels in `--font-mono`, `--text-xs`, uppercase, letter-spaced, `--color-text-muted`.

## Colour
- Linen, ink and clay. `--color-accent` (clay) marks one thing per screen: the primary button or the number that changed.
- Saved and done states use `--color-positive` (deep green) with a solid fill, so done is unmistakable.

## Components
- **Coach note** (`coach-says-why`, `coach-note-on-data`): a card with a round coach photo placeholder (40px, `--color-surface-2` circle with initials), name and time in mono, then the note in italic serif in three beats: what I saw, what I changed, what it means today. Place it under the thing it explains.
- **Coach button** (`coach-one-tap-away`): the coach's round photo is a permanent item in the tab bar (phone) and the top of the rail (desktop), with a clay unread dot.
- **Primary button** (`start-button`, `cta-label-says-next-step`): full width at the bottom of the thumb zone, `--radius-pill`, clay fill, label names the action and object ("Start Lower body B"). Directly beneath it, one muted line with the terms (`price-under-cta`): "$39 a month · next charge Mon 14 Dec · cancel in two taps".
- **Set row** (`set-row-last-vs-today`, `set-commit-state`): today's weight × reps large in body type, last time on a smaller muted line beneath, and a 56px round tick target on the right. Done rows fill `--color-positive` soft with a solid green tick and the word "Saved".
- **Rest timer** (`timer-hierarchy`): during rest the countdown is the biggest number on the screen (`--text-4xl`, body font, tabular), next set's weight × reps under it.
- **Cue on the set** (`coach-cue-in-set`): one or two sentences in italic serif with a 24px coach avatar, directly above the current set.
- **Week strip** (`week-strip`): seven rounded day tiles: done (green fill + tick), today (clay outline), planned (surface), rest (dashed outline, "Rest").
- **Progress** (`progress-in-kilos`): a simple line per lift in real kg, with the coach note directly under it. No points, flames or heatmaps.
- **Membership card** (`billing-trust`): plain card, price in body type, next charge date, "Pause" and "Cancel in two taps" as text buttons of equal weight.

## Imagery
- Coach photo placeholders are circles or soft rectangles in `--color-surface-2` with initials or a mono caption ("Marcus Hale, coach"). No stock athletes, no badges or laurels (`proof-badge-hero`).

## Desktop
- Three columns: rail, main, coach thread. The coach thread is always visible on Today and Workout.

## Avoid
- Near-black screens, neon, shouted uppercase workout names (`dark-neon-intensity`, `plain-task-copy`), icon-only actions (`exercise-tools-row`), numbers over imagery (`video-under-data`), and Editorial habits: no newspaper rules or masthead. This is a notebook, not a newspaper.
