# Styles

Each style is a folder with two files:

- `tokens.css`: CSS custom properties. Every style defines **exactly the same token names**, listed below, so a screen can only differ between styles through its tokens and its layout choices.
- `style.md`: the rules a model follows when designing in that style (layout, type, imagery, what to avoid).

`index.json` lists the styles the canvas and the checker know about. To add a style, copy an existing folder, change the values (never the names), write its `style.md`, and add it to `index.json`.

## Token contract

| Group | Tokens |
|---|---|
| Colour | `--color-bg` `--color-surface` `--color-surface-2` `--color-text` `--color-text-muted` `--color-border` `--color-accent` `--color-accent-text` `--color-accent-soft` `--color-positive` `--color-negative` `--color-chart-1` `--color-chart-2` `--color-chart-3` `--color-chart-4` |
| Type | `--font-display` `--font-body` `--font-mono` `--weight-body` `--weight-strong` `--weight-display` `--case-display` `--tracking-display` `--leading-tight` `--leading-body` |
| Size | `--text-xs` `--text-sm` `--text-md` `--text-lg` `--text-xl` `--text-2xl` `--text-3xl` `--text-4xl` |
| Space | `--space-1` … `--space-10` |
| Shape | `--radius-sm` `--radius-md` `--radius-lg` `--radius-pill` `--border-width` `--shadow-sm` `--shadow-md` |

`--color-accent-text` is the text colour that sits on `--color-accent`. `base.css` also derives `--color-accent-ink` from the tokens: the accent darkened toward the text colour, for links and other accent-coloured text, which stays readable when the accent is light. For tints, use `color-mix(in srgb, var(--color-accent) 20%, transparent)` rather than a new colour.

## Project styles

A project with research can have its own styles in `projects/<slug>/styles/<id>/`, made from its design teardown (see "Research" in `AGENTS.md`). They follow the same token contract, are listed in `projects/<slug>/styles/index.json`, and are used only by that project. The checker makes sure a project's direction styles don't reuse a competitor's accent colour or display font.
