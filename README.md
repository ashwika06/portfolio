# Ashwika G — Portfolio

A "Liquid Light" personal portfolio built with React, Tailwind CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs a production build to `dist/`.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Import the repo at vercel.com/new.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist` (Vercel detects these automatically).
4. Deploy.

## Notes

- To wire up the **Resume** button, drop your PDF in `public/` as `Ashwika_G_Resume.pdf` (referenced in `src/components/Hero.jsx`).
- The custom cursor auto-disables on touch devices and small screens.
- Aurora colors, glass tone, and timeline tags are defined in `tailwind.config.js` and `src/index.css` — tweak the palette there.
