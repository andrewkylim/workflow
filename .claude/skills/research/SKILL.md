---
name: research
description: Research the market for an idea (competitors, their screens, branding, reviews, patterns) and show it as the Research view on the canvas. Use when the person asks to research, survey or understand the landscape for an idea, or to update existing research.
argument-hint: <idea or project slug>
---

Research this: $ARGUMENTS

Follow "Research" in `AGENTS.md` exactly:

1. Read `AGENTS.md` and `styles/index.json`. Start the canvas if it isn't running: `npm run dev` in the background.
2. If this is a new idea, pick a slug and write `projects/<slug>/manifest.json` with `title`, `idea` and `created`. If the project exists and has research, this is an update: change only what was asked.
3. Scope: write `research/research.json` with the topic, question, axes, moments and 6 competitors (ids, names, urls, kinds).
4. Launch one subagent per two or three competitors in a single message. Give each one the path to `AGENTS.md`, the slug and its competitor ids, and the instruction to research them as step 2 describes, saving images into `projects/<slug>/research/images/` and returning each competitor as JSON. Merge their results into `research.json` yourself so only one agent writes the file.
5. Run `npm run capture -- <slug>` (run `npm install` first if Playwright is missing).
6. Synthesise: summary, patterns, visual landscape, references, implications, sources.
7. Teardown (step 5 in `AGENTS.md`): launch two subagents in one message, splitting the moments between them, on the most capable model available. Each follows `docs/guides/teardown.md`, looks at the actual screenshots, judges design decisions as works, fails or mixed with evidence, and writes `research/parts/teardown-<n>.json`; one of them also writes the journeys. Merge their findings and new sources into `research.json`.
8. Concepts (stage 2 of the workflow), following `docs/guides/concepts.md`: 3 or 4 takes on what the product is, each with names, a pitch, its risk and two phone sketches; choose one and say why. Link `?p=<slug>&v=concepts`.
8b. Direction (step 6), for the chosen concept, following `docs/guides/direction.md` and `npm run palette -- <slug>`: write the principles, decide what each direction is for, build the mood board (`docs/guides/moodboard.md`, `npm run photos`), then the four direction styles and the control in `projects/<slug>/styles/`, each with a `style.md` that has a Components section citing findings.
9. Run `npm run check -- <slug>` and fix every problem.
10. Link `http://localhost:4321/?p=<slug>&v=research` and summarise the market and the direction in a few lines. Mention that mockups made next will use the project styles and principles.

If no idea was given, ask for one in a single sentence.
