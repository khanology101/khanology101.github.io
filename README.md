# Portfolio — Ali Raza Khan

Brutalist red-on-black portfolio (Game Developer & AI/ML Engineer) built
with plain Vite + Tailwind + GSAP. Its signature: every section is
"built" live by a team of AI-agent cursors, Figma-multiplayer style.

## Quick start

```bash
npm install
npm run dev
```

Open the local URL Vite prints (defaults to http://localhost:5173).

To build for deployment:

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

`dist/` is what you deploy (Vercel, Netlify, GitHub Pages, etc. all work
fine with a static Vite build — no server-side code involved).

## Where everything lives

| What you want to change                     | File                                   |
|---------------------------------------------|----------------------------------------|
| Any copy / data (incl. <title> + meta)      | `src/content.js`                       |
| Hero portrait                               | `profile.heroPhoto` in `src/content.js` |
| Colors, fonts                               | `tailwind.config.js`                   |
| Layout/markup of a section                  | `src/sections/<section>.js`            |
| Global styles, portrait treatment, marquee  | `src/style.css`                        |
| Agent build timing / replay flag            | `src/utils/agentBuild.js` (`REPLAY_ON_REENTER`, `SETTINGS`) |
| Agent cursor + selection box visuals        | `src/utils/agentCursor.js`             |

### Adding something to the agent build
Give any element `data-build="label"` (the label shows on the selection
box) and optionally `data-build-type="headline|count|text|image|chips"`.
That's all: the section's timeline is generated from those attributes.

You should almost never need to touch `main.js` — it just wires the pieces
together and handles scroll-triggered animation.

## Posting a devlog note

In `src/content.js` → `about.devlog`, add an entry at the top:

```js
{ date: "2026-12-20", tag: "ML", text: "One or two lines, to the point." },
```

Commit and push (or edit the file on github.com). Notes are sorted newest
first by `date` (YYYY-MM-DD). The pinned red note's date is `about.noteDate`.

## Adding a project

Add it to `projects` in `src/content.js` with a `category`
(`finance` | `education` | `healthcare`, or a new id you add to
`work.categories`) and an optional `live` URL. Each category is its own
carousel; an empty category shows a "coming soon" slide.

## To-do

1. **Real portrait**: `profile.heroPhoto` currently points at the temporary
   `/images/hero-dummy.jpeg`. Drop a transparent PNG cut-out into
   `public/images/` and change that one path; the `.hero-portrait` class
   (duotone + fade) applies automatically.
2. **Game-dev project**: uncomment the `tag: "engine"` template at the top
   of `projects` in `content.js` and fill it in. The grid handles odd and
   even card counts.

## Notes on the design system

- **Colors** (`tailwind.config.js`): `bg` #0A0A0A, panels #121212 / #181818,
  hairlines #262626, text #F2F2F2, muted #8A8A8A, one accent `accent`
  #E8361F (hover #FF4A2E). Project tags (`engine` / `ml` / `data`) are told
  apart by label text (`site.tagLabels`), not color. The six agent colors
  are the only other hues on the site.
- **Fonts**: Anton (display, uppercase), Inter (body), JetBrains Mono
  (labels / metadata), Caveat (the sticky-note signature only).
- **Headlines**: two lines, line 1 white, line 2 red, with a red mono
  eyebrow above. Use `eyebrow()` / `headline()` from `src/sections/ui.js`.
- **Motion**: with `prefers-reduced-motion: reduce` the agent build is
  skipped entirely and the final page shows immediately. Content is only
  ever hidden via the `.js-build` class JS adds to `<html>`.
