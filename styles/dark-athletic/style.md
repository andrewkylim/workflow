# Dark Athletic

Performance gear at night. Fast, intense, data-forward.

- **Layout:** dense cards on `--color-surface` with `--radius-md`, tight spacing. A bold hero metric at the top of most screens. Bottom tab bar on phone, slim left rail on desktop.
- **Type:** headings and big numbers in `--font-display` (uppercase, condensed, heavy). Huge numbers are the visual centrepiece. Body in `--font-body`. Units and timestamps in `--font-mono`.
- **Colour:** near-black backgrounds. `--color-accent` (lime) is for the primary action, progress, and the single most important number. Use the chart colours for data only.
- **Data:** progress rings, bar charts and sparklines drawn in inline SVG with `stroke="currentColor"` or `var(--color-chart-*)`.
- **Shapes:** medium rounded cards, pill buttons. Accent buttons have `--color-accent-text` labels.
- **Icons:** Phosphor, fill weight: solid shapes that stay legible on dark, at speed. `npm run icon -- <name> --weight fill`.
- **Motion cues:** diagonal stripes, angled dividers or a subtle grid texture made with `repeating-linear-gradient` of tokens are welcome.
- **Desktop:** a dashboard with a left rail, a hero row of stats and a multi-column grid below.
- **Avoid:** light backgrounds, serif type, pastel tints, more than one bright colour competing.
