# Hasan.dev — Freelance Developer Portfolio

A clean, zero-build-step, single-page developer portfolio built for **GitHub Pages** and client conversion from Reddit (`r/forhire`, `r/Jobs4Bitcoins`) and developer forums.

## Project Structure

```text
hasan-portfolio/
├── index.html       # Semantic page layout, Tailwind Play CDN, OG/Twitter meta tags
├── styles.css       # Theme variables, dot-grid background, buttons, focus & reduced-motion rules
├── app.js           # Theme/language toggles, resume-style project rows + show-all toggle, scroll reveal, case-study modal, copy-to-clipboard
├── i18n.js          # English + Persian copy for every UI string
├── projects.json    # Project data (edit here without touching HTML)
├── assets/          # Screenshots, reels and print previews used by the cards & modal
├── og-preview.svg   # 1200x630 social preview card template
└── README.md        # Setup & GitHub Pages deployment guide
```

---

## 1. Customize Your Handles & Links

Current contact details live in `index.html` and `app.js` (`applyLanguage`). They are real values, not placeholders — search and replace them to rebrand:

- `@HasanMfar` / `https://t.me/HasanMfar` — Telegram handle (Hero CTA, Contact card, Footer)
- `https://laborx.com/freelancers/users/id482323` — LaborX profile (EN escrow strip, Contact card, Footer)
- `https://cryptotask.org/`, `https://ponisha.ir`, `https://www.karlancer.com` — Escrow platforms (EN: LaborX + CryptoTask, FA: Ponisha + Karlancer)
- `u/xoiri` — main Reddit username; `u/curious-quick-fox` — backup Reddit username
- `vibequest.was.taken@gmail.com` — Email used by the Contact copy button
- `HasanMfar` / `https://github.com/HasanMfar` — GitHub username (already set)
- `https://hasanmfar.github.io/` — Live GitHub Pages URL in the `<meta property="og:...">` and `<meta name="twitter:...">` tags

English/Persian-specific link targets are switched in `applyLanguage()` in `app.js`; UI copy for both languages lives in `i18n.js`.

---

## 2. Update Projects (`projects.json`)

Edit `projects.json` directly to add, remove, or update projects. Each object supports:
- `category`: One of `"Python & Automation"`, `"Web Apps & Bots"`, `"WordPress & WooCommerce"`, `"Video & Motion"`, `"Design & Print"` (shown as the row label).
- `deliverable` & `year`: Short label and year shown on the project row.
- `problem` & `solution`: Keep each to 1–2 crisp sentences (shown inside the Case Study modal).
- `highlights`: Bullet points shown inside the **Case Study** modal.
- `stack`: Array of tech tags (first 3 on the row, all in the modal).
- `image`: Relative path (e.g. `./assets/project-1.png`). Leave as `""` to show a text-only placeholder preview.
- `gallery`: Optional array of `{ src, label, label_fa }` images for a tabbed screenshot switcher in the modal.
- `videoUrl`: Optional link. Direct `.mp4`/`.webm` files play inline in the modal; other URLs render a `Watch video ↗` link.
- `githubUrl` / `liveUrl`: Optional project links.
- `fa`: Optional Persian overrides for any text field (e.g. `title`, `deliverable`, `problem`, `solution`, `highlights`, `stack`).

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
