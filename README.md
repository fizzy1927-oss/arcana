# Arcana

A tarot and astrology app in plain HTML, CSS and JavaScript. No build step, no dependencies.

## Tarot
- 78-card deck with upright and reversed meanings, plus each card's element, number, astrology and decan.
- Nine spreads: card of the day, single, past/present/future, mind/body/spirit, decision, relationship, horseshoe, Celtic Cross (laid out as a cross) and year ahead.
- Shuffling uses `crypto.getRandomValues`. Deck browser with suit filter and search. Journal saved in your browser, with JSON export.

## Charts
Birth chart, transits, secondary progressions, solar return, synastry and composite. All use Placidus, whole-sign or equal houses, and include the Ascendant, Midheaven, nodes, Lilith and Part of Fortune. Charts come with a wheel, aspects, a summary (day/night, Moon phase, chart ruler, elements, modalities), a planet-by-planet reading, and tarot cards for your signs and decans.

## Run it
Open `index.html`, or serve the folder (`python3 -m http.server`). To publish: push to GitHub, then Settings > Pages > deploy from `main`.

## Notes
- Positions use JPL approximate elements (valid 1800 to 2050) and a short-series Moon: expect 0.1 to 0.5 degrees of error near sign boundaries.
- Placidus falls back to equal houses above about 66 degrees latitude. Composite charts use equal or whole-sign houses.
- Place search uses OpenStreetMap Nominatim; you can type latitude and longitude instead. Pick the time zone yourself.
- Minor Arcana meanings are built from rank plus suit; edit `tarot.js` to enrich them. Interpretations in `lore.js` are short keyword-based summaries, not a full reading.
- Not included: Chiron and asteroids, true node, card artwork (Rider-Waite-Smith scans are public domain).
