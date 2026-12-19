# Arcana

A tarot and birth chart app in plain HTML, CSS and JavaScript. No build step, no dependencies.

**Tarot:** 78-card deck, four spreads (single, three-card, relationship, Celtic Cross), reversals, secure shuffling with `crypto.getRandomValues`, a browsable deck, and a journal saved in your browser.

**Birth chart:** planet positions (Sun through Pluto), Ascendant, Midheaven, whole-sign or equal houses, retrograde flags, major aspects, and an SVG chart wheel. It also maps your Sun, Moon and Rising signs and your numerological birth card to Major Arcana cards.

## Run it
Open `index.html`, or serve the folder (`python3 -m http.server`).

## Publish on GitHub Pages
Push the files to a repo, then Settings > Pages > deploy from the `main` branch root.

## Notes
- Planet positions use JPL's approximate Keplerian elements (valid 1800 to 2050) and a short-series Moon. Expect roughly 0.1 to 0.5 degrees of error, so treat positions near a sign boundary with care.
- Place search uses OpenStreetMap Nominatim; you can always type latitude/longitude. Pick the time zone yourself; historical offsets come from your browser's Intl data.
- Minor Arcana meanings are built from rank plus suit. Replace the generated text in `tarot.js` for richer card-by-card meanings.
- Placidus houses and card artwork aren't included. Rider-Waite-Smith scans are public domain if you want to add images.
