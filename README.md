# Ferrari Models Archive

A standalone, cinematic catalog of twelve Ferrari road cars — built with pure HTML, CSS, and JavaScript. No framework, no build step.

## Run it

Run these commands from the repository root (recommended, so favourites, builds, and shortlists persist reliably):

```powershell
npx serve .
```

Or with Python:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173`.

## What's inside

- **Collection** — twelve models, family filters, live text search, FLIP-filter animation, featured chassis, spot-lit cards, dossiers with a crop-based gallery.
- **Search palette** — full-screen search with keyboard navigation (`Ctrl/⌘ K` or `/`).
- **Garage** — save models, persist them in `localStorage`, and revisit saved atelier specifications.
- **Comparison** — pin up to three chassis, see best figures highlighted, and open a side-by-side table.
- **Atelier** — choose a chassis, paint, and interior; save the sketch to the garage.
- **Heritage rail** — draggable, scrollable timeline from 1947 to today.
- **Concierge** — a local, rule-based assistant that answers from this collection only.
- **Motion & accessibility** — intro curtain, scroll progress, scroll spy, reveal-on-scroll, magnetic buttons, focus trapping, ESC/arrow-key support, and reduced-motion handling.

## Structure

```
.
├─ index.html
├─ css/
│  ├─ base.css        tokens, typography, header, intro
│  ├─ hero.css        hero, ticker, collection, cards
│  ├─ sections.css    philosophy, heritage, atelier, intel, concierge, footer
│  ├─ overlays.css    search, garage, dossiers, comparison, toasts
│  └─ responsive.css  breakpoints and reduced motion
├─ js/
│  ├─ data.js         models, facts, timeline, paint/trim data
│  ├─ app.js          core state, cards, overlays, dossiers, favourites
│  └─ extras.js       search, atelier, concierge, rail, keyboard wiring
└─ assets/            twelve local model photographs
```

## Notes

- Figures and prices are editorial and indicative; they are not a Ferrari price list.
- This is an independent archive, not affiliated with Ferrari S.p.A.
- Fonts are loaded from Google Fonts (Barlow Condensed, Cormorant Garamond, IBM Plex Mono) with local fallbacks.
- To change the collection, edit `js/data.js`. To adjust the palette, tokens live at the top of `css/base.css`.
