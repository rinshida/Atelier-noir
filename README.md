# Atelier Noir

Architecture studio website (placeholder name). React + Vite + Tailwind + GSAP + Lenis + Three.js on the frontend, Node + Express + MongoDB on the backend.

## Run locally
Needs Node.js 18+ and MongoDB (local, or a free MongoDB Atlas cluster).
```bash
npm run install:all                       # installs root, frontend and backend packages
cp backend/.env.example backend/.env      # Windows: copy backend\.env.example backend\.env ; then set MONGODB_URI
npm run seed                              # adds the dummy projects (safe to repeat)
npm run dev                               # backend on 5000, frontend on http://localhost:5173
```

## How it is organised
| Folder | What is in it |
|---|---|
| `frontend/src/sections`, `pages`, `components` | Home sections, the five pages, reusable pieces |
| `frontend/src/animations`, `store`, `hooks` | Lenis and GSAP setup, the construction timeline, shared scroll progress |
| `frontend/src/three` | 3D scene (loads `assets/models/building.glb`, or a placeholder) |
| `frontend/src/data` | All content: site details, services, team, clients, SEO text. Edit here |
| `backend` | API: `models`, `routes`, `controllers`, `middleware`, `validators`, `seed` |
| `tools` | `generate_building_glb.py` builds the 3D model |
| `docs` | `API.md`, `3D_GUIDE.md`, `FRAMES_GUIDE.md`, `IMAGE_GUIDE.md` |

## The homepage hero (3 options, chosen automatically)
1. **Your video frames** in `frontend/src/assets/frames/` (see `docs/FRAMES_GUIDE.md`)
2. otherwise the **3D model** (desktop with WebGL; see `docs/3D_GUIDE.md`)
3. otherwise a **2D line drawing** (phones, no WebGL, or if 3D fails)
With "reduce motion" enabled in the visitor's system, the hero is static.

## Before you publish: checklist
- [ ] Search the project for `TODO` and replace every placeholder (`frontend/src/data/*`, `backend/seed/projects.js`, page text).
- [ ] Real studio name, contact details and social links (`data/site.js`); real team and client names, or remove those sections.
- [ ] Real project text and images (`docs/IMAGE_GUIDE.md`); add `public/og-image.jpg` (1200x630) for link previews.
- [ ] Set `VITE_SITE_URL` (your domain) and `VITE_API_URL` (your deployed API), see below.
- [ ] Check the terms of whatever tool made your video or 3D model, and say so if footage is AI-generated.
- [ ] Test on a real phone, with the keyboard only (Tab, Enter, Esc), and run Lighthouse in Chrome DevTools.

## Deploy
Order matters: database, then backend, then frontend, then connect them.
1. **Database: MongoDB Atlas** (free tier). Create a cluster and a database user, and under Network Access allow your host (0.0.0.0/0 is the simple option). Copy the connection string.
2. **Seed the production database once**, from your computer: put the Atlas string in `backend/.env` as `MONGODB_URI`, then run `npm run seed`.
3. **Backend: Render or Railway.** New web service from your GitHub repo, root directory `backend`, build command `npm install`, start command `npm start`.
   Environment variables: `MONGODB_URI` (Atlas string), `CLIENT_ORIGIN` (your frontend address, set in step 5), `TRUST_PROXY=true`. Note the API address it gives you.
   (Free tiers can sleep when idle, so the first request after a pause can take about 30 seconds.)
4. **Frontend: Vercel or Netlify.** Import the same repo, root directory `frontend`, build command `npm run build`, output directory `dist`.
   Environment variables: `VITE_API_URL` = the API address from step 3 (no trailing slash), `VITE_SITE_URL` = your final public address.
5. Set `CLIENT_ORIGIN` on the backend to the frontend address and redeploy the backend. Add your custom domain in the frontend host's settings (HTTPS is automatic).
6. Open the live site, send a test contact message, and check it appears in Atlas (Browse Collections, `messages`).

## SEO notes
`npm run build` also runs `scripts/generate-seo.mjs`: it writes one HTML file per page with its own title, description, canonical link and social-preview tags, plus `sitemap.xml` and `robots.txt`.
The page content itself is still drawn in the browser (Google can read this; some other crawlers cannot). Full content snapshots need a headless browser, which does not work well with the 3D hero, so I left them out.
Add your site to Google Search Console and submit the sitemap. Rankings depend on competition, content and links; no site can be promised a position.
