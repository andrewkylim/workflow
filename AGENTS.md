# Agent instructions: research and mockups

This repo is a local research and mockup canvas. A person gives you an idea to explore; you research its market, sketch a few different takes on what the product could be, build a mood board for the one that goes forward, design its own styles, and mock up the same screens in each style as phone and desktop layouts (see "The workflow" below). The canvas (`app/`), the styles (`styles/`) and the checker (`scripts/`) are fixed so that everyone gets the same system. **Your job is only to write files under `projects/`.** Do not edit `app/`, `styles/` or `scripts/` unless the person explicitly asks you to change the system itself.

**Never commit, push or deploy while `npm run check` reports problems.** Every error is something the canvas will show as blank or broken. `npm run build` refuses to run until the check passes. Commit everything under `projects/<slug>/`, images included: the research page draws logos, screenshots and teardown shots from `research/images/`, and a project without them shows no evidence.

## The workflow

A new idea goes through these stages in order. Run straight through unless the person asks you to stop.

| Stage | What | Shows as | Instructions |
|---|---|---|---|
| 1. Research | competitors, their screens, brands and reviews, the design teardown | Research view | "Research" steps 1 to 5 |
| 2. Concepts | 3 or 4 takes on what the product is, each named, pitched and sketched; one goes forward | Concepts view | `docs/guides/concepts.md` |
| 3. Mood board | design principles for the chosen concept, then one board of photos, brands, palettes, type and words per direction | Mood view | "Research" step 6, `docs/guides/moodboard.md` |
| 4. Styles | four directions drawn from the boards (one a wildcard borrowed from an unrelated world), plus a control copied from the market | Explore rows | "Research" step 6, `docs/guides/direction.md` |
| 5. Mockups | the brief's screens, plus the store listing, in every project style | Explore | "Mockups" below |
| 6. Visual review | score every screen, fix, look again | `review.md` | `docs/guides/review.md` |
| 7. Deep dive | the full UI in the style the person picks | its own tab | "Deep dives", only when asked |
| Any time after 5 | **riffs** on one screen, or a **remix** of two styles | Riffs view, Explore row | "Riffs" and "Remix" below, when asked |

- Whatever the request says ("mock up", "design", "build me an app for"), **a new idea starts at stage 1.** Skip research, concepts and the mood board only when the person says so ("just quick mockups", "skip the research"). Only then use the shared styles in `styles/`. If they say "skip the concepts", go from research straight to the principles, with the idea as given.
- A project that already has some stages carries on from the first one missing.
- At the hand-over after the review, offer riffs on the screen that matters most (name it) in the style you'd take forward.
- As each stage finishes, give the person its link (`?p=<slug>&v=research`, `?p=<slug>&v=concepts`, `?p=<slug>&v=mood`, `?p=<slug>`) and carry on. At the end, say which stages are done and, if you stopped early, exactly where.

## Running it

```bash
npm run dev               # canvas at http://localhost:4321, reloads as files change
npm run check             # validate every project
npm run check -- <slug>   # validate one project
npm run thumbs -- <slug>  # draw preview images for one project
npm run capture -- <slug> # screenshot competitors' websites and measure their brand colours and fonts
npm run palette -- <slug> # propose accent colours that stand apart from every competitor, and from the mood board's photos
npm run photos -- <slug> <board> "<words>" # pin openly licensed photos to a mood board, credits included
npm run art -- <slug> <style> doodle|person|emoji <name> # openly licensed art (Open Doodles, Open Peeps, Fluent Emoji) in a style's colours
npm run icon -- --find <word>   # Phosphor icons; npm run icon -- <name> --weight <the style's weight> prints one as inline SVG
npm run component -- --list     # tested UI components on the tokens; npm run component -- <id> prints one to paste
npm run remix -- <slug> <layout-style> <colour-style> # one style's layouts with another's colours, as a new Explore row
```

Node 18 or newer. Viewing needs nothing installed. Previews need `npm install` once (Playwright) and either Google Chrome or `npx playwright install chromium`.

## Which steps need the most capable model

Any model can follow this file, and scripts do everything that can be measured. Some steps are judgement, though, and the result is only as good as the model doing them. If you can choose, or if you are handing work to other agents:

