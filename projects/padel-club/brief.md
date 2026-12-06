# Padel Club

**Idea:** An app for a padel club: court booking, open matches and the club's community, in the club's own branding.
**Audience:** Club members who book courts and look for players, in the evening after work and at weekends. Club staff who run the schedule are not in these three screens.

**Placeholder club:** Riverside Padel, six indoor courts with artificial grass, £28.00 for a 90 minute court at peak time. Replace the name and prices before the club uses it. Every style uses the same content.

**Member:** Priya Shah, level 3.4. Today is Sunday 6 December. Currency is pounds sterling.

## Design principles

1. **Booking and joining are the first two taps.** Home opens on Book a court and Find a match, each the largest thing on the screen, with the next booking beneath.
2. **Every seat says who is in it and what is still open.** Each player shows a level badge, each open seat says Join, and a declined invite stays visible to the organiser.
3. **The price and the cancellation rule appear before the Book button.** The total, the amount charged now and the cancel-by time sit in one block just above the button. A split payment is a step in the flow.
4. **The club is the brand, and its community sits on home.** The club's name and colours are on the first screen, and the club feed sits under the next booking.

The price-stated-plainly principle is for the club's pitch page, not these screens.

## From research

These screens answer these patterns (`research/research.json`):

- `table-stakes-booking-entry`: booking or joining is the first action on home. Home screen.
- `table-stakes-time-grid`: times as a tappable grid with duration and taken slots. Book screen.
- `table-stakes-club-branded-app`: the club's own name and colours on the first screen. Home screen.
- `gap-open-court-at-booking`: the booker opens a court to other players in the same step. Book screen.
- `gap-declines-stay-visible`: a declined invite stays on the team sheet. Match screen.
- `gap-cancel-without-fee`: cancelling costs nothing and the rule is shown. Book and Match screens.

## Navigation

Phone: a four-item bottom tab bar on Home, Book, Matches and Profile, on every main screen. Desktop: a left sidebar with the club's name and the same four destinations. Every screen here is a main screen, so every screen has the bar or the sidebar.

## Screens

### Home (`home`)
Purpose: the member sees their next booking and starts a booking or a match in one tap.
Content:
- Header: the club's name, "Riverside Padel", and a round logo mark "RP".
- Greeting: "Good evening, Priya".
- Primary button: "Book a court".
- Secondary button: "Find a match", with a badge reading "4 open".
- Heading: "Next booking".
- Booking card: "Thu 10 Dec, 18:00 to 19:30", "Court 3, indoor, 90 min", "Level 3 to 4 · 2 of 4 seats joined", and "Chat, 2 new".
- Heading: "From the club".
- Post one: "Alex D. played at Riverside Padel", "Open match, Level 3 to 4 · Tue 8 Dec", "12 likes · 3 comments".
- Post two: "Maria S. played at Riverside Padel", "Ladies social, Level 2 to 3 · Sat 5 Dec", "9 likes · 1 comment".
- Desktop only, in the right column: a stats card with the heading "Your game", "Level 3.4" in the largest type, "Matches played 38", "Win rate 72%", and a small level trend line ending at 3.4.
- Desktop only, in the left column under the booking card: heading "Coming up", with "Sat 12 Dec, 10:00 to 11:30, Court 1, booked" and "Tue 15 Dec, 19:00 to 20:00, Court 5, Find a match, 1 of 4 seats joined".
- Tab bar: Home, Book, Matches, Profile. Home is active.

Design notes:
- Both entry buttons are the largest things, above the fold, labelled with their verbs (`home-book-first`, `table-stakes-booking-entry`).
- The club's name, logo and colours are on the first screen (`club-is-the-brand`, `club-branded-app`).
- The club feed sits under the next booking, with photos, names, levels and likes (`club-feed`).
- Each player's level shows on the avatar or beside the name (`level-badge-avatars`).

### Book a court (`book`)
Purpose: the member picks a court, a time and a duration, sees exactly what they pay and when they can cancel, then books.
Content:
- Title: "Book a court".
- Date row: "Mon 7", "Tue 8", "Wed 9", "Thu 10" (selected), "Fri 11", "Sat 12", "Sun 13".
- Duration chips: "60 min", "90 min" (selected), "120 min".
- Time grid: "17:00", "17:30" (taken), "18:00" (selected), "18:30", "19:00", "19:30", "20:00" (taken), "20:30", "21:00".
- Switch: "Open to players", on, with "2 free seats" beside it.
- Court row: "Court 3 · Indoor · Artificial grass", "Thu 10 Dec, 18:00 to 19:30".
- Receipt: "Total £28.00", "Split four ways: your share £7.00", "Cancel by Wed 9 Dec, 18:00", "Refund: full, if cancelled before then".
- Primary button: "Book Court 3".
- Line under the button: "You pay £7.00 now. Free cancellation until Wed 9 Dec, 18:00."
- Tab bar: Book is active.
- Desktop: left column holds the date row, duration chips, the time grid and the switch. Right column holds the court row, the receipt, the button and a "Players" list: "Priya Shah (you)", "Open seat", "Open seat", "Open seat".

Design notes:
- Date row, then duration chips, then a grid of time tiles. Taken slots are struck through, the selected slot is filled (`time-grid-duration`).
- Court price and your share sit on the court row, above the button (`price-on-row`, `money-before-the-button`).
- The cancellation rule is one line under the button, and no cancellation fee is shown (`cancel-cost-hesitation`, `gap-cancel-without-fee`).
- Split payment is a line in the receipt, not a later step (`group-booking-split`).
- "Open to players" is one switch on the booking, not a separate list (`open-court-separate`, `gap-open-court-at-booking`).

### Match (`match`)
Purpose: a member sees who is in a match, what each seat costs and what is still open, then joins.
Content:
- Title: "Level 3 to 4 · Thu 10 Dec, 18:00".
- Subtitle: "Court 3 · Riverside Padel · 90 min".
- Team sheet, four seats:
  - "Priya Shah", level "3.4", "Organiser, joined".
  - "Tom Reed", level "3.8", "Joined".
  - "Ben Whitfield", level "3.1", "Invited, no answer yet".
  - "Open seat", "Join".
- Heading: "Declined".
- Declined row: "Maria Sousa", level "3.2", "Declined on Mon 9 Dec".
- Heading: "Cost".
- Cost lines: "Court £28.00, split four ways", "Each seat £7.00", "Priya Shah: paid", "Tom Reed: paid", "Ben Whitfield: owed £7.00".
- Primary button: "Join this match".
- Line under the button: "You pay £7.00 now. Free cancellation until Wed 9 Dec, 18:00."
- Heading: "Chat for this match".
- Chat, two messages: "Priya Shah: I'll bring two spare balls." and "Tom Reed: I can be there at 17:50."
- Tab bar: Matches is active.
- Desktop: left column holds the team sheet as a two-by-two grid of seats, with the declined row beneath. Right column holds the cost, the button and the line under it, and the chat.

Design notes:
- Each seat says its status in words: joined, invited, declined, open (`every-seat-says-who`).
- The declined player stays on the sheet and is not removed (`gap-declines-stay-visible`, `invite-status-lost`).
- Each filled seat shows the player's level (`level-badge-avatars`).
- The cost and the cancel-by time sit above the Join button (`money-before-the-button`, `cancel-cost-hesitation`).
- The chat belongs to this match and lists its players (`chat-scope`).
