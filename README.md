# JobHub — Bootstrap Multipage Site

A clean, responsive multi-page job board site built with **HTML + Bootstrap 5 + CSS**.

## Pages
- `index.html` — Home (hero, featured jobs, highlights)
- `jobs.html` — Jobs listing with client-side filters
- `browse.html` — Browse by category, companies, and tags
- `login.html` — Login form (demo localStorage)
- `signup.html` — Signup form (demo localStorage)

## Run locally
Open `index.html` in your browser (no build needed). Use a simple HTTP server if you face CORS issues:

```bash
# Python 3
python -m http.server 5173
# then visit http://localhost:5173
```

## Deploy to GitHub Pages
1. Create a new repository (e.g., `jobhub-bootstrap`).
2. Push the contents of this folder to the repo.
3. In GitHub: **Settings → Pages → Build and deployment**: Source = `Deploy from a branch`, Branch = `main` (root).
4. After a minute, your site will be live at `https://<your-username>.github.io/jobhub-bootstrap/`.

## Deploy to Netlify (optional)
- Drag-and-drop this folder into Netlify.
- Or connect your GitHub repo and choose this project (no build command, publish directory: `/`).

## Customize
- Edit `assets/css/styles.css` for theme tweaks.
- Add/remove job cards in `jobs.html` (each `.job` card uses data-* attributes for filtering).
- Replace images/logos with your own under `assets/img` or via external URLs.