| Step | Needs |
|---|---|
| Research: gathering facts, prices, review quotes, store images | Any model that can browse. Small models are fine. |
| Capture, palette, check, previews | Scripts. No model needed. |
| Research: teardown (step 5) | Your **most capable model that can read images**. Follow `docs/guides/teardown.md`. If you can't read images, stop and say so. |
| Research: mood board (step 6) | Any model that can see images to search and pin; your most capable one to choose what stays. Follow `docs/guides/moodboard.md`. |
| Concepts: the takes, names and pitches | Your most capable model. Follow `docs/guides/concepts.md`. Sketching the screens: any model. |
| Research: direction and project styles (step 6) | Your most capable model. Follow `docs/guides/direction.md`. |
| Drawing illustrations and characters (`assets/`) | An image model if you have one; otherwise `npm run art` for people, scenes, mascots and objects, and `npm run icon` for icons (any model). Draw by hand only with your most capable model, and never as stick figures. |
| Writing screens | A mid-sized model is enough: the style's snippets and `npm run component` give it tested parts to start from. |
| Visual review (mockups step 5) | Your **most capable model that can read images**, ideally not the one that wrote the screens. Follow `docs/guides/review.md`. |

The guides break the judgement steps into forms, recipes and worked examples so a smaller model can still do them, and `npm run check` warns when the result looks shallow. Read every warning, not only the errors.

## Mockups

Stage 4 of the workflow. If the project has no research yet, do stages 1 to 3 first, unless the person asked to skip them. Then follow these steps in order.

### 1. Plan the project

Pick a short kebab-case slug (`lifting-tracker`, `neighbourhood-cafe`). Create `projects/<slug>/` and write `brief.md`:

```markdown
# <Title>

**Idea:** one or two sentences, in the person's own words where possible.
**Audience:** who uses it and in what moment.

## Screens

### <Screen name> (`<screen-id>`)
Purpose: what the person is doing here.
Content: the exact headings, labels, numbers, names and list items to show.
```

Choose **3 screens** unless the person asks for a different number (maximum 6). Pick the screens that best show the idea: usually a home or overview, the core action, and a detail or results view. If the project has concepts, the product is the chosen concept (its picked name, its pitch as the Idea), and add a fourth screen, `{ "id": "listing", "name": "Store listing" }`: the app's store page with its name, pitch and three lines on what it does, so every style shows whether the pitch holds up.

Write the content once, concretely, in the brief: real-sounding names, dates, numbers and copy, invented for this product. Never reuse people, places or names from another project's brief (the checker warns). **Every style uses the same content**, so the person compares styles, not data. Name every item a screen could list: if you say "5 exercises", name all five. Include extra content a desktop layout will need (sidebars, full lists), since desktop shows more than phone.

When generating a style, if the brief is missing something you need, do not invent it differently per style: use the most obvious value and report the gap.

### 2. Write the manifest

`projects/<slug>/manifest.json`:

```json
{
  "title": "Lifting Tracker",
  "idea": "A strength training log that shows progress at a glance",
  "created": "YYYY-MM-DD",
  "screens": [
    { "id": "home", "name": "Home" },
    { "id": "log-workout", "name": "Log workout" },
    { "id": "progress", "name": "Progress" }
  ],
  "styles": ["editorial", "dark-athletic", "soft", "brutalist", "swiss"]
}
```

Use the project's own styles (see "When a project has research"). Only when the person skipped research, use every style in `styles/index.json` unless they name specific ones. Screen ids are kebab-case and become file names.

If the project has research, also add `answers` (the ids of the research patterns the screens answer) and `styleNotes` (one line per style saying why it is shown). Explore displays both. See "When a project has research".

### 3. Generate each style

For each style id, read `styles/<style>/style.md` and `styles/<style>/tokens.css` (for a project style, `projects/<slug>/styles/<style>/`, and link its tokens as `../styles/<style>/tokens.css`), then write one file per screen at `projects/<slug>/<style>/<screen-id>.html`.

**Build screens from components, not from scratch.** The style's `style.md` Components come first: they are what makes this direction different. For everything else (a switch, a list row, a tab bar, a price summary, a chart), start from the registry: `npm run component -- --list`, then `npm run component -- <id>` prints the CSS and markup to paste. Registry components use only tokens, so they take on the style's colours, type, radii and shadows, and they pass the checker. Change their form where the style asks for it, and swap their demo pictures for the project's own `assets/`. The Components tab on the canvas (`?p=<slug>&v=components`) shows each one in the project's styles.

