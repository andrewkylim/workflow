# Guide: the design teardown

For Research step 5 in `AGENTS.md`. The goal is to find out what competitors' designs do and whether it works, as evidence the new product's design can stand on. This guide breaks that into small, concrete tasks any model can do well.

**You need to be able to read images.** If you can't, stop here and tell the person: the teardown can't be done from text alone, and made-up findings are worse than none.

## 1. Fill one form per screenshot

Work through the images one at a time. For each screenshot (`research/images/<id>-<n>.jpg` and the `-site-` captures), answer these questions in a scratch file, `research/parts/forms-<moment>.md`. Short, literal answers. Describe what is on the screen, not what you think of it.

```
### fitbod-6.jpg (Fitbod, workout, store image)
1. Moment: which moment is this? (onboarding, workout, coach, progress…)
2. Largest element: what is the single biggest thing on screen? (text, number, image)
3. Right for the moment? What does a person in this moment most need to know or do? Is the largest element that?
4. Primary action: what is the main button? Where is it (top, middle, bottom, thumb zone)? How big? What does its label say?
5. Secondary actions: what else can be tapped? Labelled, or icons only?
6. States: can you tell what is done, current and upcoming? How (fill, colour, tick, outline only)?
7. Numbers: which numbers are shown? Which is biggest? Units?
8. People: is a real person (coach, trainer) visible? Face, name, where?
9. Money: is a price, trial or cancel term visible? Where, relative to the main button?
10. Look: background (dark/light), accent colour, type (serif, grotesque, condensed, uppercase), imagery (people, product, abstract).
11. Words: quote the headline and button label exactly. Tone: calm, hyped, clinical, friendly?
12. Complaints: which review complaint in research.json, if any, is about something on this screen? Quote its id.
```

Twelve plain answers per screenshot is the whole job at this stage. Don't judge yet.

## 2. Compare the forms, question by question

Now read across all forms for one moment and one question at a time. Write down where they agree, where they differ, and where an answer to question 3 was "no":

- **Q2 and Q3 across all workout screens** → "The biggest number is elapsed time in 3 of 3; the person needs rest left." That is a finding.
- **Q6 across set-logging screens** → "Done and planned sets differ only by outline." Check Q12: Fitbod reviewers complain that sets are forgotten. That is a finding with review evidence.
- **Q9 across onboarding screens** → "Only Future shows a price under the button." Pair it with the billing complaints. Another finding.

A finding is born from a pattern across forms, a mismatch (Q3 = no), or a complaint that points at a screen (Q12).

## 3. Write each finding

```json
{
  "id": "timer-hierarchy",
  "moment": "workout",
  "aspect": "component",
  "title": "The biggest number is elapsed time, not rest left",
  "observed": "Fitbod's active workout is topped by a giant 0:14:42 elapsed clock. Trainwell fills its top bar as a progress meter. Ladder lays elapsed time in small text over video.",
  "seenIn": ["fitbod", "trainwell", "ladder"],
  "shots": ["images/fitbod-6.jpg", "images/trainwell-2.jpg", "images/ladder-2.jpg"],
  "verdict": "mixed",
  "evidence": [
    { "kind": "convergence", "note": "3 of 3 apps with a live workout screen show a timer at the top." },
    { "kind": "judgement", "note": "Mid-workout the question is 'when is my next set?'. Elapsed time answers nothing actionable." }
  ],
  "takeaway": "During rest, make the countdown the largest element on screen, readable at arm's length, with the next set's reps and weight beneath it. Show elapsed time small in the header."
}
```

### Good and weak, side by side

| | Weak | Good |
|---|---|---|
| **title** | "Clean workout screen" | "The biggest number is elapsed time, not rest left" |
| **observed** | "Fitbod has a nice, modern layout." | "Fitbod's active workout is topped by a giant 0:14:42 elapsed clock." (Specific: names the element, its size, its content.) |
| **verdict** | `works` with no reason | `mixed`: everyone shows a timer (good) but the wrong one (bad). |
| **evidence** | `{ "kind": "judgement", "note": "Looks good" }` | A review quote about this screen, a count across competitors, and a judgement that names the principle (thumb reach, arm's length, one hand). |
| **takeaway** | "Make the workout screen user-friendly." | "During rest, make the countdown the largest element on screen… with the next set's reps and weight beneath it." (An instruction a designer could follow without asking anything.) |

Rules that make the difference:

- **Observed names things.** Elements, sizes, positions, exact labels. If you wrote an adjective (clean, modern, intuitive), replace it with what you saw.
- **Every verdict has a reason a stranger could check.** Prefer, in order: a review quote about that screen (`review`), a count across competitors (`convergence`), then a named design principle (`judgement`). A finding resting only on judgement is the weakest kind; have no more than a third of them.
- **Find failures, not only good ideas.** A teardown with no `fails` or `mixed` has missed the point. Look for Q3 = no and for Q12 complaints.
- **The takeaway is an instruction.** It says what our product's screen does: which element, how big, where, labelled how. If it starts with "consider" or "ensure a good", rewrite it.
- **Store images are marketing.** They show what a product chooses to show off. Say so when a finding rests only on them.
- **Quotes are verbatim.** If you only have a summary of a page, put it in `note` as a paraphrase with kind `article`.

## 4. Journeys

For each competitor, write the steps from download to first workout from its store listing, FAQ, help pages and review articles. Mark as `friction` the steps that cost people (a call, a payment, a wait, a hidden price), and explain why in `notes`. If a step's position is unknown, say so in `notes` instead of guessing.

## 5. Check before you finish

- [ ] 15 to 25 findings, covering every moment that has screenshots.
- [ ] At least 3 `fails` or `mixed`, each pointing at a complaint or a Q3 mismatch.
- [ ] At least half the findings have `review` or `convergence` evidence.
- [ ] No adjective-only `observed`. No takeaway starting "consider" or "ensure".
- [ ] Every `shots` path exists, every `source` id is in `sources`.
- [ ] `npm run check -- <slug>` passes, and read its quality warnings.
