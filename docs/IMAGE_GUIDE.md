# Image guide

Drop a file into `frontend/src/assets/images/` using the **exact path below** and it replaces the labelled
placeholder automatically. No code changes needed. Until a file exists, the site shows a placeholder box
that prints the filename it expects.

Formats: `.jpg`, `.webp`, `.png`, `.avif`. Aim for under about 400 KB each. Landscape images about 2400 px wide, portrait about 1600 px wide.

| Path (inside `src/assets/images/`) | Where it appears | Orientation / ratio | How it is used |
|---|---|---|---|
| `studio/about-studio.jpg` | Home about intro, About page top | Portrait 4:5 (home) / landscape 2:1 (About) | Card image / wide image |
| `studio/team-founder.jpg`, `team-02.jpg`, `team-03.jpg`, `team-04.jpg` | About page, team | Portrait 3:4 | Card image |
| `materials/service-residential.jpg`, `service-commercial.jpg`, `service-hospitality.jpg`, `service-interior.jpg` | Home services (desktop) | Landscape 3:2 | Card image |
| `residential/<slug>-cover.jpg` | Project cards and project hero | Landscape 16:10 (card), shown 16:9 on detail | Card image + full-width image |
| `residential/<slug>-01.jpg`, `-02.jpg`, `-03.jpg` | Project gallery | 01 and 02 portrait 4:5, 03 landscape 16:9 | Gallery images |

Folders by category: `residential/`, `commercial/`, `hospitality/`, `interiors/` (Interior projects).

Current project slugs and cover filenames:
- `residential/house-on-the-ridge-cover.jpg`
- `commercial/meridian-offices-cover.jpg`
- `hospitality/harbour-hotel-cover.jpg`
- `interiors/the-quiet-apartment-cover.jpg`
- `residential/courtyard-villa-cover.jpg`
- `commercial/atrium-retail-hall-cover.jpg`

Note: the homepage construction hero is currently an SVG drawing, so it needs no photos. Phase 5 may add `hero/` stage images as the mobile fallback.

Also needed outside this folder: `frontend/public/og-image.jpg` (1200x630, social sharing preview).
Team, client and project data live in `frontend/src/data/`.
