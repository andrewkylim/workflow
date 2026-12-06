# Guide: the mood board

For Research step 6 in `AGENTS.md`, between the principles and the styles. The research says what exists. The mood board says what this product could feel like: visual and brand inspiration that gives each direction's colours, type and imagery something real to come from. It shows as the **Mood** view (`?p=<slug>&v=mood`), a dense wall of pictures with words only on hover, so pick pins that work as pictures.

The view adds a **"The market today"** board by itself, drawn from the research (competitors' logos, measured palettes, fonts and store screens). Don't copy those in: use your boards to show where each direction goes instead.

**You need to be able to see images**, because most of this step is choosing between them.

## 1. Set up the boards

Do this after you've decided what each direction is for (direction guide, section 2): its lead principle, its feeling in three words, its Signature. Then write `projects/<slug>/moodboard/moodboard.json`:

```json
{
  "title": "Riverside Padel",
  "created": "YYYY-MM-DD",
  "summary": "One or two sentences on what the boards are reaching for.",
  "boards": [
    { "id": "shared", "name": "The club", "feeling": ["glass", "floodlights", "Thursday nights"], "note": "The world every direction shares." },
    { "id": "<direction-style-id>", "name": "<Direction name>", "feeling": ["three", "feeling", "words"], "note": "What this direction is reaching for." }
  ],
  "pins": []
}
```

One board per direction, using the style's id (the style folder can come later), plus an optional `shared` board for the product's world. The control gets no board: it copies the market. The wildcard's board is mostly its borrowed world: search for the departures board or the sticker album, not the product.

## 2. Pin photos of the product's world

```bash
npm run photos -- <slug> <board> "<search words>" [count]
```

It searches Openverse (openly licensed photos from Flickr, Wikimedia Commons and others), saves a 600px copy of each into `moodboard/images/`, and adds a `photo` pin with the photographer, licence and source page already filled in.

Search for **places, materials, light and moments**, not products: "padel court night floodlights", "glass wall reflection", "clubhouse bar terrace", "green artificial grass texture", "friends doubles match". Run several searches per board.

Then **open every new image** (the Mood view shows them all) and remove the ones that don't fit:

```bash
npm run photos -- <slug> --remove <pin-id> <pin-id>
```

Searches are noisy. Expect to remove a third or more: off-topic results, logos, low-quality shots, anything that looks like stock advertising. Add a `caption` to each photo you keep saying what it gives the direction ("the blue of the court under lights").

Other sources: your own photos (`"license": "own"`) or generated images (`"license": "generated"`), saved to `moodboard/images/` and pinned by hand. Don't scrape Unsplash or Pexels: both block automated downloads. Never pin competitors' marketing photos or brand logos as mood.

## 3. Pin the rest by hand

| kind | what | fields |
|---|---|---|
| `palette` | 3 to 6 colours that belong together, often taken from a photo on the board | `colors`: `["#rrggbb", …]`, `caption` |
| `type` | a Google Font you're considering, set in a line from the product | `font`, `sample`, `caption` |
| `copy` | a line of words in the voice you want | `text`, `caption` |
| `texture` | a close-up of a material: grass, glass, mesh, chalk | `file`, plus `source` and `credit` |
| `brand` | another brand's identity that has the feeling you want: a club crest, signage, a ticket, kit, packaging, a wordmark | `file`, `source`, `credit`, `caption` saying what to take from it |
| `screen` | an app or site screen with the feeling you want, often from another market (a research image copied here, or an `inspiration` competitor's) | `file`, `caption` saying what to take from it |
| `reference` | something from another field (a poster, a sign, a ticket) | `file` or `source`, `caption` |

Every pin has `id` (kebab-case), `board` and `kind`. Give each direction two or three `type` pins to choose between, and a `copy` pin or two in its voice.

Aim for **8 or more pins per direction and 30 or more in all**. The checker warns below that.

A good board mixes kinds: about half pictures (photos, textures, brands, screens), the rest palettes, type and words, so a glance gives the colour, the type and the voice together. Make one picture per board `"size": "l"` to lead it. If a board could belong to any of the directions, it isn't doing its job: each board should look unlike the others at a glance.

## 4. Draw the styles from the boards

```bash
npm run palette -- <slug>
```

Besides the competitor-clear accents, it now samples each board's photos and turns their colours into readable accents, and says which are clear of competitors and earlier projects. Pick each direction's accent from **its own board**, and name the pin in the style's `style.md`:

```markdown
**Colour from:** the court blue in `clubhouse-3f2a9c1d` (floodlit court at night), darkened for contrast.
```

Take the background from the same board's light, quiet colours. Choose the display and body fonts from the board's `type` pins.

## 5. Photos in the mockups

If a direction uses photography, copy the chosen photos from `moodboard/images/` into `projects/<slug>/assets/<style-id>/` and list each in `projects/<slug>/assets/README.md` with its credit, licence and source. For photos you will crop into screens, prefer the licences `npm run photos … --screens` returns (CC0, CC BY, public domain). Note the treatment in `style.md` (full-bleed, cropped tight, tinted with the accent).

## Checklist

- [ ] One board per direction (plus `shared` if useful), each with its three feeling words.
- [ ] 8 or more pins per direction, 30 or more in all, every photo looked at and captioned.
- [ ] Every downloaded photo has `source` and `credit` (the script fills them in).
- [ ] Each direction's accent comes from its board, named in **Colour from:**.
- [ ] Each direction's fonts come from its `type` pins.
- [ ] `npm run check -- <slug>` passes.
