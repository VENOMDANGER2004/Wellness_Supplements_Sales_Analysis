# Website: scroll-driven story of the analysis

**Live:** https://wellness-supplements-sales-analysis.vercel.app

A one-page animated site that walks through this project's findings. 274 weeks of sales are shown as 3D capsules that reshape as you scroll: a revenue ribbon, seasonal tree rings, a discount "sunflower" with the leaked slice pulled out, and platform and country clusters. Masked 2D charts, scroll-filled text and buttons (section dock, chart tabs, discount-cap simulator, product filters, gallery controls, Pause 3D) sit on top.

Every dashboard page has a **Maximize** button. It opens a full-screen viewer at full resolution (1920×1080) with zoom (pinch, double-tap, mouse wheel or the + and − buttons), drag to pan, swipe or arrow keys between pages, thumbnails, a browser full-screen button, and on phones held upright a Rotate button that turns the page sideways to fill the screen.

## What is in this folder

```
website/
├── public/            # the deployable site (static files only, no build step)
│   ├── index.html
│   ├── favicon.svg
│   ├── assets/        # ui.css (Tailwind + DaisyUI), GSAP, ScrollTrigger, SplitText, Lenis, three.js, data.js, fonts/
│   └── img/           # Power BI dashboard screenshots (WebP); img/full/ holds the full-size pages for the viewer
├── src/               # head.html, body.html, app.js: edit these, then rebuild index.html
├── dev/               # build scripts (not needed to deploy)
├── licenses/          # third-party licences (three.js, Lenis, Unbounded, Manrope)
└── vercel.json        # serves public/ with cache and security headers
```

## Run locally

```bash
cd website/public
python -m http.server 8000
# open http://localhost:8000
```

## Rebuild after editing

```bash
cd website/dev
python build.py        # src/*.html + src/app.js -> public/index.html
python mkdata.py       # data/processed/supplement_sales_clean.csv -> public/assets/data.js (needs pandas)
npm install && npm run css   # only if you add new Tailwind or DaisyUI classes
```

## Deploy on Vercel

Import the GitHub repository in Vercel and deploy. No settings are needed: the `vercel.json` at the repository root copies `website/public` into `dist` and serves it as a static site, so Vercel does not treat the repo as a Python app because of `requirements.txt`. Setting **Root Directory** to `website` also works; then `website/vercel.json` serves `public/`.

## Libraries

GSAP 3.14 with ScrollTrigger and SplitText, Lenis 1.3 (smooth scroll), three.js r159 (3D scene), Tailwind CSS 3.4 with DaisyUI 4 (compiled into `ui.css`), fonts Unbounded and Manrope (self-hosted). Effects in the style of Aceternity UI and Skiper UI (spotlight, text generate, moving marquee, floating dock, sticky stacking cards, 3D tilt cards, glow buttons) are re-created in plain JavaScript and CSS, because those libraries are React components.

All figures come from `data/processed/supplement_sales_clean.csv` and match the analysis in the main README. The dataset is a public Kaggle dataset and appears to be simulated.
