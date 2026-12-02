# Profitable Cohorts — Peer Driver Questionnaire (v1)

A single-page, static, self‑scoring questionnaire for Alain D'Aoust’s Profitable Cohorts newsletter.

- Live: https://algoeslive.github.io/peer-drivers/ (GitHub Pages from main /)

- Plain HTML/CSS/vanilla JS, no backend, no tracking, no storage.
- Mobile‑first, accessible controls, fast to load.
- Implements 24 items verbatim from the v1 draft: 18 Likert (0–4 points) + 6 forced‑choice pairs (+2 points to the chosen slice).
- Renders a real donut chart of the six slice percentages, shows the top slice (or a close top‑two blend), descriptions and copy samples, the “send this to 5–10 ideal students” prompt, sharing links (page URL only), and a Substack subscribe embed.
- Brand: Figtree, ink `#1A1A1A`, accent green `#2F9160`, calm neutral grey‑green palette for non‑top slices.

Live dev preview is started by the Cloud Agent when requested; see below for running locally.

## Run locally

Any static file server works. Examples:

```bash
# from repo root
python3 -m http.server 43137
# or
npx serve -l 43137 .
```

Open http://127.0.0.1:43137

## Files

- `index.html` — markup, SEO/Open Graph meta, Substack embed, layout.
- `styles.css` — mobile‑first styles and brand tokens.
- `script.js` — questionnaire flow, scoring, chart, share links. No storage is used.
- `assets/` — brand images (wordmark + square logo).

## Scoring (implemented exactly as the draft)

1. Likert points are 0–4.
2. Slice Likert score = sum of its three items (0–12).
3. Forced choice adds +2 to the slice for the selected option in each pair.
4. Slice score = Likert score + forced‑choice points.
5. Total = sum of the six slice scores (never zero).
6. Percentages = slice score / total × 100; the pie uses these.

Blend handling: when the top two percentages are within about 5 percentage points, both sets of descriptions and copy samples are shown with the one‑line tip from the draft.

Ambiguity note: the draft says “within about 5 points” after describing percentages. This build interprets that as percentage points (not raw points) and uses a ≤5 pp threshold.

## Where to change the UTM tag

Edit the constant at the top of `script.js`:

```js
const UTM_SOURCE = "peer-driver-questionnaire";
```

This feeds the Subscribe button link:

```
https://profitablecohorts.substack.com/subscribe?utm_source=<UTM_SOURCE>&utm_medium=lead-magnet
```

## Deploy to GitHub Pages

Option A — Project Pages (from the `main` branch `/`):
1. Push this repository to GitHub.
2. In GitHub → Settings → Pages: Source = “Deploy from a branch”, Branch = `main` / `/root`.
3. Save. Pages will publish at `https://<user>.github.io/<repo>/`.

Option B — `docs/` folder (if you need to keep code elsewhere):
1. Move `index.html`, `styles.css`, `script.js`, and `assets/` into a `docs/` folder.
2. Settings → Pages: Source = `main` / `/docs`.

Vercel or Cloudflare Pages: import the repo, set framework = “Other / Static”. No build step is required.

## Brand and content

- Font: Figtree via Google Fonts.
- Colours: ink `#1A1A1A`, accent green `#2F9160`, off‑white background, calm grey‑green scale for secondary chart slices.
- Footer text: “Profitable Cohorts by Alain D'Aoust · v1”.
- The questionnaire wording, descriptions and copy samples are used verbatim from the supplied v1 draft. No text is rewritten.

## Tiny scoring self‑checks

Open the browser console. Three example answer sets are logged (one Possibility‑led, one Accountability‑led, and one D/P blend) to verify the scoring maths without storing any data.

## Licence

All brand assets and questionnaire content © Alain D'Aoust. Code is MIT unless otherwise noted.

