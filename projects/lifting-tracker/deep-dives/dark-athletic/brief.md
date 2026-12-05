# Lifting Tracker: Dark Athletic deep dive

Extends `../../brief.md`. Same person (Sam), same data, same week. The session in the workout screens is Push Day B on Thursday 4 December 2026: the preview and exercise detail are seen before or during it, so they only show earlier sessions; the bench record (92.5 × 3) is set in it. Overhead Press 57.5 × 5 was set earlier, in Push Day A on Monday 1 December. `home`, `log-workout` and `progress` already exist here and are the reference for how this style looks: match their components, spacing, navigation and tone exactly.

**Navigation:** phone has a bottom tab bar (Home, Workouts, Progress, Profile). Desktop has the slim left rail used in `home.html`. Onboarding, rest timer and workout summary are full-screen with no tab bar or rail. Mark the active tab.

**Push Day B** (5 exercises, about 55 min): Overhead Press 3 × 5, Bench Press 4 × 5, Incline Dumbbell Press 3 × 10, Cable Fly 3 × 12, Triceps Pushdown 3 × 12.

## Onboarding

### Welcome (`welcome`)
Purpose: first open of the app.
Content: app name "LIFT LOG", headline "Get stronger. See it.", subline "Log every set in seconds. Watch your lifts climb.", primary button "Get started", text link "I already have an account". Three small proof points: "Log a set in 2 taps", "Auto rest timer", "Estimated 1RM for every lift".

### Goals (`goals`)
Purpose: set the main goal and experience.
Content: step "1 of 2", heading "What are you training for?". Options (single choice, "Build strength" selected): Build strength, Build muscle, General fitness, Powerlifting meet prep. Experience (segmented, "Intermediate" selected): Beginner (under 1 year), Intermediate (1 to 3 years), Advanced (3+ years). Button "Continue".

### Schedule (`schedule`)
Purpose: choose training days and split.
Content: step "2 of 2", heading "When do you train?". Days Mon to Sun, selected: Mon, Wed, Thu, Sat ("4 days a week"). Suggested split card, selected: "Push / Pull / Legs" with the week laid out: Mon Push Day A, Wed Pull Day, Thu Push Day B, Sat Legs. Alternative option: "Upper / Lower". Toggle "Remind me 1 hour before" on. Button "Finish setup".

## Today

### Home, first day (`home-empty`)
Purpose: home before any workout is logged (empty state).
Content: greeting "Welcome, Sam". Today's plan card: "Push Day A", 5 exercises, about 50 min, button "Start first workout". Empty states: streak "0 days, start today", weekly volume "No sets yet", personal records "Your first records will appear here". A short checklist: "Set your goal" (done), "Pick training days" (done), "Log your first workout" (not done).

### Workout preview (`workout-preview`)
Purpose: look over today's session before starting.
Content: "Push Day B", "5 exercises · about 55 min · last done Thu 27 Nov". Exercise list with sets × reps and last top set: Overhead Press 3 × 5 (last 55 × 5), Bench Press 4 × 5 (last 85 × 5), Incline Dumbbell Press 3 × 10 (last 30 × 10), Cable Fly 3 × 12 (last 15 × 12), Triceps Pushdown 3 × 12 (last 32.5 × 12). Note: "Bench target today: 87.5 kg (+2.5)". Buttons "Begin workout", "Edit".

## Workout

### Rest timer (`rest-timer`)
Purpose: full-screen rest between sets, glanceable from a bench.
Content: huge "1:32" with ring progress (1:32 of 2:30 left), label "REST". Up next: "Bench Press · Set 4 of 4 · 87.5 kg × 5". Buttons "−15s", "+15s", "Skip rest". Small line: "Set 3 logged: 87.5 × 4".

### Exercise detail (`exercise-detail`)
Purpose: form cues and history for the current exercise.
Content: "Bench Press", muscles "Chest · Triceps · Front delts", a simple diagram placeholder. Form cues: "Feet planted, shoulder blades pinched", "Bar to lower chest", "Press up and slightly back". Last 3 sessions: Thu 27 Nov 85 × 5, 5, 5, 5; Thu 20 Nov 85 × 5, 5, 5, 4; Thu 13 Nov 82.5 × 5, 5, 5, 5. Best set before today: 85 × 5 (Thu 27 Nov). Estimated 1RM before today 103 kg.

### Workout summary (`workout-summary`)
Purpose: finished workout and a celebration.
Content: "WORKOUT COMPLETE", "Push Day B · 54 min". Stats: volume 6,240 kg, 16 sets, 1 new record. Record: "Bench Press 92.5 kg × 3, new best". Per-exercise list with sets done. Streak "13 days". Buttons "Done", "Share".

## Progress

### Lift history (`lift-history`)
Purpose: every session for one lift.
Content: "Bench Press", estimated 1RM 104 kg, filter tabs "All sets" (selected), "Top sets", "Volume". Sessions list, newest first: Thu 4 Dec top set 92.5 × 3, volume 2,012 kg; Thu 27 Nov 85 × 5, 1,700 kg; Thu 20 Nov 85 × 5, 1,615 kg; Thu 13 Nov 82.5 × 5, 1,650 kg; Thu 6 Nov 82.5 × 5, 1,568 kg. Small bar chart of volume for those 5 sessions.

### Personal records (`personal-records`)
Purpose: all bests in one place.
Content: heading "Personal records", "14 records this year". Records: Squat 135 kg × 3 (Sat 29 Nov), Deadlift 160 kg × 3 (Sat 22 Nov), Bench Press 92.5 kg × 3 (Thu 4 Dec, NEW), Overhead Press 57.5 kg × 5 (Mon 1 Dec, NEW), Pull-up bodyweight + 15 kg × 5 (Wed 3 Dec). Each shows estimated 1RM: 142, 171, 104, 66, n/a.

## Plan and profile

### Programme (`programme`)
Purpose: the weekly plan (Workouts tab).
Content: "Push / Pull / Legs", "Week 12 of 16". Week strip: Mon Push Day A (done), Wed Pull Day (done), Thu Push Day B (done), Sat Legs (planned). Each workout card lists its exercises: Push Day A (Bench Press, Overhead Press, Dips, Lateral Raise, Skull Crusher); Pull Day (Deadlift, Pull-up, Barbell Row, Face Pull, Curl); Push Day B (as above); Legs (Squat, Romanian Deadlift, Leg Press, Leg Curl, Calf Raise). Button "Edit programme".

### Exercise library (`exercise-library`)
Purpose: find an exercise to swap in.
Content: search field "Search exercises", filter chips: All (selected), Chest, Back, Legs, Shoulders, Arms. List with equipment and muscles: Barbell Bench Press (barbell, chest), Incline Dumbbell Press (dumbbells, upper chest), Cable Fly (cable, chest), Dips (bodyweight, chest and triceps), Push-up (bodyweight, chest), Machine Chest Press (machine, chest). Context banner: "Swapping: Cable Fly in Push Day B".

### Profile and settings (`profile-settings`)
Purpose: account and preferences (Profile tab).
Content: "Sam Carter", member since September 2026, 41 workouts. Settings: Units kg (lb option), Default rest 2:30, Auto-start rest timer on, Plate calculator bar weight 20 kg, Reminders 1 hour before, Apple Health sync on, Export data (CSV). Footer "Sign out".