Styles are independent, so if you can run subagents, give each style to its own subagent (pass it this file, the brief and the style id, plus the style's `styleNotes` line if there is one, so it knows what the style is there to show). An agent that has finished won't take new instructions from another agent: to change its screens later, make the change yourself or start a fresh agent with the change list in its brief.

Every screen file starts from this template:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><Screen name> · <Style name></title>
  <link rel="stylesheet" href="../../../styles/base.css">
  <link rel="stylesheet" href="../../../styles/<style>/tokens.css">
  <style>
    /* Phone first. Desktop layout inside the 900px media query. */
    @media (min-width: 900px) { }
  </style>
</head>
<body>
  <!-- screen content -->
</body>
</html>
```

Rules for screen files (the checker enforces the first five and rule 7):

1. **Colours only from tokens:** `var(--color-*)`, `currentColor`, `transparent`, or `color-mix()` of tokens. No hex, `rgb()`, `hsl()` or `oklch()` values anywhere you write CSS or SVG paint.
2. **Fonts only from tokens:** `var(--font-display)`, `var(--font-body)`, `var(--font-mono)`. No font `<link>` tags.
3. **Link exactly `base.css` and your own style's `tokens.css`**, with the relative paths shown above.
4. **No scripts.** Screens are static HTML and CSS. Icons are inline SVG from `npm run icon`, in the weight the style's `style.md` names; charts are inline SVG.
5. **One file serves both devices.** The canvas shows it in a 390×844 phone frame and a 1440×900 desktop frame. Design phone first, then put the desktop layout in `@media (min-width: 900px)`. Desktop should be a real desktop layout (sidebar or top nav, multi-column), not a stretched phone.
6. **Design the first viewport.** What fits in 844px (phone) and 900px (desktop) is what the person sees on the canvas. Put the most important content there.
7. **Images only from the project's `assets/` folder.** Never link to the web. Icons and charts are inline SVG. Illustrations, characters and photos-in-kind are files in `projects/<slug>/assets/<style-id>/`, generated, made with `npm run art` or drawn as SVG, and shown with `<img src="../assets/<style-id>/<file>">` (see "Decide the imagery" in `docs/guides/direction.md`). Use a tinted placeholder block only where the brief truly has no picture yet, and never as the biggest thing on a screen.
8. **Use the brief's content exactly**, so all styles stay comparable.
9. **Follow the style's `style.md`.** Make each style feel committed and distinct. The point is to give the person genuinely different directions, not five recolours of one layout. Layout, hierarchy and components should change between styles, not just tokens.
10. **Spacing, radii and shadows** should come from the tokens (`--space-*`, `--radius-*`, `--shadow-*`, `--border-width`) wherever one fits.

Before you finish a style, check each screen against this list:

- [ ] Every heading, label, name and number in the brief for this screen is on it, word for word.
- [ ] The most important content and the primary action are inside the first 844px (phone) and 900px (desktop).
- [ ] Desktop is a real desktop layout: navigation at the side or top and more than one column.
- [ ] If the project has research: every design note for this screen is visible, and the style's Components were used (start from its snippets, and from `npm run component` for the rest).
- [ ] It looks like this style's `style.md` and not like another style: its Signature is on the screen, and nothing on its "Avoid" list is.
- [ ] `npm run check -- <slug>` passes for your files.

### 4. Check and preview

Run `npm run check -- <slug>` and fix every problem it reports until it passes.

Then run `npm run thumbs -- <slug>`. It draws a small preview image of every screen (`<screen-id>.phone.jpg` and `<screen-id>.desktop.jpg` beside each HTML file), which the canvas shows when zoomed out. Without previews the canvas still works, but phones show plain placeholders until you zoom in. Commit the previews with the screens. If the command fails because Playwright or a browser is missing, tell the person how to install it (see above) rather than skipping silently.

### 5. Review what you made

**Follow `docs/guides/review.md`.** `npm run check` proves the screens are valid, not that they are good. Open every preview, score each screen against the guide's nine questions in `projects/<slug>/review.md`, fix what fails, redraw and look again, up to three rounds. Skip this and `npm run check` keeps warning that the screens haven't been reviewed.

### 6. Hand over

Tell the person to run `npm run dev` (if it isn't already running) and open `http://localhost:4321/?p=<slug>`. Summarise in a line or two how the styles differ, what the review fixed, and what still fails.

You are not done while `npm run check -- <slug>` reports problems or warns that the screens haven't been reviewed. If you have to stop early, say exactly which step you stopped at.

## Riffs

Styles change how a screen looks; riffs change how it **works**. When the person asks ("riff on find a game", "other ways to book"), take one screen in one style and design 3 or 4 genuinely different interactions for it: a calendar, a map, a list of who's playing tonight, a single "play now" button. Each variant must change the structure of the task, not its decoration.

1. Create `projects/<slug>/riffs/<screen-id>-<style-id>/riff.json`:

   ```json
   {
     "screen": "<screen-id from manifest.json>",
     "style": "<style-id>",
     "question": "How should finding a game work?",
     "created": "YYYY-MM-DD",
     "variants": [
       { "id": "tonight-list", "name": "Who's playing tonight", "idea": "A list of open games tonight, nearest start first; tap one to join." }
     ]
   }
   ```

2. Write `<variant-id>.html` per variant in that folder, phone only, with the screen rules and the same content as the brief (invent only what a variant needs that the brief lacks, and name it at the end of that variant's `idea`, e.g. "Invented: Frog stretch, 5 min"). Start from the explore screen and the style's `style.md`, so only the interaction changes. Links:

   ```html
   <link rel="stylesheet" href="../../../../styles/base.css">
   <link rel="stylesheet" href="../../styles/<style-id>/tokens.css">   <!-- a project style -->
   <link rel="stylesheet" href="../../../../styles/<style-id>/tokens.css">   <!-- a shared style -->
   ```

   Images come from `../../assets/<style-id>/`.
3. `npm run check -- <slug>`, `npm run thumbs -- <slug>`, look at each preview, and link `?p=<slug>&v=riffs`. The view shows the screen as designed beside the variants. Say in a line what each variant is best at.

## Remix

When the person asks for one style's layout with another's colours ("Clay Court with Score Sheet's colours"):

```bash
npm run remix -- <slug> <layout-style> <colour-style> [new-id] [--type]
```

It makes a new project style from the layout style's tokens with the colour style's colours (and fonts, with `--type`), copies the layout style's screens pointing at it, and adds it to the manifest under the layout style. Then run the check and thumbs and look at every remixed screen: colours or fonts from another style can break contrast or overflow. Fix only the remix's own files, then add it to `review.md`.

## Deep dives

Once the person picks a style from the explore grid, a deep dive maps that style's **full UI**: every screen of the product, as a flow, in that one style. It lives in `projects/<slug>/deep-dives/<style-id>/` and shows as its own tab on the canvas, with sections as rows and arrows between screens.

### 1. Map first

Do not design anything yet. Create the folder and write two files.

`flow.json`, the map:

```json
{
  "name": "<Style name> deep dive",
  "fromStyle": "<style-id>",
  "created": "YYYY-MM-DD",
  "sections": [
    { "id": "onboarding", "name": "Onboarding", "screens": [
      { "id": "welcome", "name": "Welcome" },
      { "id": "goals", "name": "Goals" }
    ] }
  ],
  "links": [
    { "from": "welcome", "to": "goals", "label": "Get started" }
  ]
}
```

- Sections are the product's areas in journey order (for example onboarding, the core loop, results, settings). Aim for **12 to 25 screens**.
- Include the explore screens (same ids) and key states that change the design, such as a first-run empty state, an error or a celebration.
- Screen ids are unique across the whole flow.
- If the project has research, read its `journeys` and `direction.principles` first: the map should fix the friction the journeys show (for example, show the price before sign-up if a principle says so).
- Links are the actions that move a person forward, labelled with the button or gesture. **Don't link global navigation** (tab bars, sidebars): it reaches everything and would bury the real flow in arrows.

`brief.md`: the content for every new screen, written the same way as the project brief and consistent with it (same people, numbers and dates). Describe navigation once at the top: which screens have the tab bar or rail, and which are full screen.

Then stop and show the person the map: the canvas already draws it, with "not generated yet" placeholders. Generate only once they agree to it, or if they asked you to go straight through.

### 2. Fork the style

Once the visual review's fixes have landed, copy `styles/<style-id>/tokens.css` and `style.md` (or the project style's, from `projects/<slug>/styles/<style-id>/`) into the deep-dive folder. The dive's screens use this copy, so refining the dive ("make the lime softer") changes only this file and never the shared style. Keep every token name.

### 3. Bring in the explore screens

Copy each explore screen in `projects/<slug>/<style-id>/` into the dive folder, along with its two preview images, and change its two stylesheet links to:

```html
<link rel="stylesheet" href="../../../../styles/base.css">
<link rel="stylesheet" href="tokens.css">
```

Images move one level deeper too: `../assets/<style-id>/` becomes `../../assets/<style-id>/`.

These screens are the reference for the rest: new screens must match their components, spacing, navigation and tone.

### 4. Generate by section

Write `<screen-id>.html` in the dive folder for every screen not yet there, with the same rules as explore screens (template, tokens only, phone first with the desktop layout inside `@media (min-width: 900px)`), but linking the two stylesheets above. Sections are independent, so if you can run subagents, split the missing screens into 3 or 4 groups and give each its own. Each one gets this file, the dive's `brief.md`, `flow.json` and `style.md`, and reads the existing screens first.

### 5. Check and preview

`npm run check -- <slug>` (it reports screens not generated yet without failing), then `npm run thumbs -- <slug>`. Review the dive's previews with `docs/guides/review.md` (question 6 compares each screen with the dive's explore screens instead of other styles) and add the results to `review.md`. Link the person to `http://localhost:4321/?p=<slug>&d=<style-id>`.

