@AGENTS.md

## Claude Code notes

- `/research <idea>` researches the market for an idea (see "Research" in AGENTS.md and `.claude/skills/research/SKILL.md`).
- `/mockup <idea>` runs the whole workflow in AGENTS.md: research, mood board and styles first if the project has none, then mockups and the visual review (see `.claude/skills/mockup/SKILL.md`).
- `/deep-dive <slug> <style>` maps and designs one style's full UI (see "Deep dives" in AGENTS.md).
- In step 3, use one subagent per style, all launched in a single message so they run in parallel.
- Start the canvas with `npm run dev` in the background before generating, so the person can watch screens appear.
