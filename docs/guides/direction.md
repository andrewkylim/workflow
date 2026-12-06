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

You make three styles: two **directions** and one **control**.

1. Read the teardown's `visual` findings and `visualLandscape.summary`. Write one sentence on how the market looks (e.g. "4 of 6 are near-black with one neon accent; the two human-coached apps are light and face-led").
2. Pick two principles that pull in different directions, and give each direction one of them as its lead. Write each direction's purpose as a sentence: "Coach's Notebook makes the coach the most visible thing on every screen" and "Clear Ledger makes prices, saved sets and changes impossible to miss".
3. Give each direction a feeling in three words, chosen from what its lead principle needs for this audience. Steady's were *warm, personal, unhurried* and *calm, exact, honest*; yours should only match by accident. The two must not share a word.

### Give each direction its own forms

Two directions with the same components in different colours are one direction. Before any colour or type, list the key components the brief's screens need (the main card on the home screen, the core action, the progress view) and decide what **form** each takes in each direction. Write it as a table in your notes:

| Component | Direction A | Direction B |
|---|---|---|
| Today's session | A coach's handwritten note with the session inside it | A ledger row: session, time, price, one button |
| Progress | One line per lift with the coach's comment under it | A table of kilos, this week against last |

A form is a different shape, layout or metaphor, not a different radius. Then give each direction one **Signature**: an element only it has, that someone would remember after one look (a notebook margin with the coach's notes, a stamped receipt for every saved set, a quest map of the week). The Signature goes on every screen.

### Decide the imagery

Write down, per direction, what pictures the screens need: a guide character, people, exercises, products, places. Then decide how each is made:

- **Drawn SVG** by you, saved once in `projects/<slug>/assets/<style-id>/` and reused across screens, so a character looks the same everywhere. Draw it with care: a consistent head, proportions and line weight, in the style's own colours. One good character beats ten rough ones.
- **Generated** with an image model, if you or the person has one, saved as PNG or WebP in the same folder. Prompt with the style's colours and feeling.
- **Inline SVG** in the screen for icons and charts, as before.

Screens show these with `<img src="../assets/<style-id>/<file>">` (deep dives: `../../assets/…`). The checker accepts only files in the project's `assets/` folder, never links to the web. Never use competitors' art or stock photos. List every asset and how it was made in `projects/<slug>/assets/README.md`.

If a product's character or illustration is what makes it work (a children's app, a game, a brand mascot), it's part of the direction, not decoration: draw or generate it before the screens.

## 3. Colour

Run:

```bash
npm run palette -- <slug>
```

It lists the competitors' accent colours and proposes accent colours that are far from all of them and readable on light and dark backgrounds, grouped by hue. Then:

1. Pick a background lightness from the feeling: light for warm, calm, human or trustworthy; dark only if the feeling needs it and the market isn't already dark.
2. Pick one accent from the script's list whose hue suits the feeling (clay, terracotta and amber read warm; teal and green read calm and exact; deep blue reads clinical). Use the exact hex it printed.
3. Tint the background towards the accent's family, very slightly (e.g. linen `#eef0e8` for a clay accent, warm off-white `#f4f4f1` for teal). Keep `--color-text` near-black with a hint of the same family.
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

## 7. List them

`projects/<slug>/styles/index.json`, one entry each with `id`, `name`, `summary`, five `swatches` (background, surface, text, accent, accent-soft), `fonts`, `role`, `why` and `basis`. Set `visualLandscape.recommendStyles` to the two directions.

## 8. Check before you finish

- [ ] 4 to 6 principles, each with two or more basis ids, at least one built on a `fails` finding.
- [ ] Two directions with different lead principles and no shared feeling word, plus one control copied from the market.
- [ ] Each key component takes a different form in each direction, and each direction has a Signature.
- [ ] The imagery each direction needs is drawn or generated in `assets/<style-id>/` before the screens are written.
- [ ] Each direction's accent came from `npm run palette`, and its display font isn't in any competitor's `brand.fonts`.
- [ ] Every component rule in `style.md` cites a finding id and has a snippet.
- [ ] `npm run check -- <slug>` passes.
