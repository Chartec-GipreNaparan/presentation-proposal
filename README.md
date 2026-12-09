# Interactive presentation proposal

A one-page interactive proposal for HTML presentations (dark tech design) with a slide-count slider, a guided assistant ("Pip"), a full feature list, and a downloadable quote request PDF. No prices are shown; every deck is quoted after review. Static files only: no build step and no server code.

## Put it online with GitHub Pages
1. Sign in to your **personal** GitHub account and create a new public repository (for example `presentation-proposal`).
2. Click **Add file → Upload files**, drag in **everything inside this folder** (`index.html`, `css/`, `js/`, `vendor/`, `fonts/`, `.nojekyll`), then click **Commit changes**.
3. Open **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, then branch **main** and folder **/ (root)**. Click **Save**.
4. After a minute or two, your link appears at the top of the Pages screen: `https://<your-username>.github.io/presentation-proposal/`.

To update the site later, upload the changed files again (same names) and commit.

## Before you send it
Open `js/data.js` and fill in:
- `SITE.provider.email`: when set, the "Email it" buttons open an email to you with the quote summary. When it's blank, those buttons copy the summary instead.
- `SITE.provider.phone` (optional).

## Changing prices and wording
- **Features, design levels, slider range, delivery/format/upkeep options:** all in `js/data.js` (`CATALOG`, `OPTIONS`, `PACKAGES`, `SITE`).
- **Pip's questions and replies:** `js/app.js`, section **4b. CONCIERGE** (`FLOW`).
- **Timeline per package:** `js/app.js`, section **6. TIMELINE** (`TL`).
- **Text on the page:** `index.html`.

## How quoting works (no prices on the site)
- Clients set their slide count with the slider (5–100), pick a design level (Essentials, Professional, Premium) and features, then download a quote request PDF or copy the summary.
- They send it with their deck and a reference (a deck or site they like). You reply with a fixed price and delivery date.
- Design complexity (Simple / Medium / High) is worked out from the features picked (weights `w` in `js/data.js`). The timeline depends on slide count and complexity and is set in the quote.
- Adjustments are free for 60 days after delivery; after that, changes are $35 an hour, quoted first.

## Test it on your computer
Open a terminal in this folder and run `python -m http.server 8000`, then go to http://localhost:8000. Opening `index.html` directly from the file system also works, but a local server is closer to what GitHub Pages does.

## What's inside
- `vendor/`: GSAP 3 with ScrollTrigger, ScrollToPlugin and SplitText; Three.js; jsPDF. All are stored locally, so the site loads nothing from outside.
- `fonts/`: Geist and Geist Mono (SIL Open Font License).
- The 3D character is built in code (`js/scene.js`), with no model files to load.
