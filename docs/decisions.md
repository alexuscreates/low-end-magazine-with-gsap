# LOW END — build decisions

Why the site is built the way it is. Each entry is one thing an interviewer might ask about, with a short answer you can say out loud.

---

## Structure

### Three CSS files plus tokens
`reset.css → tokens.css → main.css → home.css | story.css`

- **tokens.css** holds every raw value: colours, type sizes, spacing, z-index, durations. If a value isn't a token, it doesn't go in the CSS.
- **main.css** holds everything every page shares: the grid, the themes, the nav, the menu, the buttons, the footer and the layers JS drives.
- **home.css** and **story.css** hold the page layouts. Each page loads only its own file.

*Interview line:* "Shared parts live in one file and page layouts live in their own files, so a story page never downloads the homepage CSS. And changing a colour is a one-line edit in tokens."

### BEM-style class names
`.block__element--modifier`, e.g. `.story-row__title`, `.btn--accent`.
A class name tells you where it belongs, and there's no nesting war.

### Classes style, `data-*` attributes drive JS
Every animation hook is a data attribute: `data-split`, `data-reveal`, `data-parallax="0.9"`, `data-pin`, `data-menu-open`, `data-transition-link`, and so on.
Renaming a class for design reasons can't break a script, and reading the HTML shows exactly what moves. Parallax speed is stored in the attribute, so JS reads it and doesn't need one function per image.

---

## Layout

### A 12-column grid with subgrid
`.grid` is 12 columns. Rows such as `.story-row` and `.show` use `grid-template-columns: subgrid`, so their contents line up with the page columns instead of with their own boxes. That keeps the number, title, dek and tags in the story index lined up across every row.

### `display: contents` on the "Rooms, not stages." heading
The `<h2>` stays one heading for screen readers, but its two lines are placed on the grid separately (line 2 starts at column 4). `display: contents` removes the h2's own box, so its children become grid items.

### Desktop-first, two breakpoints
- **Tablet, `max-width: 1024px`:** still 12 columns with a smaller gap. Side-by-side blocks stack, and the nav links move into the menu.
- **Phone, `max-width: 600px`:** the grid drops to **4 columns** by changing one variable (`--grid-columns: 4`), and each section reflows.

Each section's media queries sit at the end of that section's block, not in one big list at the bottom of the file, so everything about the Vault is in one place.

*Why desktop-first:* the Figma design is a 1440 desktop layout and it was built first. Mobile-first (base = phone, `min-width` queries) is the more common default and is fine to mention. Both approaches work as long as the breakpoints are consistent.

### Fluid type with `clamp()`
Sizes such as `--fs-display-xl` scale smoothly between a minimum and a maximum, so most text needs no breakpoint at all.

### `100svh` for full-screen sections
`svh` is the "small viewport height": the height with the mobile browser's toolbar showing. Plain `vh` makes the hero jump on iPhones when the toolbar hides.

---

## Accessibility

### Menu is a native `<dialog>`
`dialog.showModal()` gives three things without custom code:
- focus is trapped inside the menu
- Esc closes it
- the page behind becomes inert

JS only animates it and keeps `aria-expanded` on the Menu button in sync.

### Reduce-motion toggle in the header
Some people get motion sick but don't know the OS setting exists. The button uses `aria-pressed`, so screen readers announce it as a toggle that is on or off. JS sets `data-motion="reduced"` on `<html>`, and `tokens.css` sets every duration to 0 for both that attribute **and** `prefers-reduced-motion`. That's one switch for two sources.

### "Pause reel" instead of "Sound"
The hero video is muted, so a sound button had nothing to do. Anything that moves on its own for more than 5 seconds needs a pause control (WCAG 2.2.2). The Vault player has its own play/pause.

### Skip link, a hidden `<h1>`, `<main id="main">`
- Keyboard users can jump past the nav.
- The hero is a video with no visible title, so the page's `<h1>` is visually hidden but still read out.

### Stretched links
In Listings and "Next story", the event name or title is the real link. Its `::after` is absolutely positioned to cover the whole row, so the full row is clickable but a keyboard user tabs to it **once**, and a screen reader hears one clear link name.

### No dead links
Stories without a page use `<a>` **with no `href`**. That is a valid "placeholder link": not focusable, not clickable. The duplicate cover image link has `tabindex="-1"` and `aria-hidden` so the same story isn't announced twice.

### Form
- A visible `<label>`, `type="email"`, `autocomplete="email"` and `required`, so it works with no JS.
- `aria-describedby` links the hint and the error text to the field.
- The success line has `role="status"`, so it's announced without moving focus.
- The focus ring goes on the whole pill (`:focus-within`), not the bare input.

### Focus colour per theme
The focus outline is orange by default. On the orange Vault section it would be invisible, so `.theme-accent` sets `--focus` to ink. Every text and background pair was checked and passes WCAG AA (ink on orange is 5.9:1).

### `[hidden] { display: none !important }` in the reset
A class like `.player { display: flex }` beats the browser's own `[hidden]` rule, so a hidden player would show. This one line makes `hidden` always win.

### 44px tap targets
Buttons and small links have `min-height: 44px`, the minimum comfortable size for a finger.

### `@media (hover: none)`
On touch screens the cursor dot and the hover preview are hidden, and the story arrows always show, because there is no hover to reveal them.

---

## Performance

- **`srcset` + `sizes`:** every big photo has an 800px copy. A phone downloads about 150 KB instead of 1 MB.
- **`width`/`height` on every image:** the browser reserves the space before the image loads, so the page doesn't jump (layout shift / CLS).
- **`loading="lazy"`** below the fold; `fetchpriority="high"` on the story-page lead photo.
- **`preload="metadata"`** on the video, so it doesn't download in full before it plays.
- **`defer` on scripts:** they run after the HTML is parsed, in order.

---

## Works without JS

Everything JS animates starts in a safe state:
- The preloader, the transition panel and the hover preview are hidden.
- The player has the `hidden` attribute.
- Content is visible by default; JS hides things only right before it animates them in.

If GSAP fails to load, the site is still a complete, readable magazine.

---

## JS plan (yours)

Each feature gets its own `init*` function in `js/main.js`, started from `init()`. The data lists render first from `<template>` elements (`textContent` only, never `innerHTML` with JSON data), then the motion starts inside `gsap.matchMedia()`, so each animation has a reduced-motion branch.

Page transition: clicking a `[data-transition-link]` sends the orange `.transition` panel up and fills in the title from the attribute. When the panel covers the screen, the browser goes to the new page, and the new page slides the panel off the top. The panel is fixed and off-screen by default.
