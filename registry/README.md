# Registry

The parts screens are built from. Like [shadcn/ui](https://ui.shadcn.com), nothing here is a dependency: an agent copies what it needs into the screen, and the copy is then the screen's own.

## Components

`components/<id>.html`: 19 components, each a page of examples. Every rule uses only the style tokens (`styles/README.md`), so a component takes on whichever style's `tokens.css` a screen links, and passes `npm run check`.

```bash
npm run component -- --list      # what there is
npm run component -- list card   # the CSS (with anything it uses) and the example markup, to paste
```

The canvas's **Components** tab (`?p=<slug>&v=components`) shows each one in a project's styles; `preview.html` is what draws them there.

In a component file, the CSS between `/* ---- component: <id> ---- */` and `/* ---- end ---- */` is the component. CSS under `/* ---- uses: … ---- */` belongs to another component it uses. The `.reg-*` rules only lay out the example page; don't copy them.

To change a component, edit its definition in `scripts/registry.mjs`, run `npm run registry` to rewrite the files and `index.json`, then `npm run check` and look at it in every style on the Components tab.

## Icons

[Phosphor](https://phosphoricons.com) (MIT), from the `@iconify-json/ph` package in `devDependencies`: about 1,500 icons in six weights (thin, light, regular, bold, fill, duotone). Each style names its weight in `style.md`, so a screen never mixes icon feels. `npm run icon -- --find <word>` searches names, `npm run icon -- <name> --weight <weight>` prints inline SVG drawn in `currentColor`. The components show the regular weight.

## Art

`npm run art` puts one of these into a project's `assets/<style>/`, recoloured to the style and credited in its `assets/README.md`:

| Set | Kind | By | Licence |
|---|---|---|---|
| `art/open-doodles/` | 33 scenes of people | [Open Doodles](https://www.opendoodles.com), Pablo Stanley | CC0 |
| Open Peeps (via DiceBear) | portraits | Pablo Stanley | CC0 |
| Notionists (via DiceBear) | line-art portraits | Zoish | CC0 |
| Lorelei (via DiceBear) | soft portraits | Lisa Wischofsky | CC0 |
| [Fluent Emoji](https://github.com/microsoft/fluentui-emoji), flat (via `@iconify-json/fluent-emoji-flat`) | about 1,500 animals, foods, sports, objects and people: mascots, badges, rewards | Microsoft | MIT |

Portraits are drawn by the [DiceBear](https://www.dicebear.com) packages in `devDependencies` (code MIT). Emoji are redrawn in the style's colours unless `--native` is given. `art/demo/` holds the four portraits the component examples use.
