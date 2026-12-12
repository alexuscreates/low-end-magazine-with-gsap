# LOW END — Issue 04: Basements

An invented magazine about Brooklyn's underground hip hop scene. Portfolio project 1: HTML, CSS and vanilla JS with GSAP. No framework, no build step.

## Run it

`fetch()` doesn't work from a `file://` page, so serve the folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Folders

```
index.html          homepage, one <section> per Figma section
stoop-talk.html     story page (oral history)
pipe-dreams.html    story page (profile)
css/reset.css       browser reset (no design decisions)
css/tokens.css      every colour, size, space, border, shadow, z-index and duration
css/main.css        shared: base, grid, themes, nav, menu, buttons, footer, JS layers
css/home.css        homepage sections, each with its own tablet + phone queries
css/story.css       story page layout
js/main.js          skeleton: data loading + one init function per feature
data/*.json         stories, Vault records and listings (loaded with fetch)
docs/decisions.md   the why behind the build, for interviews
assets/             photos LE-1.jpg … LE-11.jpg; image-credits.txt has the original names
themes/             old token files from another project, not used here
```

## Rules for this build

- Desktop-first. Tablet `max-width: 1024px`, phone `max-width: 600px` (grid drops to 4 columns).
- JS hooks are `data-*` attributes; classes are only for styling.
- Read tokens, never hard-code values. Need a new value? Add it to `tokens.css` first.
- Fill in the `"image"` and `"alt"` fields in the JSON files with paths like `assets/LE-3.jpg`.
- Every animation needs a reduced-motion version (`gsap.matchMedia`).
- Before shipping: images exported as WebP/AVIF with `srcset`, hero image under 200 KB, credits from `assets/image-credits.txt` in the footer or an About page.

## Design source

- Figma: Portfolio › homepage › "Homepage V2 — Spread", "Homepage V2 — Menu open", "Homepage — Mobile 375", the two story pages and the page-transition storyboard
- Motion notes: the cards to the right of the homepage frame in Figma
