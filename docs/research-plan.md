# Plan: research system and navigation

Status: built on 2026-12-05 (steps 1 to 4 of the build order). This is the design record; `AGENTS.md` is the working procedure.

Workflow gets a stage before the mockups. You name an idea ("a personal training app"), an agent researches the market, and the canvas shows it as a Research page: competitors, their real screens, their branding, the patterns across them and what it all means for the idea. That research then feeds the brief the mockups are built from.

```
Research  →  Explore (styles)  →  Deep dive (one style's full UI)
```

## 1. Navigation

The top bar is squashed on phones because it holds three kinds of thing in one strip: the project, the view and the canvas controls. Split them by what they control.

**Desktop, one bar:**

```
[workflow]  [Lifting Tracker ▾]   Research · Explore · Dark Athletic        (meta text)
```

- The views read left to right in the order you'd use them.
- Canvas controls (−, zoom %, +, Fit, and the phone/desktop toggle on deep dives) move to a floating pill in the bottom-right corner of the canvas. They only appear on canvas views, never on Research.

**Phone, one slim row:**

```
[Lifting Tracker ▾]                         [Explore ▾]
```

- Left: project switcher, truncated with an ellipsis.
- Right: the current view as a menu button listing Research, Explore and each deep dive.
- Zoom controls use the same floating pill at bottom right, sized for thumbs.
- `--bar-h` goes back to a single row, so the canvas gets the height back.

URLs: `?p=<slug>&v=research`, `?p=<slug>` (Explore, the default) and `?p=<slug>&d=<style>`, which stays as it is so existing links keep working.

## 2. Where research lives

Each project gets one research folder. As with mockups, the page design is fixed code and agents only write data, so every agent's research looks the same.

```
projects/<slug>/research/
  research.json      the content
  images/            screenshots, logos, references
```

A project can have research before it has any mockups. The manifest's `screens` and `styles` become optional until mockups exist.

## 3. The data (`research.json`)

```json
{
  "topic": "Personal training apps",
  "question": "What does the market offer people who want coaching without a gym membership?",
  "created": "YYYY-MM-DD",
  "summary": "Two or three sentences: the shape of the market.",
  "moments": [
    { "id": "onboarding", "name": "Onboarding" },
    { "id": "workout", "name": "During a workout" },
    { "id": "progress", "name": "Progress" }
  ],
  "competitors": [
    {
      "id": "fitbod",
      "name": "Fitbod",
      "url": "https://fitbod.me",
      "kind": "direct",
      "oneLiner": "Generates each workout from your history and equipment.",
      "audience": "Self-directed gym-goers",
      "pricing": "$15.99/month, $95.99/year",
      "platforms": ["iOS", "Android", "Watch"],
      "strengths": ["..."],
      "weaknesses": ["..."],
      "brand": {
        "logo": "images/fitbod-logo.png",
        "colors": ["#0b0b0f", "#ff5a36", "#ffffff"],
        "fonts": ["Inter"]
      },
      "screenshots": [
        { "file": "images/fitbod-1.jpg", "moment": "workout", "caption": "Set logging with suggested weights", "device": "phone" }
      ],
      "sources": ["s1", "s2"]
    }
  ],
  "patterns": [
    { "kind": "table-stakes", "title": "Rest timers start automatically", "detail": "...", "seenIn": ["fitbod", "strong"] },
    { "kind": "gap", "title": "Nobody explains why a weight was suggested", "detail": "...", "seenIn": [] },
    { "kind": "trend", "title": "Coaching sold as async video check-ins", "detail": "...", "seenIn": ["future", "trainwell"] }
  ],
  "references": [
    { "title": "Strava's activity summary", "url": "...", "image": "images/ref-strava.jpg", "note": "Celebration without clutter" }
  ],
  "implications": [
    "One sentence each: what this means for the idea, written to feed the brief."
  ],
  "sources": [
    { "id": "s1", "title": "Fitbod pricing page", "url": "https://fitbod.me/pricing" }
  ]
}
```

Also on each competitor:

```json
"reviews": {
  "rating": 4.8, "count": "190k", "store": "App Store",
  "praise": [{ "quote": "short snippet", "source": "s5" }],
  "complaints": [{ "quote": "short snippet", "source": "s6" }]
},
"position": { "x": 0.7, "y": 0.2 },
"checked": "YYYY-MM-DD"
```

And at the top level:

```json
"axes": { "x": "Price (low → high)", "y": "Human coaching (none → full)" },
"visualLandscape": {
  "summary": "9 of 11 are dark with a single neon accent; almost none feel warm.",
  "recommendStyles": ["soft", "editorial"],
  "why": "Standing out means warmth and calm, not another dark dashboard."
}
```

- `kind` is `direct`, `adjacent` (same audience, different job) or `inspiration` (different market, worth learning from).
- `moments` let the page compare every competitor's screen for the same moment side by side.
- Screenshots carry `"source": "store" | "site" | "in-app"`. App Store images are marketing shots, not real flows, so the page labels them and never presents them as in-app.
- `brand.colors` come from the website's CSS first (it carries the real accent), app screenshot sampling second, and the agent checks them against the screenshots.
- Every fact traces to `sources`, and each competitor has a `checked` date the page shows ("checked 5 Dec").
- Gaps in `patterns` should cite review complaints where possible, not the agent's opinion.

