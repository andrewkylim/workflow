# Guide: direction and project styles

For Research step 6 in `AGENTS.md`. You turn the teardown into design rules and into the product's own styles. Each part below is a recipe: follow it in order and you will end up with styles that come from the research, not from habit.

**The examples on this page come from one past project, Steady (a coached strength app for adults).** They show the shape of an answer. Don't reuse their feeling words, fonts, colours or style names: a product for 11 year olds or for accountants needs different ones. `npm run check` warns when a direction uses the same pair of fonts as another project's.

## 1. Principles

Read every teardown finding's takeaway and group the ones that ask for the same thing. Each group becomes a principle. Write 4 to 6.

| | Weak | Good |
|---|---|---|
| **title** | "Be user-friendly" | "During rest, the countdown is the biggest thing on screen" |
| **detail** | "Make the workout easy to use." | "Not elapsed time, not video. The next set's weight and reps sit beneath it, readable at arm's length." |
| **basis** | `["timer-hierarchy"]` | `["timer-hierarchy", "video-under-data", "exercise-tools-row"]` |

- A principle is a rule a designer could break. If no screen could ever violate it, it says nothing.
- Each rests on at least two findings or patterns (`basis`). One finding is an observation, not yet a principle.
- At least one principle should come from a finding that `fails`: that is where the product does better than the market.

## 2. Decide what each style is for

You make five styles: four **directions** and one **control**. Three directions answer the research in sensible, different ways; the fourth is the **wildcard**, there to stretch the person's sense of what the product could look like. The control shows what the product would look like if it copied the market, so each direction can be judged against it.

1. Read the teardown's `visual` findings and `visualLandscape.summary`. Write one sentence on how the market looks (e.g. "4 of 6 are near-black with one neon accent; the two human-coached apps are light and face-led").
2. Give each direction a different principle as its lead, choosing the ones that pull furthest apart (the wildcard may share a lead with another direction, since its difference is its form). Write each direction's purpose as a sentence. Steady's two were "Coach's Notebook makes the coach the most visible thing on every screen" and "Clear Ledger makes prices, saved sets and changes impossible to miss". If the research has fewer than three principles that could lead a whole style, say so and make fewer directions rather than ones that blur together.
3. Give each direction a feeling in three words, chosen from what its lead principle needs for this audience. Steady's were *warm, personal, unhurried* and *calm, exact, honest*; yours should only match by accident. No two directions may share a word.

### The wildcard

One direction takes its whole form from a world that has nothing to do with the product: a concert ticket, a cereal box, a transit map, a football sticker album, a seed packet, an airport departures board. It still answers a principle and still uses the brief's content, but its layout, components and Signature come from that world. A pádel booking app done as a departures board ("Court 3 · 19:00 · BOARDING") or a kids' fitness app done as a sticker album are wildcards; the same app in a brighter colour is not.

Pick the world by asking what else does this product's core job well. Departures boards show what's next and whether it's full; sticker albums make collecting visible. Then write its `style.md` like the others, with one extra line under **Signature:**:

```markdown
**Borrowed from:** airport departures boards: rows that flip, a status column, one line per departure.
```

In `styles/index.json`, give it `"wildcard": true` as well as `"role": "direction"`. Its mood board leans on the borrowed world (the board, the ticket, the album) more than on the product's own. Only one direction is the wildcard; the checker warns if none is.

### Give each direction its own forms

Two directions with the same components in different colours are one direction. Before any colour or type, list the key components the brief's screens need (the main card on the home screen, the core action, the progress view) and decide what **form** each takes in each direction. Write it as a table in your notes, one column per direction (Steady's two shown):

| Component | Direction A | Direction B |
|---|---|---|
| Today's session | A coach's handwritten note with the session inside it | A ledger row: session, time, price, one button |
| Progress | One line per lift with the coach's comment under it | A table of kilos, this week against last |

