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

## Contact form (EmailJS)
The form uses the EmailJS service, template and public key from your old site.
In your EmailJS template, use these variables: `{{from_name}}`, `{{from_email}}`, `{{reply_to}}`, `{{message}}`.
Set the template's "Reply To" field to `{{reply_to}}` so you can answer people directly from your inbox.
To use different keys, create a `.env` file:
```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```
If the form ever fails, visitors are shown your email address to write to directly.

## Deploy
**Vercel:** import this repo at vercel.com/new. It detects Vite automatically (build `npm run build`, output `dist`). Every push to `main` redeploys.

**Netlify:** `npm run build` outputs to `dist/`. On Vercel or Netlify, just push this repo: build command `npm run build`, output folder `dist`.
