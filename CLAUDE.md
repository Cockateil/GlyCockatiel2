# GlyCockatiel — maintenance guide (read me first)

This is a static lab-bench reference site for biochemistry experiments,
hosted on GitHub Pages. No build step, no framework — just HTML + JS.

## How the site is structured

```
index.html              ← page shell, all CSS, and the RENDERER. Rarely changes.
experiments/            ← one file per experiment (the actual content)
  pngase-f.js
  <new-experiment>.js
assets/
  logo.jpg              ← site logo
CLAUDE.md               ← this file
README.md               ← human + GitHub Pages setup notes
.nojekyll               ← tells GitHub Pages to serve files as-is
```

The page builds itself from the global `window.EXPERIMENTS` object. Each file in
`experiments/` adds one entry to it. The renderer in `index.html` turns that data
into the dropdown, the reagent cards, and the protocol steps automatically.

## Golden rules for editing

1. **To add or change a protocol, only touch files in `experiments/`.**
   Do NOT edit the renderer or CSS in `index.html` for content changes.
2. **Adding a new experiment = two steps:** create one file in `experiments/`,
   then add one `<script>` line in `index.html`.
3. Keep the existing visual style. Don't restyle unless asked.
4. Notes (`note:` fields) may contain `<b>...</b>` for bold; everything else is
   auto-escaped, so write plain text.

## Add a new experiment (step by step)

1. Copy `experiments/pngase-f.js` to `experiments/<your-key>.js`.
   The key is short, lowercase, no spaces (e.g. `trypsin-digest`).
2. In the new file, change the key in this line and fill in the data:
   ```js
   window.EXPERIMENTS["trypsin-digest"] = { ... };
   ```
3. In `index.html`, find the EXPERIMENT DATA section and add one line:
   ```html
   <script src="experiments/trypsin-digest.js"></script>
   ```
4. Done. The dropdown and pages update themselves.

## Data shape (one experiment)

```js
window.EXPERIMENTS = window.EXPERIMENTS || {};   // keep this line at the top
window.EXPERIMENTS["my-key"] = {
  name: "Display Name",                 // shown in the dropdown + heading
  subtitle: "One-line description",     // optional

  reagents: {
    location: "509 防潮箱…",            // "" to hide the location chip
    buffers: [
      {
        name: "Buffer name",
        stock: "10X",                   // yellow badge; "" to hide
        totalVolume: "30 mL",           // volume badge; "" to hide
        components: [
          { name: "NaCl", formula: "NaCl", finalConc: "150 mM", amount: "0.44 g" }
          // formula is optional (chemical name/formula)
        ],
        note: ""                        // optional footnote; supports <b>bold</b>
      }
    ]
  },

  protocol: {
    note: "",                           // yellow disclaimer banner; "" to hide
    steps: [
      { title: "Step one", text: "Do this.", meta: "37 °C · 30 min" }
      // meta is an optional time/temp tag; "" to hide
    ]
  },

  // OPTIONAL — only experiments with a `fractionation` field show the
  // Fractionation tab content. Each method renders as a card with a
  // gradient figure (% solvent A vs time) drawn from the gradient points.
  fractionation: {
    note: "",                           // yellow disclaimer banner; "" to hide
    methods: [
      {
        name: "C18, Reversed Phase",
        tag: "1st dim",                 // small badge; "" to hide
        column: "Acclaim 120 C18 · 150 × 2.1 mm · 3 µm",
        solventA: "ACN",               // plotted on the y-axis (% A)
        solventB: "DI water",
        collectText: "0–30 min · 2-min intervals",  // shown as a chip
        collect: { from: 0, to: 30 },  // shaded collection window on the figure
        gradient: [                     // figure draws a line through these, in order
          { t: 0,  a: 0 },              // t = minutes, a = % solvent A
          { t: 40, a: 30 },
          { t: 45, a: 90 },
          { t: 60, a: 0 }
        ],
        gradientText: "0–40 min: 0→30% A · 40–45 min: 90% A · 45–60 min: 0% A"
      }
    ]
  }
};
```

The three tabs (Reagent Prep / Protocols / Fractionation) are all driven by
this one object. An experiment that omits a field simply shows an empty message
on that tab. Adding the Fractionation tab itself required editing the renderer
in `index.html`; adding new fractionation *data* does not.

## Local preview

Just double-click `index.html`. Because experiments load via `<script>` tags
(not `fetch`), it works straight from the file system — no local server needed.

## Deploy (GitHub Pages)

Push to the repo's default branch. In the repo Settings → Pages, set source to
that branch, root (`/`). Site goes live at `https://<username>.github.io/<repo>/`.
The `.nojekyll` file ensures all files are served as-is.

## Notes

- `index.html.bak` is a backup of the original single-file version. Safe to
  delete once you're happy with the new structure.
- This is a personal reference. Protocol steps should always be verified against
  a validated SOP before bench use (the on-page banner says so too).
