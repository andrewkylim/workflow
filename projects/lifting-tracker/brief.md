# Lifting Tracker

**Idea:** A strength training log that makes it fast to record sets in the gym and shows progress at a glance.
**Audience:** People who lift three or four times a week and want to see their main lifts go up, logging between sets with one hand.

## Screens

### Home (`home`)
Purpose: open the app before a session and see where things stand.
Content:
- Greeting: "Good evening, Sam"
- Today's plan: "Push Day B", 5 exercises, about 55 min, button "Start workout"
- Streak: 12 days. This week: 3 of 4 workouts done (Mon, Wed, Thu done; Sat planned)
- Weekly volume: 18,420 kg, up 6% on last week
- Recent personal records: Bench Press 92.5 kg × 3 (Thu 4 Dec), Overhead Press 57.5 kg × 5 (Mon 1 Dec)
- Navigation: Home, Workouts, Progress, Profile

### Log workout (`log-workout`)
Purpose: record sets mid-session, one hand, between sets.
Content:
- Header: "Push Day B", elapsed time 00:24:18, button "Finish"
- Current exercise: Bench Press (exercise 2 of 5)
- Sets table (set, previous, kg, reps, done):
  - 1: previous 85 × 5, logged 87.5 × 5, done
  - 2: previous 85 × 5, logged 87.5 × 5, done
  - 3: previous 85 × 5, logged 87.5 × 4, done
  - 4: previous 85 × 5, input 87.5 × 5, not done (current set)
- Rest timer: 1:32 remaining of 2:30
- Buttons: "+ Add set", "Next: Incline Dumbbell Press"
- Done already: Overhead Press 3 × 5 (exercise 1)
- Up next list: Incline Dumbbell Press 3 × 10, Cable Fly 3 × 12, Triceps Pushdown 3 × 12
- On desktop: the full exercise list is visible alongside the current exercise

### Progress (`progress`)
Purpose: see whether the main lifts are going up.
Content:
- Selected lift: Bench Press, estimated one-rep max 104 kg, up 9.5 kg in 12 weeks
- Range tabs: 4W, 12W (selected), 6M, 1Y
- Line chart of estimated 1RM, weekly over 12 weeks: 94.5, 95, 96, 96, 97.5, 98, 99, 99, 100.5, 102, 103, 104
- Other lifts (estimated 1RM, 12-week change): Squat 142 kg +12; Deadlift 171 kg +8; Overhead Press 66 kg +4.5
- Consistency: 41 workouts in 12 weeks, average 3.4 per week
