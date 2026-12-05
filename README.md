# workflow

A local canvas for prototyping ideas. Give your coding agent an idea and it generates the same screens in several distinct styles, each shown as a phone and a desktop layout, on one zoomable canvas.

```
                 Home        Log workout   Progress
Editorial     [phone][desk]  [phone][desk]  [phone][desk]
Dark Athletic [phone][desk]  [phone][desk]  [phone][desk]
Soft          [phone][desk]  [phone][desk]  [phone][desk]
Brutalist     [phone][desk]  [phone][desk]  [phone][desk]
Swiss         [phone][desk]  [phone][desk]  [phone][desk]
```

## Quick start

Needs Node 18 or newer. There is nothing to install.

```bash
git clone https://github.com/andrewkylim/workflow.git
cd workflow
npm run dev
```

Open http://localhost:4321. Then ask your agent for mockups. In Claude Code:

```
/mockup a fitness app for tracking lifts
```

Other agents (Codex, Cursor and so on) read `AGENTS.md`, so "mock up a fitness app for tracking lifts" works there too. Screens appear on the canvas as they're written.

## Why everyone gets the same system

Only the mockups are generated. Everything else is fixed code in the repo:

- `app/`: the canvas (pan, zoom, grid layout, device frames).
- `styles/`: the style library. Each style is a set of design tokens with the same names, plus written rules. "Dark Athletic" looks the same on every machine because it's a file, not a prompt.
- `scripts/check.mjs`: rejects screens that use colours or fonts outside their style's tokens, or that break the file format.
- `AGENTS.md`: the exact procedure every agent follows.

The screens themselves differ from run to run, because a model writes them fresh each time. The layout, styles and process don't.

## Controls

Drag or scroll to pan. Pinch, or hold ⌘/Ctrl and scroll, to zoom. Click a frame to zoom into it, press `0` to fit everything, and use "open ↗" to view a screen on its own.

## Adding a style

See `styles/README.md`.
