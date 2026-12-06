# Guide: the visual review

For step 5 of the mockup procedure in `AGENTS.md`, after `npm run thumbs`. `npm run check` proves the screens are valid. It can't tell you whether they are any good. This step does, by looking at them.

**You need to be able to read images.** If you can't, stop and tell the person the screens haven't been reviewed. If you can, review with the strongest model you have, and ideally not the one that wrote the screens: a writer rarely sees its own gaps.

## 1. Look at everything first

Open every preview image: `projects/<slug>/<style>/<screen>.phone.jpg` and `.desktop.jpg`, for every style in the manifest. Have the brief's Design principles and each screen's Design notes open beside them. The stored previews are about 200px wide, good for spotting layout but too small to read text. Render each screen yourself at 390×844 and 1440×900 (Playwright or any browser), and save those captures outside the repo. Use the viewport capture for questions 1, 2 and 9, which are about what a person sees first, and a full-page capture for question 4, so content under a fixed tab bar counts.

## 2. Score each screen

Write `projects/<slug>/review.md`, one section per style, one block per screen. Each answer is a short observation of what you see, then **pass** or **fail**. Describe, don't praise: "the Start button is a grey pill under the fold" is useful, and "looks clean" isn't.

```markdown
## Coach's Notebook

### home
1. First glance: the eye lands on Marcus's note, then the Start button. Brief says the next session matters most. **pass**
2. Main action: "Start Lower body B", full width, bottom of the phone frame, 56px tall. **pass**
3. Hierarchy: one biggest thing (the session title); stats are a step down. **pass**
4. Content: all brief items present; "week 6 of 8" missing on desktop. **fail**
5. Principles: price-in-plain-sight under the button; coach-says-why as the note. **pass**
6. Distinct: same two-column card grid as Clear Ledger on desktop; only colour differs. **fail**
7. Finish: grey placeholder box captioned "coach photo" is the largest thing on desktop. **fail**
8. Desktop: rail plus two columns, but the right 400px is empty. **fail**
9. Believable: no. Biggest thing stopping it: the placeholder photo.

Fixes:
- Add "Week 6 of 8" above the session title on desktop.
- Replace the photo placeholder with the drawn coach portrait (`assets/coach-notebook/marcus.svg`), 96px circle, beside the note.
- Desktop: put the coach thread in the right column, as `style.md` says, instead of leaving it empty.
```

The nine questions:

1. **First glance.** Where does your eye land first, and second? Is that what the brief says matters most on this screen?
2. **Main action.** What is the primary action, where is it, how big, what does it say? On phone it should sit in the bottom half, inside the first 844px. If the brief gives this screen no action (a read-only view), name the one thing it must be read for and check that instead.
3. **Hierarchy.** Is there one clear biggest thing? Count the sizes competing for attention: more than three is a fail.
4. **Content.** Every heading, label, name and number from the brief, word for word, punctuation included ("·" is not ","). Only letter case may differ, and only where the style's `style.md` sets it (for example uppercase display type). Check desktop separately: it shows more.
5. **Principles.** For each Design note on this screen, where is it visible? A note you can't point at is a fail.
6. **Distinct.** Put this screen beside the same screen in the other styles. Would someone describe them with different words? Is the layout or a component's form different, not only its colour and font? Is the style's **Signature** element (from its `style.md`) on the screen? The control has no Signature: judge it only on whether it reads differently from the directions.
7. **Finish.** Look for what makes a mockup look like a wireframe: grey boxes with captions, stick figures or line drawings of people where the style promised illustration (replace them with `npm run art`), hand-drawn icons or icons in a weight other than the one `style.md` names (use `npm run icon -- <name> --weight <weight>`), default-looking buttons, text that overflows or is cut off, misaligned edges, uneven spacing, empty areas larger than a card. A chat or message column is allowed open space, as long as the messages sit by the composer.
8. **Desktop.** Navigation at the side or top, more than one column, the width used. A stretched phone is a fail.
9. **Believable.** Would this pass as a screenshot of a shipped product on its store page? If not, name the single biggest thing stopping it.

## 3. Write fixes as instructions

Every fail gets a fix in the same form as a teardown takeaway: which element, what changes, how big, where. "Improve the hierarchy" is not a fix. "Make the countdown `--text-4xl` and move elapsed time into the header at `--text-sm`" is.

If the same fail shows up on every screen of a style, the cause is usually in the style, not the screens: fix the style's `style.md` (a component's form, the Signature, the Imagery rules) and say so in the review.

## 4. Fix, redraw, look again

1. Make the fixes yourself, or start a fresh agent per style with that style's fixes in its brief. Don't send fixes to an agent that has already finished: it may treat them as coming from a stranger and refuse.
2. `npm run check -- <slug>`, then `npm run thumbs -- <slug>`.
3. Render the screens again and re-score only the questions that failed. Add a dated "Round 2" line under each screen with just those answers; questions that passed stay as they were, unless a fix changed them.

Stop after three rounds. Whatever still fails goes in the hand-over, plainly: "Market Dark's workout screen still has no clear main action."

## 5. Hand over

In the summary to the person, give for each style: what changed in review, what still fails, and which style you would take forward and why. `npm run check` stops warning about the review once `review.md` is newer than every screen.

## Checklist

- [ ] Every screen of every style has nine answers in `review.md`, each an observation, not an adjective.
- [ ] Every fail has a fix written as an instruction.
- [ ] Fixes were made, previews redrawn and failed screens looked at again.
- [ ] The hand-over says what still fails.
