# LOW END — Issue 04: Basements

An invented magazine about Brooklyn's underground hip hop scene. Portfolio project 1: hand-coded HTML, CSS and JS with GSAP.

## Run it

`fetch()` doesn't work from a `file://` page, so serve the folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Folders

```
index.html          page skeleton, one <section> per Figma section
css/reset.css       browser reset (no design decisions)
css/tokens.css      every colour, size, space, border, shadow, z-index and duration
css/main.css        base styles, grid, themes, then one block per section
js/main.js          skeleton: data loading + one init function per section
data/*.json         stories, crate records and listings (loaded with fetch)
assets/             photos LE-1.jpg … LE-11.jpg; image-credits.txt has the original names
themes/             old token files from another project, not used here
```

## Rules for this build

- Read tokens, never hard-code values. Need a new value? Add it to `tokens.css` first.
- Fill in the `"image"` and `"alt"` fields in the JSON files with paths like `assets/LE-3.jpg`.
- Every animation needs a reduced-motion version (`gsap.matchMedia`).
- Before shipping: images exported as WebP/AVIF with `srcset`, hero image under 200 KB, credits from `assets/image-credits.txt` in the footer or an About page.

## Design source

- Figma: Portfolio › homepage › "Homepage V2 — Spread" and "Homepage V2 — Menu open"
- Motion notes: the cards to the right of the homepage frame in Figma