## Research

Research is stage 1 of the workflow: what is already on the market for this idea, what it looks like, what users say about it, and what that means for the design. It lives in `projects/<slug>/research/` and shows as the **Research** view (`?p=<slug>&v=research`), a scrolling page drawn from one data file. The page design is fixed: you only write data and images.

A project can start with research alone. Write `manifest.json` with `title`, `idea` and `created`; `screens` and `styles` come later with the mockups.

### 1. Scope

Decide, and write into `research/research.json`:

- `topic`, `question` (what the research should answer) and `created`.
- `axes`: the two dimensions for the positioning map, labelled low → high, e.g. `{ "x": "Price (low → high)", "y": "Human coaching (none → full)" }`. Pick the two that separate the market most for this idea.
- `moments`: 3 to 5 moments that matter for this idea, e.g. onboarding, during a workout, progress.
- **6 competitors** to start, across three kinds: `direct`, `adjacent` (same people, different job) and `inspiration` (another market worth learning from). More can be added later.

### 2. Research each competitor

If you can run subagents, give each two or three competitors. For each, find and record (every fact with a source in `sources`, and the date in `checked`):

```json
{
  "id": "fitbod", "name": "Fitbod", "url": "https://fitbod.me", "kind": "direct",
  "oneLiner": "What it is in one sentence.",
  "audience": "Who it is for", "pricing": "Prices as published", "platforms": ["iOS", "Android"],
  "strengths": ["..."], "weaknesses": ["..."],
  "reviews": {
    "rating": 4.8, "count": "190k", "store": "App Store",
    "praise": [{ "quote": "short quote from a real review", "source": "s5" }],
    "complaints": [{ "quote": "short quote from a real review", "source": "s6" }]
  },
  "position": { "x": 0.7, "y": 0.2 },
  "brand": { "logo": "images/fitbod-logo.png", "colors": [], "fonts": [] },
  "screenshots": [
    { "file": "images/fitbod-1.jpg", "source": "store", "moment": "workout", "device": "phone", "caption": "Set logging" }
  ],
  "sources": ["s1", "s2"],
  "checked": "YYYY-MM-DD"
}
```

