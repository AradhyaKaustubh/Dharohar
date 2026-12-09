# Dharohar · धरोहर

**A living archive of India's heritage.** Every state and union territory in its own script, 273 cities and towns with the places worth seeing, 58 heritage records, 310 monuments, festivals by month and living crafts, plus a day-by-day trip planner and monument ticket booking with a QR e-ticket.

Built for the VTU IPBL project **Topic 16: Digital Heritage Preservation and Cultural Information Portal**: a platform to document, preserve and promote local heritage sites, cultural events and historical information.

![Dharohar home page](docs/screenshots/home-hero.jpg)

---

## Quick start

You need nothing but a browser to look at it. Python makes it nicer.

### 1. Get the code

```bash
git clone https://github.com/piyushable/dharohar.git
cd dharohar
```

The repository is private, so the owner has to add you as a collaborator first (Settings → Collaborators). You can also download it as a ZIP from the green **Code** button.

### 2. Run it (recommended)

```bash
python3 tools/serve.py
```

Then open **http://localhost:5173**.

- On Windows use `python tools\serve.py` or `py tools\serve.py`.
- If port 5173 is busy, pick another one: `python3 tools/serve.py 8080`.
- Stop it with `Ctrl + C`.

This small server gives clean addresses (`/states`, `/state?s=kerala` instead of `states.html`) and turns caching off, so every refresh shows your latest changes. It needs **Python 3.8 or newer**, which macOS and most Linux systems already have. On Windows, install it from [python.org](https://www.python.org/downloads/) or the Microsoft Store.

### Or: just open the file

Double-click `index.html`. Everything (fonts, icons, photos, data, libraries) is inside the folder, so it works with no internet and no server. The addresses keep their `.html` endings this way.

### Or: any other static server

`npx serve`, VS Code Live Server and `python3 -m http.server` all work. The site checks once whether the server understands clean addresses and falls back to `.html` links if it doesn't.

---

## What's inside

| Page | What you can do |
| --- | --- |
| **Home** `/` | A scroll story: a greeting preloader in eight scripts, a hero that grows to full screen, an interactive map of India with official boundaries, seven regions scrolled sideways, a day across India from 05:30 to 22:00 as the sky changes colour, heritage, a festival calendar, living crafts and a "guess the state" quiz |
| **Explore** `/states` | All 28 states and 8 union territories, searchable by name, dish, festival, craft or place |
| **State** `/state?s=kerala` | What makes it special, a **Cities and towns** explorer (places with time, fee and closing day, day trips, food, and a "Plan N days here" button), how people live today, dishes with photos, festivals, arts, and why the best time to visit is the best time |
| **Heritage** `/heritage` | 58 records (all 44 UNESCO World Heritage Sites) with history, what to look for and what is wearing each site down, 310 monuments with photos, and a form where anyone can add a place, festival, craft, recipe or story |
| **Plan a trip** `/plan` | Pick stops, days, interests, pace and budget. It plans travel between cities, fills mornings, afternoons and evenings, adds where to eat, warns when a sight is closed that day, and lets you swap any stop, save, share a link or print |
| **Book tickets** `/book` | Choose a monument, a date (closed days are struck out) and an entry time, then visitors (Indian, SAARC, foreign, children free) and add-ons. A demo payment gives you a real, scannable QR e-ticket |
| **My trips** `/trips` | Your tickets (with cancel), saved plans and archive contributions |
| **About** `/about` | The brief, how each feature maps to document, preserve and promote, the tech, and a credit line for every photo |

Press **`/`** (or **Ctrl/Cmd + K**) anywhere to search states, cities, places, monuments and festivals.

<table>
  <tr>
    <td><img src="docs/screenshots/map.jpg" alt="Interactive map"></td>
    <td><img src="docs/screenshots/day-across-india.jpg" alt="A day across India"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/state-cities.jpg" alt="Cities and towns on a state page"></td>
    <td><img src="docs/screenshots/planner.jpg" alt="Trip planner"></td>
  </tr>
</table>

---

## How it is built

- **Plain HTML, CSS and JavaScript.** No framework and no build step, so any file can be opened and edited directly.
- **Motion:** [GSAP](https://gsap.com) with ScrollTrigger and SplitText for scroll scenes and text reveals, and [Lenis](https://lenis.darkroom.engineering) for smooth scrolling. Everything calms down for visitors who turn on "reduce motion".
- **Data:** plain JavaScript files in `assets/js/data/` that set `window.DH.*`, so they also load from a folder (no `fetch`).
- **Saving:** tickets, plans and contributions are kept in the browser's `localStorage` (`dh:tickets`, `dh:plans`, `dh:records`). There is no server, no login and no real payment.
- **Map:** state outlines from open GeoJSON that follows India's official boundaries, simplified into SVG paths by `tools/build-map.mjs`.

### Folder layout

```
dharohar/
├── index.html, states.html, state.html, heritage.html,
│   plan.html, book.html, trips.html, about.html
├── assets/
│   ├── css/        base.css (design system), home.css, pages.css, fonts.css
│   ├── js/         core.js (shared), one script per page, ticket.js
│   │   ├── data/   states, cities, destinations, sites, monuments, asi,
│   │   │           festivals, crafts, seasons, map, credits, food-img
│   │   └── vendor/ gsap, ScrollTrigger, SplitText, lenis, qrcode
│   ├── img/        photos (WebP), grouped by kind
│   ├── fonts/      Zodiak, Satoshi, Tiro Devanagari Hindi, JetBrains Mono
│   └── icons/      Phosphor icon font
├── docs/screenshots/
└── tools/          scripts that build the data (not needed to run the site)
```

---

## Editing content

- **A state's text** lives in `assets/js/data/states.js`, and "why this is the best time" in `seasons.js`.
- **Cities and towns** live in `assets/js/data/cities/<region>.js`. After editing, merge them:
  ```bash
  python3 tools/build_cities.py
  ```
  A city uses the same shape as the planner's destinations (`attractions`, `food`, `experiences`, `dayTrips`), so a new city is plannable straight away.
- **Heritage records** are in `sites.js`, festivals in `festivals.js` and crafts in `crafts.js`.

## Rebuilding data and photos

These are only needed to regenerate things; the repository already contains the results.

| Script | What it does |
| --- | --- |
| `node tools/build-map.mjs` | Rebuilds `map.js` from the state TopoJSON in `tools/topo/` (run `npm install` inside `tools/` first) |
| `python3 tools/fetch_images.py <manifest.json>` | Downloads lead photos from Wikimedia Commons, resizes them to WebP and records the author and licence |
| `python3 tools/fetch_food.py` | Finds dish photos, accepting only articles that describe food (`tools/food-skip.txt` blocks bad matches) |
| `python3 tools/import_asi.py <folder>` / `import_monuments.py <folder>` | Import the team's monument datasets |
| `python3 tools/build_cities.py` | Merges the regional city files |
| `python3 tools/build_credits.py` | Writes the photo credits shown on the About page |
| `node tools/cdp-shot.mjs steps.json` | Takes real-time screenshots through Chrome's DevTools protocol, handy for checking animations |

Python scripts need `pip install pillow`.

## Putting it online (optional)

It is a static site, so any static host works.

- **Vercel:** import the repository. `vercel.json` already turns on clean URLs.
- **Netlify:** drag the folder onto app.netlify.com/drop. Clean URLs work out of the box.
- **GitHub Pages** also works, but on a private repository it needs a paid GitHub plan.

## Troubleshooting

- **An old version keeps showing.** Use `tools/serve.py`, which turns caching off, or hard-refresh with `Ctrl + Shift + R` (`Cmd + Shift + R` on a Mac).
- **"Address already in use".** Another program has port 5173; run `python3 tools/serve.py 8080`.
- **Fonts or icons look plain when opened as a file.** A few browsers are strict about local files; run the server instead.
- **Saved tickets or plans disappeared.** They live in that browser only. Another browser, a private window or clearing site data starts fresh.

---

## Credits

- **Photos:** Wikimedia Commons contributors, each under its own licence. The About page lists every photo with its author, licence and source.
- **Monument lists and photos:** the team's `pbl_project` datasets (rahulrc2030-collab and AradhyaKaustubh).
- **Map data:** [india-maps-data](https://github.com/udit-001/india-maps-data).
- **Fonts:** Zodiak and Satoshi by the Indian Type Foundry (Fontshare), Tiro Devanagari Hindi by Tiro Typeworks, JetBrains Mono.
- **Libraries:** GSAP, Lenis, qrcode-generator. **Icons:** Phosphor.

The writing was done for this project and checked against public sources. Entry fees, opening days and travel times are guides for planning, so check before you travel.