A form is a different shape, layout or metaphor, not a different radius. Then give each direction one **Signature**: an element only it has, that someone would remember after one look (a notebook margin with the coach's notes, a stamped receipt for every saved set, a quest map of the week). The Signature goes on every screen.

### Decide the imagery

Write down, per direction, what pictures the screens need: a guide character, people, exercises, products, places. Then decide how each is made, taking the **first option on this list that you can do well**:

1. **Generated** with an image model, if you or the person has one, saved as PNG or WebP in `projects/<slug>/assets/<style-id>/`. Prompt with the style's colours and feeling.
2. **The art registry**: openly licensed sets, recoloured to the style's tokens and credited for you. One library per job, so a direction never mixes looks:

   ```bash
   npm run art -- --list                                              # what there is
   npm run art -- <slug> <style> doodle <name> [file]                 # Open Doodles: 33 scenes of people (running, reading, dancing, meditating…)
   npm run art -- <slug> <style> person <seed> [file] [--set lorelei] # a portrait: open-peeps (default), notionists or lorelei
   npm run art -- --find <word>                                       # look up an emoji: frog, tennis, avocado, trophy…
   npm run art -- <slug> <style> emoji <name> [file] [--native]       # Fluent Emoji: animals, sport, food, objects, rewards
   ```

   The seed is any word, usually the person's name from the brief: the same seed always gives the same face, so "Maya" looks the same on every screen. Pick one portrait set per direction and stay with it (Open Peeps is hand-drawn and lively, Notionists is quiet line art, Lorelei is soft and rounded). Doodles are the big moments: an empty state, onboarding, a celebration. **Emoji are the things the product is about**: a mascot (an animal, drawn large: Jump Squad's guide could be a frog), badges and rewards, the sport, the food, the place. They are redrawn in the style's colours so they look made for it; `--native` keeps Microsoft's colours, which suits a playful direction that wants many colours. Open the file and look at it before you use it.
3. **Photographs** from the direction's mood board, copied into `assets/<style-id>/` and credited (see `docs/guides/moodboard.md`, section 5). Not for children: never put photos of real children in a mockup.
4. **No figures at all**: a type-led design, or shapes, numbers and charts doing the work. Better than a weak drawing.
5. **Drawn SVG** by you, only if you are confident it will look professionally illustrated and nothing in the registry fits. Never draw stick figures, line people or a circle with lines for limbs: the checker warns about SVGs with few shapes and little fill.

**Icons** come from Phosphor, never drawn by hand: one family in six weights (thin, light, regular, bold, fill, duotone). Each direction picks the weight that suits it and names it in `style.md` as `**Icons:** Phosphor, <weight> weight`. `npm run icon -- --find <word>` finds one, `npm run icon -- <name> --weight <weight> --size 20` prints it as inline SVG to paste into the screen. They draw in `currentColor`, so they take the colour of the text around them. **Charts** are inline SVG, as before.

Save each picture once and reuse it across screens, so a character looks the same everywhere. One good character beats ten rough ones.

Screens show these with `<img src="../assets/<style-id>/<file>">` (deep dives: `../../assets/…`). The checker accepts only files in the project's `assets/` folder, never links to the web. Never use competitors' art or stock photos. List every asset and how it was made in `projects/<slug>/assets/README.md`.

If a product's character or illustration is what makes it work (a children's app, a game, a brand mascot), it's part of the direction, not decoration: draw or generate it before the screens.

## Mood board

Before colour and type, build the mood board: **follow `docs/guides/moodboard.md`.** One board per direction, with photos of the product's world, palettes, type and words. Sections 3 and 4 below then draw from it.

## 3. Colour

Run:

```bash
npm run palette -- <slug>
```

It lists the competitors' accent colours and proposes accent colours that are far from all of them and readable on light and dark backgrounds, grouped by hue. Then:

1. Pick a background lightness from the feeling: light for warm, calm, human or trustworthy; dark only if the feeling needs it and the market isn't already dark.
2. Pick one accent from the script's list whose hue suits the feeling and this audience. Start from the product's world, not from a rule of thumb: the colour of a court, a kit, a place, a material the audience knows. Use the exact hex it printed. `npm run check` warns if the accent is close to another project's direction.
3. Tint the background very slightly towards the accent's family. Keep `--color-text` near-black with a hint of the same family.
4. `--color-accent-soft` is the accent mixed about 15% into the surface; `--color-positive` must be different from the accent unless the style says done and accent are the same thing.

The control does the opposite: copy the market. Use the most common background, the most common accent and the most common type style in `brand.colors` and `brand.fonts`.

## 4. Type

Pick by feeling. The table is a starting point, not a menu: any Google Font that fits the feeling and the audience is fine, and a font outside the table is often the more specific choice. The checker rejects a direction whose display font a competitor uses, so check `brand.fonts` first, and it warns when both fonts match another project's direction.

