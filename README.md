# workflow

A local canvas for designing a product from research. Give your coding agent an idea and it:

1. **researches the market**: competitors, their screens, brands and reviews, and a teardown of what works and what doesn't;
2. **sketches concepts**: three or four different takes on what the product could be, each named, pitched as a store listing and sketched at its core screen, and picks one to take forward;
3. **builds a mood board** for each design direction: openly licensed photos, brands, palettes, type and words;
4. **designs the product's own styles** from both: four directions and a control that copies the market;
5. **mocks up the same screens in every style**, phone and desktop, on one zoomable canvas;
6. **reviews its own screens** by looking at them, fixes what fails, and looks again.

```
Research ─▶ Concepts ─▶ Mood ─▶ Styles ─▶ Explore (screens × styles) ─▶ Review ─▶ Riffs · Remix · Deep dive
```

## Quick start

Needs Node 18 or newer. Viewing needs nothing installed; making preview images needs `npm install` (see below).

```bash
git clone https://github.com/andrewkylim/workflow.git
cd workflow
npm run dev
```

Open http://localhost:4321. Then give your agent an idea. In Claude Code:

```
/mockup an app for a padel club
```

Other agents (Codex, Cursor and so on) read `AGENTS.md`, so "design an app for a padel club" works there too. The agent runs every stage, giving you the Research, Concepts, Mood and Explore links as each is ready. Want only quick mockups in the built-in styles? Say "skip the research".

## Why everyone gets the same system

Only the mockups are generated. Everything else is fixed code in the repo:

- `app/`: the canvas (pan, zoom, grid layout, device frames, Try it) and the Research and Mood pages.
- `styles/`: the style library. Each style is a set of design tokens with the same names, plus written rules. "Dark Athletic" looks the same on every machine because it's a file, not a prompt.
- `registry/`: the parts screens are built from, in the spirit of [shadcn/ui](https://ui.shadcn.com): 19 copy-paste components on the style tokens (`npm run component`), Phosphor icons in six weights, one per style (`npm run icon`), and openly licensed people, scenes and 1,500 Fluent Emoji recoloured to a style (`npm run art`). A smaller model building a screen copies tested parts instead of drawing its own. The **Components** tab shows every component in a project's styles. See `registry/README.md`.
- `scripts/check.mjs`: rejects screens that use colours or fonts outside their style's tokens, or that break the file format.
- `AGENTS.md`: the exact procedure every agent follows.

The screens themselves differ from run to run, because a model writes them fresh each time. The layout, styles and process don't.

## Research

Before designing, ask your agent to research the market: `/research a personal training app` in Claude Code, or "research the market for…" with any agent that reads `AGENTS.md`. It finds 6 competitors, collects their screenshots, branding and reviews, runs `npm run capture` to screenshot their websites and measure their real colours and fonts, and shows it all on the project's **Research** view: a positioning map, competitor cards, screens compared by moment, what users say, the visual landscape and what it means for the idea.

It then tears down the market's design: what competitors' layouts, components, flows, visuals and copy do, judged as works, fails or mixed with the evidence behind each verdict, plus each product's journey to a first workout. From that it writes design principles and makes the project's own styles in `projects/<slug>/styles/`: a mood board per direction (real, openly licensed photos, palettes, type and words), then four directions drawn from those boards that answer the principles in different ways, with colours and fonts no competitor uses, and a control built from the market's own look.

Mockups made afterwards start from that research: their screens answer its gaps and follow its principles, Explore leads with the project's styles, and a note above the grid links each design back to the finding behind it.

Have screenshots of your own (from your phone, Mobbin, anywhere)? Drop them into `projects/<slug>/research/inbox/` and ask the agent to file them.

## Exploring further

Once the styles are reviewed, two quick ways to keep exploring:

- **Riffs**: "riff on the booking screen" gets 3 or 4 different ways that screen could work (a calendar, a map, a list of who's playing tonight) in one style, side by side with the original on the **Riffs** view.
- **Remix**: "Clay Court with Score Sheet's colours" runs `npm run remix` and adds the mix as a new Explore row, without rewriting a screen.

## Deep dives

Once a style stands out, map the whole product in it:

```
/deep-dive lifting-tracker dark-athletic
```

The agent first writes a flow map (sections, screens and the actions that link them), which appears straight away as its own tab with placeholders, so you can adjust the map before anything is designed. It then forks the style's tokens into the deep dive, so refining it never changes the shared style, and generates the remaining screens section by section. On the canvas, sections are rows and arrows show the flow; "Phone only" switches to showing desktop layouts too.

## Controls

The canvas opens on **Projects**: every project as a card with a preview, its idea and which stages are done. The **workflow** logo or the project menu's "All projects" brings you back. Inside a project, the bar shows the stages in order (1 Research, 2 Concepts, 3 Mood, 4 Explore; ones not done yet are greyed out), then the tools (Riffs, Components and deep dives). Phones get the same as a menu. Zoom controls sit in the bottom-right corner of the canvas. Drag or scroll to pan. Pinch, or hold ⌘/Ctrl and scroll, to zoom. Click a frame to select it, double-click to zoom into it, and press `0` to fit everything. A selected frame shows **▶ Try it**, which locks onto that screen so you can scroll and click inside it (Done, Esc or a click outside returns to the canvas), and **Open ↗** to view it on its own.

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
