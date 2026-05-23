# Selah Lane — Vercel Deployment Guide

## Quick Deploy (Recommended)

### Option A: Vercel CLI
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Install project dependencies
pnpm install

# 3. Deploy
vercel --prod
```

Vercel will auto-detect the `vercel.json` config and build correctly.

### Option B: Vercel Dashboard (GitHub)
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Vercel will auto-read `vercel.json` — no manual config needed
4. Click **Deploy**

### Option C: Vercel Dashboard (Manual Upload)
1. Go to [vercel.com](https://vercel.com) → New Project → "Deploy without Git"
2. Drag and drop this entire folder (excluding `node_modules/`)
3. Click **Deploy**

---

## Custom Domain (tish.quoratorium.com)
After deploying to Vercel:
1. Go to your Vercel project → **Settings → Domains**
2. Add `tish.quoratorium.com`
3. Update your Cloudflare CNAME to point `tish` → `<your-vercel-project>.vercel.app`
   (Remove the old CNAME pointing to `selahlane-ihyq3b82.manus.space`)

---

## Build Details
- **Framework:** React 19 + Vite 7 + Tailwind CSS 4
- **Build command:** `pnpm vite build --config vite.config.vercel.ts`
- **Output directory:** `dist/public`
- **Node version:** 18+ recommended

## Environment Variables
No environment variables are required for the static build. All data is mock/localStorage-based.

## PWA Notes
The app is a full PWA with:
- `/manifest.json` — web app manifest
- `/sw.js` — service worker for offline caching
- `/icons/` — all icon sizes (16px–512px) for iOS and Android home screen install

## What's Included
- Home (Sanctuary) — daily verse, 1-minute devotionals, pastor feed
- Bible — NIV reader with Philippians 4, Psalm 23, Psalm 46
- Prayer Journal — categorized prayers with localStorage persistence
- Listen — worship music player with 5 real audio tracks (Pixabay CDN)
- Community — pastor video feed (YouTube embeds) + prayer wall