- Never invent facts, prices, ratings or quotes. If you can't find something, leave it out.
- `position` is 0 to 1 on each axis, judged from the facts you found.
- **Screenshots:** download app-store images and anything else public into `research/images/`, named `<competitor>-<n>.jpg`. Tag each with a `moment` where it fits and a `source`: `store` (store listing images, which are marketing shots), `site` (the website) or `in-app` (real app screens). Never label a store image `in-app`.
- **Logos:** save to `images/<competitor>-logo.png` (an app icon is fine).
- Open every saved image and look at it before you reference it. If you can't download images (no network, no tool), stop and tell the person: the teardown and the styles both depend on them.
- Galleries behind a login (Mobbin and similar) go in `references` as links only.

### 3. Capture

Run `npm run capture -- <slug>`. For every competitor it saves website screenshots at phone and desktop size, measures the website's colours, accent (its button colour) and fonts, and samples the colours of the app screenshots. It fills `brand.colors` and `brand.fonts` only where you left them empty (website colours first, app colours if there's no website), and keeps all measurements in `brand.measured`.

Then look at each competitor's screenshots beside its `brand.colors`. Measurement can miss: a site whose buttons are white has no accent, and app sampling picks up photos and dark backgrounds. If the palette doesn't look like the brand, set `brand.colors` yourself from colours in `brand.measured` or sampled from the screenshots, never from memory.

