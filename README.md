# Sohom Das — CAD Portfolio

A single-page portfolio showcasing SolidWorks CAD work from a Purdue VIP
(Vertically Integrated Projects) team. Plain **HTML / CSS / vanilla JS** —
no build step, no framework — designed to deploy straight to **GitHub Pages**.

Visual direction: an **engineering drawing sheet** — drafting-paper grid,
ink-blue linework, dimension callouts, a single drawing-red accent, monospace
data labels, and a real title block.

```
.
├── index.html              # all page markup (TODO comments mark every fill-in)
├── assets/
│   ├── css/style.css
│   ├── js/main.js          # lightbox, nav highlight, cursor HUD
│   └── images/             # placeholder SVGs — swap for real renders
├── .nojekyll               # tell Pages to serve files as-is
└── README.md
```

## Editing checklist

Search `index.html` for `TODO` — every place that needs your real content is
tagged. Categories:

- `TODO[LINKS]` — LinkedIn / GitHub URLs (email is already set).
- `TODO[COPY]`  — project names, descriptions, role, team, tags, stats.
- `TODO[IMAGE]` — swap placeholder images for your real renders.
- `TODO[META]`  — page title / description / social image.

### Swapping in real images

1. Drop your renders into `assets/images/` (JPG or PNG — keep them reasonably
   sized, ~1600px wide max, compressed).
2. In `index.html`, update the matching `src=""` **and** the `data-full=""`
   (the lightbox uses `data-full` for the enlarged view), plus the `alt` text
   and `data-caption`.

Each placeholder's label tells you what it expects, e.g.
`REPLACE → gallery-1.jpg`. You can keep the `.svg` names or use new
filenames — just keep `src` and `data-full` pointing at the same file.

## Run locally

It's static, so just open `index.html`. For the fonts/lightbox to behave
exactly as on Pages, serve it over HTTP:

```bash
# from this folder
python -m http.server 8000     # then open http://localhost:8000
# or
npx serve .
```

## Deploy to GitHub Pages

This repo is **root-deploy ready** (all paths are relative; `.nojekyll`
included). Steps:

1. **Create the repo on GitHub.**
   - For a site at `https://USERNAME.github.io/` → name the repo exactly
     `USERNAME.github.io`.
   - For a project site at `https://USERNAME.github.io/REPO/` → name it
     anything (e.g. `cad-portfolio`).

2. **Push this folder:**
   ```bash
   git init
   git add -A
   git commit -m "Initial CAD portfolio"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO.git
   git push -u origin main
   ```

3. **Turn Pages on:** GitHub repo → **Settings** → **Pages** →
   *Build and deployment* → **Source: Deploy from a branch** →
   Branch: **main**, Folder: **/ (root)** → **Save**.

4. Wait ~1 minute, then visit your URL. Done.

> Already used these files in a fresh repo? Just run steps 2–4.
> Updating later? Edit, then `git add -A && git commit -m "..." && git push`.
