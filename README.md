# REACH-15 — J6 Cobot Extension Boom

Static marketing site for the REACH-15, a 15-foot J6 extension boom for six-axis cobots. Plain HTML/CSS/JS, no build step.

## Structure

```
index.html        Single-page site
css/style.css      Design system + layout
js/main.js         Scroll-triggered diagram animation + form handler
images/hero.jpg     Hero photo (replace with your own product photo if desired)
```

## Run locally

Just open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8000
```

## Deploy to Netlify

**Option A — drag and drop**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the whole project folder in

**Option B — via GitHub**
1. Push this folder to a new GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit — REACH-15 site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/reach-15-site.git
   git push -u origin main
   ```
2. In Netlify: **Add new site → Import an existing project → GitHub** → pick the repo
3. Build command: leave blank. Publish directory: `.` (repo root)
4. Deploy

## Before going live

- **Contact form**: the quote form at `#quote` is a static demo (`js/main.js` just shows a message). Wire it to [Netlify Forms](https://docs.netlify.com/manage/forms/setup/) by adding `data-netlify="true"` and a hidden `form-name` field to the `<form>` tag, or point it at Formspree / your CRM.
- **Legal**: the site includes a placeholder disclaimer ("Not affiliated with FANUC Corporation") since the hero photo shows FANUC hardware — update this to match your actual product/company relationship.
- **Specs**: all numbers (payload, repeatability, IP rating, etc.) are placeholder engineering figures — replace with your real tested specifications before publishing.
- **Case study art**: the five field-sheet diagrams are original schematic SVGs, not photos of real installations — swap in real project photography as it becomes available.
