# 빅테크 삼국지: AI 연의 (BigTech ROTK — AI Romance)

IT BigTech PM strategy simulator (React + Vite + TypeScript). Desktop Electron builds are optional; the web build deploys to Vercel.

## Web (Vercel)

```bash
npm install
npm run build
npm run preview
```

Heavy local assets (`public/audio/`, `public/art/roster/` ~3GB) are **not** in git — they exceed GitHub/Vercel limits. The web build uses portrait fallbacks; BGM is skipped if files are missing. Generate locally with:

```bash
npm run generate:assets
```

## Desktop

```bash
npm run dist:portable
```

## Stack

React 19 · Vite 6 · Zustand · Tailwind · Electron (optional packaging)
