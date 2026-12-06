# Guide: concepts

Stage 2 of the workflow in `AGENTS.md`, after the research teardown and before the principles, mood board and styles. Styles change how the product looks. Concepts change what the product **is**. An idea like "an app for a pádel club" could be built around booking a court, finding a fourth player, a ladder league or the club's social life, and each would be a different product with a different home screen. This step sketches three or four of those takes side by side, names them, pitches them, and picks one to take forward.

It shows as the **Concepts** view (`?p=<slug>&v=concepts`): one row per concept, its pitch beside two phone sketches.

## 1. Find the takes

Read the research first: `patterns` (especially `gap`), the `journeys` and their friction, `implications`, and the `adjacent` and `inspiration` competitors. Each concept starts from something there.

A concept is what the product is **built around**: the one thing a person opens it to do, the loop they come back for. Write that first, in a few words ("finding a fourth player for tonight"). Then test the set:

- **Different home screens.** If two concepts would open on the same screen, they're one concept.
- **Each answers something.** Every concept names the research patterns it answers.
- **At least one stretch.** One concept should borrow its core from another market (an `inspiration` competitor, a game, a ritual) rather than fix the obvious gap.

Make 3 or 4. Fewer and there's nothing to compare. More and none get sketched properly.

## 2. Write each one

`projects/<slug>/concepts/concepts.json`:

```json
{
  "question": "What could a pádel club's app be built around?",
  "created": "YYYY-MM-DD",
  "style": "swiss",
  "chosen": "make-four",
  "why": "One or two sentences on why this one goes forward, grounded in the research.",
  "concepts": [
    {
      "id": "make-four",
      "names": ["Make Four", "Cuarto", "The Fourth"],
      "pitch": "Never cancel a game for want of a fourth player.",
      "for": "Club regulars on a weekday afternoon, short of one player for tonight",
      "builtAround": "Finding a fourth player at your level",
      "answers": ["<pattern ids from research.json>"],
      "risk": "Members will play with someone they've never met if the level matches",
      "borrowedFrom": "Only on the stretch concept: the market or ritual its core comes from, e.g. Strava's activity feed",
      "core": { "id": "find-player", "name": "Find a fourth" }
    }
  ]
}
```

- **Names:** three candidates, your pick first. Mix the kinds: one plain and descriptive, one evocative, one coined or in the market's language. Short enough to say across a court. Not a competitor's name or close to one (check `competitors` in the research). No generic category words ("PadelApp", "ClubHub").
- **Pitch:** one line, under 12 words, saying what changes for the person. No "all-in-one", "ultimate" or "revolutionise".
- **For:** a person in a moment, not a demographic.
- **Risk:** the assumption that, if it's false, kills this concept. Specific enough that someone could test it in a week.
- **Core:** the one screen the concept is built around. Its id can't be `listing`.
- **Borrowed from:** on the stretch concept only, the market, product or ritual its core comes from. Leave it out on the others.

## 3. Sketch two screens each

For each concept, write two phone screens in `projects/<slug>/concepts/<concept-id>/`, in the one plain shared style named in `style` (usually `swiss`), so the comparison is between ideas, not looks:

- **`listing.html`, the store listing.** What someone sees before they install it: an app icon (inline SVG), the name, the pitch as the subtitle, three short lines on what it does, a Get button, and below them a framed preview of the core screen's top half: copy the core screen's top markup into a bordered box and trim it, rather than embedding the file. If the listing can't make the concept clear, the concept isn't clear yet.
- **`<core-id>.html`, the core screen.** The screen the concept is built around, with real content: names, levels, times, prices. Invent them for this product, as in a brief.

The screen rules in `AGENTS.md` apply (template, tokens only, no scripts, images only from `assets/`), with these links:

```html
<link rel="stylesheet" href="../../../../styles/base.css">
<link rel="stylesheet" href="../../../../styles/swiss/tokens.css">
```

Phone only: no desktop layout is needed. People in a sketch come from `npm run art` and icons from `npm run icon`, like anywhere else (`assets/swiss/`).

## 4. Choose and carry on

Set `chosen` and write `why`: which concept answers the biggest gap, has the most testable risk, or simply has the strongest pitch. Then carry on with the workflow. The chosen concept now drives everything after it:

- The **brief**'s Idea is its pitch, and its picked name is the product's name in every screen.
- The **principles** (Research step 6) are written for it.
- **Mockups** add its store listing as a screen (`{ "id": "listing", "name": "Store listing" }`), so every style shows whether the name and pitch still hold up.

The other concepts stay on the Concepts view. If the person says "take <concept> forward instead", change `chosen` and redo the stages after this one. If they want to keep both, start a sibling project (`<slug>-<concept-id>`) by copying `research/` and `concepts/` into it, with its own `chosen`.

## Checklist

- [ ] 3 or 4 concepts, each built around something different, each opening on a different screen.
- [ ] Every concept names the research patterns it answers; at least one borrows from another market.
- [ ] Three names each, pick first, none close to a competitor's.
- [ ] Pitch under 12 words; risk specific enough to test.
- [ ] `listing.html` and the core screen sketched for every concept, in one shared style.
- [ ] `chosen` and `why` set.
- [ ] `npm run check -- <slug>` passes, then `npm run thumbs -- <slug>`.