| Feeling | Display | Body |
|---|---|---|
| Warm, personal, literate | Newsreader, Fraunces, Source Serif 4, Literata | Instrument Sans, Figtree, Public Sans |
| Calm, exact, honest | Bricolage Grotesque, Schibsted Grotesk, Hanken Grotesk | Figtree, Inter, Public Sans |
| Friendly, soft | Nunito, Quicksand, DM Sans | DM Sans, Nunito Sans |
| Energetic, loud | Archivo (800 to 900), Anton, Barlow Condensed | Inter, Barlow |
| Technical, precise | Space Grotesk, IBM Plex Sans | IBM Plex Sans, Inter |

Mono for labels: JetBrains Mono, IBM Plex Mono or DM Mono. Put all three families in the `@import` at the top of `tokens.css`.

## 5. Write the tokens

Copy the shared style whose shape is closest (`styles/editorial`, `styles/soft`, `styles/swiss`, `styles/dark-athletic`, `styles/brutalist`) into `projects/<slug>/styles/<id>/tokens.css`. Change values, never names. Radii and shadows follow the feeling: soft and warm, larger radii and gentle shadows; exact, small radii and no shadows; loud, strong contrast and heavy weights.

## 6. Write style.md

Use this outline. The Components section is the most important part: it is what makes screens in this style behave as the research says.

```markdown
# <Name>

<One sentence: what it feels like.>

**Why:** serves `<principle-id>` and `<principle-id>`. <One or two sentences on how the market looks and how this stands apart, citing teardown ids.>

**Signature:** <the one element only this direction has, and where it appears on every screen>.

**Icons:** Phosphor, <thin|light|regular|bold|fill|duotone> weight: <why it suits this direction>.

**Colour from:** <the thing in the product's world the accent and background come from, e.g. the blue of a hard court, the green of a club's awning>.

## Layout
## Type
## Colour

## Components
- **Primary button** (`<finding-id>`): <shape, size, position, label rule>.
  ```html
  <button class="primary">Start Lower body B</button>
  <p class="terms">$39 a month · next charge Mon 14 Dec · cancel in two taps</p>
  ```
  ```css
  .primary { display:block; width:100%; padding:var(--space-4); border:0; border-radius:var(--radius-pill);
    background:var(--color-accent); color:var(--color-accent-text); font:var(--weight-strong) var(--text-md) var(--font-body); }
  .terms { margin:var(--space-2) 0 0; text-align:center; font-size:var(--text-xs); color:var(--color-text-muted); }
  ```
- **<Key component>** (`<finding-id>`): <rule>, with a snippet.
- … one entry per component the brief's screens use.

## Imagery
<What pictures the screens use, the files in assets/<style-id>/, and how they were made.>
## Desktop
## Avoid
```

Snippets use only tokens (no colour literals), so they pass the checker when pasted into a screen.

**Start snippets from the registry.** `registry/components/` holds 19 tested components (buttons, fields, switches, badges, avatars, progress rings, cards, list rows, stats, empty states, banners, price summaries, headers, tab bars, a sidebar, a bottom sheet, a day strip with time slots, charts). They work in any style because they use only tokens; the Components tab on the canvas shows each one in this project's styles. `npm run component -- --list` lists them and `npm run component -- card` prints one, with the CSS of anything it uses. Copy the closest, then change its **form** for this direction: the Swiss tab bar might become a floating pill here, the card a ticket stub. A direction's Components section only needs what makes it different; screen agents fall back to the registry for the rest.

## 7. List them

`projects/<slug>/styles/index.json`, one entry each with `id`, `name`, `summary`, five `swatches` (background, surface, text, accent, accent-soft), `fonts`, `role`, `why` and `basis`. Set `visualLandscape.recommendStyles` to the four directions.

## 8. Check before you finish

- [ ] 4 to 6 principles, each with two or more basis ids, at least one built on a `fails` finding.
- [ ] Four directions with no shared feeling word: three with different lead principles, one wildcard (`"wildcard": true`, a **Borrowed from:** line), plus one control copied from the market.
- [ ] No two directions share an accent hue or a display font (the checker warns).
- [ ] Each key component takes a different form in each direction, and each direction has a Signature.
- [ ] The imagery each direction needs is drawn or generated in `assets/<style-id>/` before the screens are written.
- [ ] Each direction's accent came from `npm run palette`, and its display font isn't in any competitor's `brand.fonts`.
- [ ] Every component rule in `style.md` cites a finding id and has a snippet.
- [ ] `npm run check -- <slug>` passes.