If capture fails (no browser, a site blocks it), fix that or tell the person. Don't fill `brand.colors` and `brand.fonts` by hand instead: the checker compares your styles against them, and colours from memory make that check meaningless. `npm run check` warns about every competitor whose website wasn't captured.

### 4. Synthesise

Across all competitors, write:

- `summary`: two or three sentences on the shape of the market.
- `patterns`: each `{ "id", "kind", "title", "detail", "seenIn": [competitor ids], "sources": [] }`, with `kind` one of `table-stakes` (nearly everyone does it), `gap` (nobody does it well) or `trend`. Ground gaps in review complaints where you can.
- `visualLandscape`: `{ "summary", "recommendStyles": [style ids], "why" }`. Look at the palettes, fonts and screenshots together: is the market all one look? Once step 6 has made the project's styles, `recommendStyles` names them.
- `references`: `{ "title", "url", "image"?, "note" }` for design inspiration.
- `implications`: one sentence each on what this means for the idea. These are the hand-off to the brief.
- `sources`: `{ "id", "title", "url", "checked"? }`, ids `s1`, `s2`…

### 5. Teardown: what works and what doesn't

**Follow `docs/guides/teardown.md`.** It turns this step into a 12-question form per screenshot, then findings from patterns across the forms, with good and weak examples and a checklist.

Copying the market is not the point. Judge it. Look at every screenshot and site capture, moment by moment, and record the design decisions you see: what is biggest and first (`layout`), buttons, set rows, timers, cards, navigation and charts (`component`), the steps of a journey and where price and paywalls appear (`flow`), palette, type, imagery and density (`visual`), and tone of voice (`copy`).

```json
"teardown": [{
  "id": "set-row-last-vs-today", "moment": "workout", "aspect": "component",
  "title": "Last time beside today on every set",
  "observed": "What the competitors do, concretely.",
  "seenIn": ["fitbod", "caliber"], "shots": ["images/fitbod-2.jpg"],
  "verdict": "works",
  "evidence": [
    { "kind": "review", "quote": "short verbatim quote", "source": "fitbod-s3" },
    { "kind": "convergence", "note": "Both loggers do it" },
    { "kind": "judgement", "note": "One-handed between sets, so confirming beats typing" }
  ],
  "takeaway": "A concrete instruction for our design."
}],
"journeys": [{
  "id": "caliber-start", "competitor": "caliber", "name": "Download to first workout",
  "steps": ["Questionnaire", "Book a call", "Price revealed on the call", "Plan within 12 hours"],
  "friction": [2], "notes": "Why the marked steps cost people.", "sources": ["caliber-s2"]
}]
```

- `verdict` is `works`, `fails` or `mixed`, and needs evidence: `review` (a verbatim user review about the UI, with its source), `article` (an expert review article, paraphrased in `note`, with its source), `convergence` (most of the market does it, so users expect it), `judgement` (a design principle such as thumb reach, contrast or one-handed use, labelled as opinion) or `in-app` (seen in real screens from the inbox).
- Store images are marketing shots: findings from them describe what a product shows off, not how it behaves. Say so where it matters.
- Aim for 15 to 25 findings across the moments, with both verdicts that work and that fail, and one journey per competitor where public sources allow.
- If you can run subagents, split the moments between two of them; each writes its findings to `research/parts/` and you merge them.

### 6. Direction and project styles

First, unless the person asked to skip it, do stage 2: **concepts** (`docs/guides/concepts.md`). Everything in this step is for the concept that goes forward.

**Follow `docs/guides/direction.md`.** It gives recipes for principles, colour (from `npm run palette`), type (a font table by feeling), tokens and `style.md` with component snippets, and a checklist.

Turn the teardown into decisions, for the concept that goes forward (`chosen` in `concepts/concepts.json`, if the project has concepts).

