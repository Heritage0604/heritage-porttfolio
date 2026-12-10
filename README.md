# Heritage Adegbite — Portfolio (v2)

A fast, Apple-style rebuild of the portfolio. The page itself is ~60 KB gzipped; the 3D computer (three.js + a 1 MB compressed model, down from 16 MB) loads in the background after the page appears and pauses when scrolled out of view.

## Run locally
```bash
npm install
npm run dev
```

## Update content
Everything you'd want to change (projects, experience, skills, links) is in **`src/data.js`**.
To update your CV, replace **`public/Heritage_Adegbite_CV.pdf`** with the new file (keep the same name).

## Deploy
**Vercel:** import this repo at vercel.com/new. It detects Vite automatically (build `npm run build`, output `dist`). Every push to `main` redeploys.

**Netlify:** `npm run build` outputs to `dist/`. On Vercel or Netlify, just push this repo: build command `npm run build`, output folder `dist`.
