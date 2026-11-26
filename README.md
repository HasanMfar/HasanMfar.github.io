# Hasan.dev — Freelance Developer Portfolio

A clean, zero-build-step, single-page developer portfolio built for **GitHub Pages** and client conversion from Reddit (`r/forhire`, `r/Jobs4Bitcoins`) and developer forums.

## Project Structure

```text
hasan-portfolio/
├── index.html       # Semantic page layout, Tailwind Play CDN, OG/Twitter meta tags
├── styles.css       # Dark/light theme variables, dot-grid background, animations
├── app.js           # Theme toggle, category filtering, Case Study modal, copy-to-clipboard toast
├── projects.json    # Project data (edit here without touching HTML)
├── og-preview.svg   # 1200x630 social preview card template
└── README.md        # Setup & GitHub Pages deployment guide
```

---

## 1. Customize Your Handles & Links

Open `index.html` and replace the placeholder values:
- `YOUR_LABORX_HANDLE` — Your LaborX profile slug (Hero CTA, Escrow section, Contact card, Footer)
- `YOUR_HANDLE` — Your Telegram handle
- `YOUR_USERNAME` — Your Reddit username
- `your_discord_handle` & `hello@hasan.dev` — Your Discord username and email
- `YOUR_GITHUB` — Your GitHub username (already set to `HasanMfar`)
- `https://hasanmfar.github.io/` — Your live GitHub Pages URL in the `<meta property="og:...">` and `<meta name="twitter:...">` tags

---

## 2. Update Projects (`projects.json`)

Edit `projects.json` directly to add, remove, or update projects. Each object supports:
- `category`: Must match one of the filter pills (`"Python & Automation"`, `"Web Apps & Bots"`, `"WordPress & WooCommerce"`, `"Video & Motion"`).
- `problem` & `solution`: Keep each to 1–2 crisp sentences.
- `highlights`: Bullet points shown inside the **Case Study** modal.
- `image`: Optional relative path (e.g. `./assets/project-1.png`). Leave as `""` to show the built-in wireframe preview.
- `videoUrl`: Optional link to a Vimeo, YouTube, or Google Drive demo/reel (renders a `Watch Video ↗` button on the card and modal).

---

## 3. Social Preview Image (`og:image`)

`og-preview.svg` is included as a 1200×630 template. Because **Discord, Telegram, Reddit, and X** work most reliably with raster PNGs, convert `og-preview.svg` to `og-preview.png` (1200×630) and update `og:image` / `twitter:image` in `index.html` to:

```html
<meta property="og:image" content="https://hasanmfar.github.io/og-preview.png" />
<meta name="twitter:image" content="https://hasanmfar.github.io/og-preview.png" />
```

---

## 4. Preview Locally

Because `app.js` fetches `./projects.json`, preview over a local HTTP server instead of `file://`:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

---

## 5. Deploy to GitHub Pages (< 3 Minutes)

1. Create a public GitHub repository named `HasanMfar.github.io`, or any repo name if deploying from a subpath.
2. Push this folder:

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/HasanMfar/HasanMfar.github.io.git
git push -u origin main
```

3. In GitHub: **Settings → Pages → Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `(root)`
   - Click **Save**.

Your site will be live at `https://hasanmfar.github.io/` within ~60 seconds.
