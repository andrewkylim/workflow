# Plan: from research to design

Status: built on 2026-12-05. `AGENTS.md` is the working procedure.

Today research decides **what** the screens say (content, which screens) and **which of five fixed looks** to use. It never decides how the product should look or behave. The Steady mockups show the cost: the "stand apart" recommendation produced Editorial, whose red accent sits close to Caliber's red, because the palette was hard-coded long before anyone looked at the market.

The fix is to add the missing step: a teardown of what competitors' designs do and whether it works, which then produces the design direction, the project's own styles and the rules its screens follow.

```
Market (competitors, reviews)  →  Teardown (what works, what fails)  →  Direction (principles, styles, components)  →  Screens
```

## 1. Teardown: what works and what doesn't

A new part of `research.json`. Each finding is one design decision seen in the market, judged:

```json
"teardown": [
  {
    "id": "set-row-last-vs-today",
    "moment": "workout",
    "aspect": "component",
    "title": "Last time beside today on every set",
    "observed": "Fitbod and Caliber put the previous reps and weight in a quiet column beside prefilled inputs.",
    "seenIn": ["fitbod", "caliber"],
    "shots": ["images/fitbod-2.jpg", "images/caliber-4.jpg"],
    "verdict": "works",
    "evidence": [
      { "kind": "review", "quote": "suggests workouts without me thinking about it", "source": "fitbod-s3" },
      { "kind": "convergence", "note": "2 of the 2 loggers do it" }
    ],
    "takeaway": "Prefill today from last time, show last time quieter beside it, one tap to confirm."
  }
]
```

- **`aspect`** says what kind of decision it is:
  - `layout`: what is biggest, what comes first.
  - `component`: buttons, set rows, timers, cards, navigation, charts.
  - `flow`: the steps through a journey, where price and paywalls appear.
  - `visual`: palette, type, imagery, density.
  - `copy`: tone and wording.
- **`verdict`** is `works`, `fails` or `mixed`.
- **`evidence`** is what the verdict rests on, and the page shows it:
  - `review`: a sourced quote tied to the UI, such as "can't tap anything on the map without being prompted to subscribe".
  - `convergence`: most of the market does it, so users expect it.
  - `judgement`: a design principle such as thumb reach, contrast or one-handed use, labelled as opinion.
  - `in-app`: seen in real screens from the inbox.

  Nothing is marked `works` or `fails` without at least one piece of evidence.
- **Honest limits:**
  - Store images are marketing shots, so teardown findings from them describe what a product chooses to show off, not how it really behaves.
  - Flows from public sources are partial.
  - The inbox (your own screenshots) is how findings get stronger, and findings from it carry `in-app` evidence.

### Journeys

Teardown findings about flows lean on **journeys**: the steps a competitor takes a person through, from public sources.

```json
"journeys": [
  {
    "id": "caliber-start", "competitor": "caliber", "name": "Download to first workout",
    "steps": ["Questionnaire", "Book a consultation call", "Price revealed on the call", "Plan arrives within 12 hours"],
    "friction": [2],
    "sources": ["caliber-s2"]
  }
]
```

Set side by side, they show things a feature list can't: Fitbod gets you into a workout in minutes, while Caliber and Future put a call and a hidden price in the way.

## 2. Direction: principles, styles and components

The synthesis that turns the teardown into decisions, at the top level of `research.json`:

- **`direction.principles`:** 4 to 6 design rules, each citing the teardown and pattern ids it rests on. Examples:
  - "The coach's reason sits on every change" (`same-workouts`, `coach-note-inline`).
  - "Price is visible before sign-up and on Today" (`billing-trust`, `caliber-start`).
- **Project styles:** the product's own looks, written to `projects/<slug>/styles/<id>/`, each with a `tokens.css` and a `style.md`.
  - **Same contract:** they use the same token names as every style, so the checker, canvas and screens work unchanged. Fonts can be any Google Font, as tokens already `@import` them.
  - **2 directions:** each answers the principles a different way, for example a warm, human, coach-led look against a calm, numerical, trust-led one.
  - **1 control:** built from the market's own measured palettes and fonts. It is the honest baseline ("what if we looked like everyone else?"), rather than a fixed style that happens to be dark.
  - **What `style.md` covers:** colour, type and layout like today, plus a **Components** section (primary button, set row, coach note, timer, navigation, charts). Each rule comes from the teardown, with its finding id. For example, "Primary button: full width, bottom of the thumb zone, label says the action ('Start Lower body B'), from `cta-label-generic`."
  - **Listing and metadata:** `projects/<slug>/styles/index.json` lists them with name, summary, swatches, `role` (`direction` or `control`) and `basis` (the ids that justify them).
- **Rules the checker enforces:**
  - Directions must stay clear of every competitor's accent colour (a minimum colour distance from each measured brand accent), and their display font must not be one a competitor uses.
  - The control is exempt.
  - Token names must match the contract.

The five shared styles in `styles/` stay as they are. Projects without research still use them, and you can still add one to a project for comparison.

## 3. Screens

- **The brief** gains:
  - a **Design principles** section;
  - per-screen **design notes** that cite teardown ids. For example, Workout: "set row per `set-row-last-vs-today`; rest timer per `timer-glanceable`; form check per `form-video-loop`."
- **The manifest** lists the project styles: the two directions first, then the control.
- **Style agents** get the project style's `style.md` (with its components), the principles and the teardown takeaways for their screens. They no longer get only a colour scheme.
- **Screens** link their style's tokens at `../styles/<id>/tokens.css`.
- **Deep dives** read the journeys and principles when mapping the full flow. For example, if the principle is "price before sign-up", the onboarding section shows it.

## 4. The Research page

Three new sections between "What users say" and "Patterns":

- **Design teardown:** grouped by moment. Each finding is a card showing:
  - the screenshot;
  - a verdict pill (Works, Fails, Mixed);
  - what was observed;
  - the evidence, with quote and source;
  - the takeaway.

  Filter by aspect: layout, components, flows, visual, copy.
- **Journeys:** one row per competitor, steps as a chain, friction steps marked.
- **Direction:** the principles, then a card per project style. Each card is drawn in that style's own fonts and colours: swatches, a type specimen, a sample button, set row and coach note, and why it exists.

"Visual landscape" keeps the colour wall, and its style recommendation moves into Direction.

## 5. Build order

1. **Data and checker:** `teardown`, `journeys` and `direction` in `research.json`; project styles (contract, accent distance, font clash); manifest styles that resolve to project styles.
2. **Canvas:**
   - project styles in Explore (names, swatches);
   - the server and build skip `styles/` when listing style folders;
   - the three new Research sections.
3. **Procedure:**
   - `AGENTS.md` research gets step 4b (teardown and journeys) and step 4c (direction and project styles);
   - the mockup procedure uses project styles, principles and design notes;
   - deep dives read journeys;
   - the `/research` and `/mockup` skills are updated.
4. **Steady again:**
   1. Teardown and journeys from the 36 store screenshots, 12 site captures and the review sources, with two subagents split by moment.
   2. Then direction and three project styles.
   3. Then the brief's design notes.
   4. Then the 9 screens regenerated, one subagent per style.

   The old fixed-style screens are replaced, since the project styles supersede them.

Steps 1 to 3 are system code. Step 4 is the token-heavy part: roughly the cost of the research run plus the mockup run together.