- `direction`: `{ "summary", "principles": [{ "id", "title", "detail", "basis": [teardown or pattern ids] }] }`. 4 to 6 principles, each a design rule the screens must follow, resting on the findings.
- **Mood board** in `projects/<slug>/moodboard/`, once the principles and each direction's purpose are decided: one board per direction of photos, palettes, type and words, shown as the Mood view. Follow `docs/guides/moodboard.md`. The styles' colours and fonts come from it.
- **Project styles** in `projects/<slug>/styles/`: four **directions** that answer the principles in different ways: three led by different principles, and one **wildcard** that borrows its whole form from an unrelated world (a departures board, a sticker album; see "The wildcard" in `docs/guides/direction.md`), and one **control** built from the market's own measured palettes and fonts (what the product would look like if it looked like everyone else). For each, write `styles/<id>/tokens.css` with exactly the token names in `styles/README.md` (fonts via the `@import` at the top, any Google Font) and `styles/<id>/style.md`:
  - the usual layout, type and colour rules, written as in the shared styles;
  - a **Signature** line (the one element only this direction has) and key components that take a different **form** in each direction, not only a different colour;
  - the imagery each direction needs, drawn or generated into `assets/<style-id>/` before the screens;
  - a **Components** section: the primary button, cards, navigation and the product's key components (for a training app: set row, timer, coach note), each rule citing the teardown id it comes from, with an HTML and CSS snippet (tokens only) that screen agents start from;
  - a **Why** line naming the principles it serves.
- List them in `projects/<slug>/styles/index.json`: `{ "styles": [{ "id", "name", "summary", "swatches": [5 hex], "fonts": ["Display", "Body"], "role": "direction" | "control", "wildcard"?: true, "why", "basis": [ids] }] }`. Ids must not clash with shared styles.
- A direction's `--color-accent` must stay clear of every competitor's accent, and its display font must not be one a competitor uses. The checker enforces both, and warns when two directions in the project have close accents or the same display font. Choose fonts and colours for what the principles need (warmth, trust, energy, calm), not from habit.
- Set `visualLandscape.recommendStyles` to the directions.

### 7. Check and hand over

Run `npm run check -- <slug>` and fix every problem. It validates the format, every image path and every id. Then link `http://localhost:4321/?p=<slug>&v=research` and summarise the market and the direction in a few lines.

### Updating research

Research is updated in pieces. "Add Caliber", "refresh Fitbod's pricing" or "file the inbox" each change only their part and its `checked` date. For the inbox: the person drops screenshots into `research/inbox/`; identify the app and moment of each, move it into `images/` with `"source": "in-app"` (unless it's clearly a store image), add it to the right competitor, and delete it from the inbox.

### When a project has research

`/mockup` on a project with research reads `research.json` first:

1. **Screens:** pick screens that show the opportunity. If the biggest gap is "nobody explains a suggested weight", one screen should be the one that does. Add a **From research** section to the brief naming which pattern each screen answers.
2. **Content:** realistic prices, the table-stakes features users expect, and the language users use in reviews.
3. **Design:** copy the `direction.principles` into the brief as **Design principles**, and give each screen **Design notes** naming the teardown findings it follows (for example "set row per `set-row-last-vs-today`"). A finding that `fails` is something the screen must do differently.
4. **Styles:** use the project styles: the four directions first, then the control. Write `styleNotes` saying which is which and why. If the research has no project styles yet, do step 6 of Research first; fall back to shared styles only if the person asks.
5. **Style agents** get the project style's `style.md` (with its Components), the principles, and the takeaways of the findings their screens use, not only the tokens. Project style screens link their tokens as `../styles/<id>/tokens.css`.
6. **Links back:** set `answers` in the manifest to the pattern ids the screens answer.

## Changing an existing project

- **More screens:** add them to `brief.md` and `manifest.json`, then generate them for every style in the manifest.
- **Fewer or different styles:** edit the manifest's `styles`. Generate any style that has no files yet.
- **Other ways a screen could work:** see "Riffs".
- **One style's layout with another's colours:** see "Remix".
- **Revise one screen in one style:** edit just that file, then run the checker and `npm run thumbs -- <slug>` (it only redraws previews that are out of date).

## Changing the system itself

Only when the person asks. New styles go in `styles/` following `styles/README.md`: copy an existing style folder, keep every token name, change the values, write a `style.md`, and add the style to `styles/index.json`.