## 4. The Research page

A scrolling page, not the zoom canvas. Max width around 1200px on desktop, single column on phone.

1. **Header:** topic, question, date, summary, counts ("11 competitors · 64 screenshots · 23 sources").
2. **Positioning map:** every competitor plotted on the two `axes`. One glance shows where the empty space is.
3. **Landscape:** a card per competitor with logo, name, one-liner, price, platforms, rating and a palette strip, grouped by kind. Tapping a card opens its full profile with every screenshot and review snippet.
4. **Compare by moment:** one row per moment, each a horizontal strip of that moment's screenshots from every competitor, labelled with where each image came from. Moments with thin coverage say so instead of looking broken.
5. **What users say:** the top praise and complaints across competitors, quoted and sourced.
6. **Visual landscape:** the branding wall (logos, palettes, typefaces side by side) and the style recommendation.
7. **Patterns:** three columns: table stakes, gaps, trends. On phone they stack.
8. **References:** an image grid of the inspiration pieces.
9. **What this means:** the implications, styled as the hand-off to the mockups.
10. **Sources:** numbered list, linked.

On phone, a sticky row of section chips (Landscape, Compare, Brands, Patterns…) jumps between sections.

## 5. Tools

- **`npm run capture -- <slug>`** opens each competitor's `url` in Playwright at phone and desktop size, saves screenshots into `images/`, and reads the site's actual brand colours and fonts from its CSS (most-used background, text and accent colours; declared font families). These become `brand.colors` and `brand.fonts` when the agent hasn't found better ones. Same Playwright setup as `npm run thumbs`.
- **App screenshots:** the agent downloads them from App Store and Google Play listings into `images/` and tags each with a moment.
- **Galleries behind a login** (Mobbin and similar): links in `references`, no images.
- **Drop folder (optional):** `research/inbox/`. Whenever the person has screenshots (from their own phone, Mobbin, anywhere), they drop them in and say "file the inbox". The agent identifies the app and moment, moves each image into `images/`, tags it `in-app` and updates the page. Research never waits on this: the agent always does the best it can from public sources first, and the inbox only adds to it.
- **Palette sampling:** the capture script also samples the dominant colours of each competitor's app screenshots (drawn to a canvas in Playwright), so palettes reflect the app, not just the marketing site.
- **`npm run check`** extends to research. It validates `research.json` against the shape above and checks that every image file exists, every `seenIn` and `sources` id resolves, and every screenshot's `moment` is defined. It warns when a competitor has no screenshots or no sources.

## 6. The procedure (to add to AGENTS.md, plus a `/research` skill)

1. **Scope.** Write the topic and question, the two map axes, and 3 to 5 moments that matter for this idea. Start with 6 competitors across the three kinds; more can be added later.
2. **Research.** One subagent per two or three competitors, in parallel. Each finds positioning, audience, pricing, platforms, strengths, weaknesses and review praise and complaints, citing a source for every fact.
3. **Capture.** Run `npm run capture`, then add app-store screenshots and tag them by moment and source.
4. **Synthesise.** Plot positions, write patterns (gaps grounded in complaints), the visual landscape with style recommendation, references and implications.
5. **Check.** `npm run check -- <slug>` until it passes.
6. **Hand over.** Link `?p=<slug>&v=research`.

Research is meant to be rerun in pieces: "add Caliber", "refresh Fitbod's pricing" or "file the inbox" each update only their part and its `checked` date.

## 7. How research shapes Explore

When a project has research, `/mockup` reads it before writing the brief. It changes three things:

1. **What gets designed.** The screens are chosen to show the opportunity, not just a generic home, action and detail set. If the biggest gap is "nobody explains why a weight was suggested", one of the three screens is the one that does. The brief gets a **From research** section listing which gaps and implications each screen answers, by id.
2. **What's on the screens.** Content follows the market: realistic pricing, the features users expect (table stakes) and the language they use in reviews.
3. **Which styles are shown.** The manifest takes `visualLandscape.recommendStyles` first, so the person sees the directions that stand out, plus one that matches the market as a control. If none of the five styles fits, the agent can propose a new one, but only when the person agrees, since styles are part of the fixed system.

On the canvas, Explore shows a slim note above the grid when research exists: "Designed to answer: why this weight? · coaching without the price · …", each linking back to the finding on the Research page. Each style's row heading says why it's there ("Recommended: stands out from 9 dark competitors" or "Control: matches the market").

Without research, everything works as it does today.

## 8. Build order

1. Navigation: the new bar, the view menu on phone, the floating canvas controls.
2. Research page renderer and the checker, built against a small hand-written sample.
3. `npm run capture`.
4. AGENTS.md section and `/research` skill, and the research-aware steps in `/mockup`, including the Explore note.
5. A real run: personal training apps. This is the token-heavy step. Its research subagents are a good fit for Sonnet.

Steps 1 to 4 are fixed system code. Step 5 is the first use of it.

## Deferred

- Cloudflare Access in front of the site before research with competitor screenshots goes public.
- Copyright of captured material: fine for private research, revisit with Access.
