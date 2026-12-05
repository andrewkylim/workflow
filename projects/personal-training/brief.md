# Steady

**Idea:** a personal training app: coaching that adapts to you, without needing a gym membership or a trainer in the room.
**Audience:** people training at home three or four times a week, who want a real coach shaping their plan but can't justify $150 a month. They open the app before a session, log sets between reps with one hand, and check in with their coach a few times a week.

**Product:** Steady. A named human coach writes and adjusts your plan; the app does the logging. $39 a month, shown upfront.

**People:**
- Member: Priya Shah, member since Mon 14 Sep 2026. Trains at home with adjustable dumbbells (up to 32 kg) and a bench.
- Coach: Marcus Hale, Priya's coach since 14 Sep. Usually replies within 4 hours.
- Goal: "Get stronger at home, four days a week, with knees that don't ache on the stairs."

Today is Saturday 5 December 2026. Priya is in week 6 of an 8-week block (weeks 1 to 3 Foundation, 4 to 7 Build, 8 Test).

Navigation (phone tab bar, desktop sidebar): Today, Plan, Coach, Progress. "Coach" is Marcus's round photo (initials MH placeholder) with an unread dot, not a generic icon (`coach-one-tap-away`).

## Design principles

From `direction.principles` in `research/research.json`. Every screen follows all six; each style interprets them through its own `style.md` Components section.

1. **Price, first charge and cancelling sit under every commitment** (`price-in-plain-sight`): under the primary button on Today, a single muted line: "$39 a month · next charge Mon 14 Dec · cancel in two taps".
2. **Every change carries the coach's reason** (`coach-says-why`): what I saw, what I changed, what it means today; with Marcus's name and photo, placed next to the thing it explains.
3. **Logging is confirming, and a saved set looks saved** (`confirm-dont-type`): prefilled today, last time beneath, a large tick target (56px) per set, done rows unmistakably filled and marked "Saved".
4. **During rest, the countdown is the biggest thing on screen** (`rest-is-the-big-number`): bigger than the exercise name or elapsed time, with the next set beneath it.
5. **A real person, one tap away** (`a-person-one-tap-away`): Marcus's face and name in the navigation and beside every note.
6. **Progress in real kilos, not scores** (`progress-in-kilos`): kg per lift, a seven-day strip, no points, flames or heatmaps.

## From research

Each screen answers patterns from `research/research.json`:

- **Today** answers `billing-trust` (price and next charge in plain sight, cancelling one step away), `middle-price` ($39 for a person, not an algorithm) and `coach-continuity` (the coach's note explains today).
- **Workout** answers `prefilled-sets`, `fragile-logging` (every set saves as you tap), `same-workouts` (the reason for today's weight is on the set) and `video-form-checks`.
- **Plan** answers `same-workouts` (what changed from last week, each with a reason) and `coach-continuity` (the plan and its history belong to Priya).

## Screens

### Today (`home`)
Purpose: open the app before a session and know what to do and why.
Design notes: Marcus's note sits directly above or beside the session it explains (`coach-note-on-data`, `coach-says-why`). Primary button "Start Lower body B" full width in the thumb zone (`start-button`, `cta-label-says-next-step`), with the terms line beneath it (`price-under-cta`). Week as a seven-day strip with done, today, planned and rest clearly different (`week-strip`).
Content:
- Greeting: "Morning, Priya". Date: Saturday 5 December
- Today's session: "Lower body B", 6 exercises, about 45 min, dumbbells and bench. Button "Start Lower body B". Under it: "$39 a month · next charge Mon 14 Dec · cancel in two taps"
- Note from Marcus Hale (sent 07:12): "Your goblet squats looked easy on Wednesday, so I've put them up to 26 kg today. Keep the last rep of each set slow."
- This week (week 6 of 8, Build): Mon Upper A done, Wed Lower A done, Fri Upper B done, Sat Lower B today, Sun rest. "3 of 4 done"
- Messages: 1 unread from Marcus
- Membership card: "Steady coaching · $39 a month". "Next charge $39 on Mon 14 December." Links "Pause" and "Cancel in two taps"
- Desktop also shows:
  - Coach panel: Marcus Hale photo placeholder, "Your coach since 14 Sep · replies within 4 hours", last message from Priya (Thu 3 Dec): "Wrist felt fine on the floor press."
  - Progress snapshot: goblet squat 16 kg → 26 kg since week 1; 22 of 23 planned sessions done since 14 Sep

### Workout (`workout`)
Purpose: log sets mid-session, one hand, between sets.
State: Priya has just finished set 2 and is resting before set 3.
Design notes: the rest countdown is the largest element on screen, with "Next: set 3 · 26 kg × 10" beneath it (`timer-hierarchy`). Set rows show today prefilled and last time beneath, a 56px tick target, and done rows filled with "Saved" (`set-row-last-vs-today`, `set-commit-state`). Marcus's cue with his small avatar sits directly above set 3 (`coach-cue-in-set`). At most three labelled tools above the sets: How to, Swap, History, never icon-only (`exercise-tools-row`). The form-check request is a task on set 3 (`form-check-as-task`). No video behind numbers (`video-under-data`).
Content:
- Header: "Lower body B", elapsed 00:18:42, "Exercise 2 of 6", button "Finish"
- Save status: "Saved" with a tick (every set saves as you tap, even offline)
- Current exercise: Goblet squat, 26 kg
- Why this weight: "Up from 24 kg. Marcus: your three sets on Wednesday felt like a 6 out of 10."
- Sets (set, last time, today, done):
  - 1: last 24 kg × 10, today 26 kg × 10, done
  - 2: last 24 kg × 10, today 26 kg × 10, done
  - 3: last 24 kg × 10, today 26 kg × 10 prefilled, current set, button "Done"
- Rest timer: 0:48 left of 1:30, "Next: set 3 · 26 kg × 10"
- Marcus's cue above set 3: "Keep the last rep slow. Three seconds down."
- Tools: How to · Swap · History
- Form check: "Marcus asked for a side-on video of set 3". Button "Record set 3"
- Done: Romanian deadlift, 3 × 10 at 2 × 20 kg
- Up next: Bulgarian split squat 3 × 8 each leg, 12 kg · Hip thrust 3 × 12, 30 kg · Calf raise 3 × 15, bodyweight · Dead bug 3 × 10
- Desktop: the full exercise list beside the current exercise, plus the coach thread for this session (Marcus 07:12 note above)

### Plan (`plan`)
Purpose: see this week's plan and how it moved on from last week, with the reason for each change.
Design notes: each change shows the numbers (old → new, new value emphasised) and Marcus's reason beside it, attributed with his photo (`coach-says-why`, `same-workouts`). Goblet squat by week in real kg (`progress-in-kilos`, `strength-score`). The ownership note is prominent, not fine print (`coach-continuity`).
Content:
- Header: "Week 6 of 8 · Build". Dates: Mon 30 Nov to Sun 6 Dec
- Goal: "Get stronger at home, four days a week, with knees that don't ache on the stairs."
- What changed from week 5 (each with Marcus's reason):
  - Goblet squat 24 kg → 26 kg. "Wednesday's sets felt easy, a 6 out of 10."
  - Push-up → Dumbbell floor press, 3 × 10 at 14 kg. "You said your wrist ached on push-ups."
  - New: Hip thrust 3 × 12 at 30 kg. "Stronger hips take load off your knees."
  - Still 4 sessions of about 45 min. "You did all 8 sessions in weeks 4 and 5."
- Sessions this week: Mon Upper A, 44 min, done · Wed Lower A, 47 min, done · Fri Upper B, 42 min, done · Sat Lower B, 45 min, today · Sun rest
- Ownership note: "This plan and its history are yours. If you ever change coach, they start from here, not from scratch."
- Coach line: "Written by Marcus Hale · updated Sun 29 Nov"
- Desktop also shows:
  - The 8-week block as a timeline: Foundation (weeks 1 to 3), Build (4 to 7), Test (8), with week 6 marked
  - Goblet squat by week: 16, 18, 20, 22, 24, 26 kg
