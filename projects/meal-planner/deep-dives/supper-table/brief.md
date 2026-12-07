# Whose Night: Supper Table deep dive

Extends `../../brief.md`. Same household (Nadia, Callum, Isla 11, Theo 7; June on Friday; Grandma Ruth on Saturday), same week (Mon 7 to Sun 13 Dec 2026), same dinners, same 23-item list. `listing`, `week`, `list` and `cook` already exist here and are the reference for how this style looks: match their place cards, night cards, list rows, buttons, spacing, navigation and tone exactly. Portraits are the files in `../../assets/supper-table/` (person-nadia, -callum, -isla, -theo, -june, -ruth); never draw new people.

**Navigation:** phone has the bottom tab bar used in `week.html` (This week, Shopping list, Dinners, Family); Settings opens from Family. Desktop has the left sidebar used in `week.html` (This week, Shopping list, Dinners, Family, Settings). `welcome`, `household`, `invite-partner`, `cupboard-check`, `list-done`, `cook` and `cook-done` are full screen with no tab bar or sidebar (desktop centres them in a wide card with the household's place cards beside it). Mark the active tab.

**Principles to keep visible:** a face and a headcount on every dinner; who's on the list and who ticked what; one row per thing to buy; the week in one glance, in minutes; the step is the screen; a week of dinners before any account, card or badge (no PRO or lock badges anywhere; the price appears only on `listing` and `settings`).

## Getting started

### Welcome (`welcome`)
Purpose: first open, before any account.
Content: name "Whose Night", line "Every dinner this week has a cook and a headcount.", three short points: "Share out the nights", "One list on two phones", "Cook one step at a time". Primary "Set the table". Text link "I've been invited". Small line: "No account needed to plan your first week."

### Who's at the table? (`household`)
Purpose: add the people who eat at home.
Content: step "1 of 2", heading "Who's at the table?". Four people added as place cards: Nadia (adult, "cooks"), Callum (adult, "cooks"), Isla (11, "can cook with help"), Theo (7). Under each, dislike chips: Isla "no mushrooms", Theo "nothing spicy". An "Add someone" card. Line "Servings start at 4. Change any night." Primary "Next".

### Who else plans dinner? (`invite-partner`)
Purpose: invite the partner, free, by link, not a shared password.
Content: step "2 of 2", heading "Who else plans dinner?". Callum's place card with "Not joined yet". Options: "Send a link by message", "Copy link". Line "Free. Callum gets his own login and sees the same week and list." Primary "Send invite to Callum". Secondary "Skip for now".

## Planning the week

### First week, empty (`week-empty`)
Purpose: first time on the week, nothing planned yet (empty state).
Content: title "This week", "Mon 7 – Sun 13 Dec". Callum's place card with "Joined just now". Seven empty night cards, each "Who's cooking?" with a dashed portrait circle and "4 eating". Saturday can already be marked "Night off". Helper card: "Fill the nights you know. Leave the rest for later." Primary "Fill Monday". Secondary "Start from last week's favourites".

### Edit a night (`night`)
Purpose: set Wednesday: dinner, cook, who's eating, cook double.
Content: header "Wed 9 Dec". Dinner: "Red lentil dal with rice · 30 min" with "Change". Cook: place cards for Nadia (selected), Callum, Isla, Everyone. Who's eating: Nadia, Isla, Theo on; Callum off with "Home late". Count "3 eating". Toggle "Cook double" off; line "Turn on to save 3 portions for Thursday lunch". Prep note field: "Take Thursday's salmon out of the freezer". Primary "Save night". Secondary "Mark as night off".

### Dinners (`dinners`)
Purpose: the family's dinners to choose from.
Content: title "Dinners", search "Search your dinners", shelves: "Weeknight, under 40 min" (Red lentil dal with rice 30 min · Salmon, potatoes and green beans 30 min · Sheet-pan chicken fajitas 35 min), "The kids asked for" (Homemade pizza night 45 min, Theo · Chicken noodle soup 50 min, Isla), "Not made for a while" (Beef chilli with rice 45 min, 6 weeks ago · Fish pie 55 min, 2 months ago). Each card: name, minutes, pans ("1 pan"), who it suits ("Mild for Theo"), and the face of whoever asked or cooks it most. Picking for "Wed 9" shown as a banner: "Choosing for Wednesday · Nadia cooking · 3 eating".

### Recipe (`recipe`)
Purpose: check the dal before adding it.
Content: "Red lentil dal with rice", "30 min · 1 pan · 2 pots with the rice", "Nadia cooks it most · cooked 7 times", servings stepper at "3" ("3 eating on Wednesday"). Ingredients for 3: 250 g red lentils, 1 onion, 3 cloves garlic, 1 thumb ginger, 2 tsp cumin, 1 tin chopped tomatoes, 400 ml coconut milk, 200 g rice. "Adds 2 items to the list: Red lentils, Onions (merged)". Primary "Add to Wednesday". Secondary "Cook now". Nutrition as one small line: "About 520 kcal a serving".

## Shopping

### Already in the cupboard? (`cupboard-check`)
Purpose: once a week, before the list opens.
Content: heading "Already in the cupboard?", line "Tap what you have. We'll keep it off the list." Chips (6 on): Olive oil, Rice, Cumin, Chopped tomatoes 2 tins, Pizza flour, Chicken stock cubes; chips off: Smoked paprika, Chilli flakes, Coconut milk. Count "6 at home · 17 to buy". Primary "Show the list (17 to buy)".

### List, Callum offline (`list-offline`)
Purpose: the same list when Callum's phone has lost signal in the supermarket (sync state).
Content: as `list`, but the who's-on-it line reads "Callum's phone is offline · last synced 9:02" in an amber banner with "His ticks will appear when he's back". Callum's ticked rows show "Waiting to sync". Nadia's tick on Carrots shows as synced. Progress "4 of 17 in the basket".

### All in the basket (`list-done`)
Purpose: the last item is ticked (celebration).
Content: heading "All 17 in the basket", Nadia's and Callum's place cards with "Nadia 7 · Callum 10". Line "6 already at home. See you at six." A summary of the week's dinners as faces (who cooks which night). Primary "Back to the week". Secondary "Send list".

## Cooking

### Tonight (`tonight`)
Purpose: Monday 7 Dec, 5:30 pm: what's for dinner tonight.
Content: "Tonight", Nadia's place card large: "Nadia's cooking". "Sheet-pan chicken fajitas · 35 min · 4 eating · Eat at 6:30 · Start by 5:55". Who's eating as faces: Nadia, Callum, Isla, Theo. Note "Mild for Theo". "Everything's in: 7 items bought today". Tomorrow: "Tue 8 · Callum · Turkey meatballs and spaghetti". Primary "Start cooking".

### Dinner's on the table (`cook-done`)
Purpose: after the last step.
Content: heading "Dinner's on the table", Nadia's place card, "Sheet-pan chicken fajitas · 4 eating · 6:31 pm". "How did it go?" with three faces to rate: "Again soon", "Fine", "Not again". Line "Tomorrow: Callum's turkey meatballs and spaghetti, 40 min." Primary "Back to the week".

## Family and settings

### Family (`family`)
Purpose: the household and who usually cooks.
Content: title "Family", four place cards with notes: Nadia "Cooks Mon and Wed", Callum "Cooks Tue and Thu", Isla, 11 "Cooks Sunday with help · no mushrooms", Theo, 7 "Nothing spicy". Guests this week: June "Fri pizza", Grandma Ruth "Sat, we're at hers". "Sharing: Nadia and Callum · both on the list". Link "Settings".

### Isla (`person`)
Purpose: Isla's profile.
Content: Isla's place card, "11". "Cooks: Sunday, with Callum". Dislikes: "mushrooms" chip, "Add a dislike". Asked for: "Chicken noodle soup". Cooked: "Chicken noodle soup, 3 times". Toggle "Show Isla her night on Sunday morning" on.

### Settings and plan (`settings`)
Purpose: sharing, the plan and the price, stated once.
Content: title "Settings". "Household: The Ferris family · 4 people". "Sharing: Nadia and Callum · free". "Your plan: Free". "Whose Night Plus · $29.99 a year · adds recipe import from any website", button "Try Plus free for 14 days". "Export: Send all dinners as a file". "Units: Metric". Line "Sharing, the week and the list are free for the whole household."
