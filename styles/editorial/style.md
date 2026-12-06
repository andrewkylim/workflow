# Editorial

A print magazine that happens to be an app. Confident, literate, unhurried.

- **Layout:** strong column grid with generous margins. Use hairline rules (`--border-width` solid `--color-border`) to separate sections instead of cards. Asymmetry is good: a big headline beside a narrow column of facts.
- **Type:** headlines in `--font-display` at large sizes, often the biggest thing on screen. Body in `--font-body`. Small labels in `--font-mono`, uppercase, `--text-xs`, letter-spaced.
- **Colour:** paper and ink. Use `--color-accent` sparingly, once or twice per screen: a single number, a key button, a small marker.
- **Numbers:** set key stats in the display serif, large, with a mono caption underneath.
- **Shapes:** square corners. No drop shadows. Buttons are solid ink or accent rectangles, or underlined text links.
- **Icons:** Phosphor, thin weight: fine strokes that sit with the serif type; use few. `npm run icon -- <name> --weight thin`.
- **Imagery:** if you need a picture, draw a simple placeholder block in `--color-surface-2` with a mono caption like "FIG. 1, morning session".
- **Desktop:** feels like a newspaper front page, with multi-column layouts and a masthead.
- **Avoid:** rounded pills everywhere, gradients, emoji, icon-heavy tab bars.
