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

Needs Node 18 or newer. Viewing needs nothing installed; making preview images needs `npm install` (see below).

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

- `app/`: the canvas (pan, zoom, grid layout, device frames) and the Research page.
- `styles/`: the style library. Each style is a set of design tokens with the same names, plus written rules. "Dark Athletic" looks the same on every machine because it's a file, not a prompt.
- `scripts/check.mjs`: rejects screens that use colours or fonts outside their style's tokens, or that break the file format.
- `AGENTS.md`: the exact procedure every agent follows.

The screens themselves differ from run to run, because a model writes them fresh each time. The layout, styles and process don't.

## Research

Before designing, ask your agent to research the market: `/research a personal training app` in Claude Code, or "research the market for…" with any agent that reads `AGENTS.md`. It finds 6 competitors, collects their screenshots, branding and reviews, runs `npm run capture` to screenshot their websites and measure their real colours and fonts, and shows it all on the project's **Research** view: a positioning map, competitor cards, screens compared by moment, what users say, the visual landscape and what it means for the idea.

It then tears down the market's design: what competitors' layouts, components, flows, visuals and copy do, judged as works, fails or mixed with the evidence behind each verdict, plus each product's journey to a first workout. From that it writes design principles and makes the project's own styles in `projects/<slug>/styles/`: four directions that answer the principles in different ways, with colours and fonts no competitor uses, and a control built from the market's own look.

Mockups made afterwards start from that research: their screens answer its gaps and follow its principles, Explore leads with the project's styles, and a note above the grid links each design back to the finding behind it.

Have screenshots of your own (from your phone, Mobbin, anywhere)? Drop them into `projects/<slug>/research/inbox/` and ask the agent to file them.

## Deep dives

Once a style stands out, map the whole product in it:

```
/deep-dive lifting-tracker dark-athletic
```

The agent first writes a flow map (sections, screens and the actions that link them), which appears straight away as its own tab with placeholders, so you can adjust the map before anything is designed. It then forks the style's tokens into the deep dive, so refining it never changes the shared style, and generates the remaining screens section by section. On the canvas, sections are rows and arrows show the flow; "Phone only" switches to showing desktop layouts too.

## Controls

Switch views (Research, Explore, deep dives) from the bar, or the view menu on phones. Zoom controls sit in the bottom-right corner of the canvas. Drag or scroll to pan. Pinch, or hold ⌘/Ctrl and scroll, to zoom. Click a frame to zoom into it, press `0` to fit everything, and use "open ↗" to view a screen on its own.

## Preview images

When zoomed out, the canvas shows a small preview image of each screen and only loads the live page once you zoom in. That keeps it fast and stops phones running out of memory. Previews are committed next to each screen, so viewing and deploying never need a browser. To draw them after generating or editing screens:

```bash
npm install          # once: installs Playwright
npm run thumbs
```

It uses Playwright's Chromium if it's installed, otherwise your Google Chrome, and only redraws previews older than their screen. `npm run thumbs -- --all` redraws everything.

## Sharing mockups

`npm run build` writes a static copy of the canvas to `dist/` that any static host can serve, so no server is needed. To publish it on Cloudflare Pages with [Wrangler](https://developers.cloudflare.com/workers/wrangler/) logged in:

```bash
npm run deploy
```

That builds and uploads to a Pages project called `workflow`. If you fork this repo, change `--project-name` in `package.json` to your own. A `*.pages.dev` site is public, so put Cloudflare Access in front of it if your mockups are private.

## Adding a style

See `styles/README.md`.
