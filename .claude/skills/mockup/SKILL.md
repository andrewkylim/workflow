---
name: mockup
description: Generate phone and desktop mockups of an idea in every style on the local canvas. Use when the person asks to mock up, prototype or visualise an app, site or screen idea.
argument-hint: <idea>
---

Generate mockups for this idea: $ARGUMENTS

Follow "The workflow" in `AGENTS.md`. If the project has no research and the person didn't ask to skip it, first do stages 1 to 4 (research, concepts, mood board, styles) as `.claude/skills/research/SKILL.md` describes, and give the person the Research, Concepts and Mood links as each is ready. Then the mockups, following "Mockups" in `AGENTS.md` exactly:

1. Read `AGENTS.md` and `styles/index.json`.
2. Start the canvas if it isn't running: `npm run dev` in the background.
3. Write `projects/<slug>/brief.md` and `projects/<slug>/manifest.json` (steps 1 and 2). If the project already has `research/research.json`, read it first and follow "When a project has research" in `AGENTS.md`: screens that answer the research, its styles first, and `answers` and `styleNotes` in the manifest.
4. Launch one subagent per style in a single message. Give each one:
   - the path to `AGENTS.md`, the brief and the manifest,
   - its style id, and the instruction to read its `style.md` and `tokens.css` (`projects/<slug>/styles/<style>/` for a project style, else `styles/<style>/`),
   - for a project with research: the brief's Design principles and the takeaways of the teardown findings its screens use,
   - the files in `projects/<slug>/assets/<style>/`, if any, and the instruction to use them instead of placeholders,
   - its line from the manifest's `styleNotes`, if any, and what that means for the screens (for example, a style recommended for warmth should make the coach's words feel personal),
   - the instruction to write only `projects/<slug>/<style>/*.html` and to run `npm run check -- <slug>` before finishing, fixing only problems in its own files.
5. When they finish, run `npm run check -- <slug>` yourself and fix anything left, then `npm run thumbs -- <slug>` to draw the preview images (run `npm install` first if Playwright is missing).
6. Review the previews yourself, following `docs/guides/review.md`: score every screen in `projects/<slug>/review.md`, fix what fails (yourself, or with a fresh agent per style that gets the fixes in its brief), redraw with `npm run thumbs -- <slug>` and look again, up to three rounds.
7. Give the person the link `http://localhost:4321/?p=<slug>`, a short note on how the styles differ, what the review fixed and what still fails.

If no idea was given, ask for one in a single sentence.
