# Angela Cave — website redesign

A warm, editorial personal-brand site for **Angela Cave** — writer, photographer and
traveller — and home of **Parrots & Peonies**, her shop of scarves, shawls and treasures
gathered from India, in The Shambles, Devizes.

## Run it

```bash
python -m http.server 4199
```

Then open <http://localhost:4199>. You can also open `index.html` directly in a browser.

## Files

```
index.html        Semantic markup + JSON-LD (Person + Store)
css/styles.css    Design system (tokens), layout, responsive rules
js/main.js        Header state, mobile drawer, scroll reveals, enquiry form
```

No build step, no framework, no dependencies.

## Design

- **Type:** Playfair Display (editorial serif) + Mulish (warm sans).
- **Palette:** warm cream, deep "parrot" green, peony coral accent, marigold detail.
- **Feel:** worldly, tactile, personal — a travel journal meets an artisan textile shop.

## Content integrity

Every fact comes from the live angelacave.com (About Me + Parrots & Peonies pages): Angela's
bio, the tagline "Travelling is never time wasted", "Carpe Diem", the shop's wares and ethos
("there is no outfit that doesn't look better with a scarf"), the name story (green parrots +
peonies), the Devizes / The Shambles location, and contact details (cavea23@gmail.com,
01249 713530). Nothing about the business was invented. The site deliberately has **no online
shop**, mirroring Angela's own position that pieces should be seen and felt in person — the
call to action is to visit, catch her at a fair, or message for photos.

## Imagery

- Angela's genuine portrait is used in the About section.
- Larger atmospheric photos (textiles, Kerala, Rajasthan, peonies) are tasteful Unsplash
  placeholders, captioned as **illustrative**, chosen to evoke — not to misrepresent her stock
  or imply they are her own photographs. Her real photography is linked to the live journal.
- For production, swap in Angela's own photography and shop images where she'd like.

## Notes for going live

- Travel / Food / Photography nav links currently point to the existing angelacave.com blog
  categories, preserving her real content.
- The enquiry form composes a pre-filled email via `mailto:` (no backend). Connect a form
  service (Formspree, Basin, etc.) to capture submissions server-side.
