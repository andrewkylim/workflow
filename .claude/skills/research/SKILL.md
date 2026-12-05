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
7. Run `npm run check -- <slug>` and fix every problem.
8. Link `http://localhost:4321/?p=<slug>&v=research` and summarise the market in two lines. Mention that mockups made next will start from the implications.

If no idea was given, ask for one in a single sentence.
