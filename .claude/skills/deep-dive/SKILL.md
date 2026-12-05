---
name: deep-dive
description: Map and design the full UI of one chosen style from an existing mockup project, as a flow on its own canvas tab. Use when the person picks a style from the explore grid and wants to see the whole product in it.
argument-hint: <project-slug> <style-id>
---

Deep dive for: $ARGUMENTS

Follow "Deep dives" in `AGENTS.md` exactly:

1. Read `AGENTS.md`, the project's `brief.md` and `manifest.json`, and the explore screens for that style.
2. Start the canvas if it isn't running: `npm run dev` in the background.
3. Write `flow.json` and `brief.md` (step 1). Give the person the link `http://localhost:4321/?p=<slug>&d=<style-id>` to see the map, and wait for their go-ahead unless they already said to go straight through.
4. Fork the style and copy in the explore screens (steps 2 and 3).
5. Split the missing screens into 3 or 4 groups and launch one subagent per group in a single message. Give each one the paths to `AGENTS.md`, the dive's `brief.md`, `flow.json` and `style.md`, its list of screen ids, and the instruction to read the existing screens in the dive folder first, write only its own files, and run `npm run check -- <slug>` before finishing.
6. Run `npm run check -- <slug>` and `npm run thumbs -- <slug>` yourself, then give the person the link and a line on what's in the flow.

If no project or style was given, ask which in one sentence.
