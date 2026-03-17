# 🚀 DevJobs — Job Listings with Filtering

Next.js 14 + Zustand se banaya gaya full-stack job listing app.

---

## ▶️ Chalane ka tarika (3 steps)

```bash
# Step 1 — folder mein jao
cd job-listings-app

# Step 2 — packages install karo
npm install

# Step 3 — dev server chalao
npm run dev
```

Phir browser mein kholo: **http://localhost:3000**

---

## 🗂️ Project Structure

```
job-listings-app/
├── app/
│   ├── api/jobs/route.ts       → GET /api/jobs  (API Route)
│   ├── jobs/[id]/page.tsx      → Job detail page (SSG)
│   ├── globals.css             → Poora CSS design system
│   ├── layout.tsx              → Root layout
│   └── page.tsx                → Homepage (Server Component)
├── components/
│   ├── FilterBar.tsx           → Active filters + Clear button
│   ├── Header.tsx              → Logo + Dark/Light toggle
│   ├── JobCard.tsx             → Single job card
│   ├── JobList.tsx             → Filtered list (Client Component)
│   └── ThemeProvider.tsx       → Theme apply karta hai
├── data/jobs.ts                → 10 mock job listings
├── store/filterStore.ts        → Zustand: filters + theme store
└── package.json
```

---

## ✅ Features

| Feature | Done |
|---|---|
| File-based routing (App Router) | ✅ |
| API route `/api/jobs` | ✅ |
| SSR homepage | ✅ |
| SSG job detail pages `/jobs/:id` | ✅ |
| Zustand filter store | ✅ |
| Tag click se filter add | ✅ |
| Filter remove (X button) | ✅ |
| Clear All button | ✅ |
| Filters localStorage mein save | ✅ |
| Dark / Light mode toggle | ✅ |
| Theme bhi localStorage mein save | ✅ |
| Fully responsive (mobile + desktop) | ✅ |
| Staggered card animations | ✅ |

---

## 🚀 Vercel par Deploy karna

```bash
# Option 1: CLI se
npm i -g vercel
vercel

# Option 2: GitHub se
# 1. GitHub par push karo
# 2. vercel.com → New Project → repo import karo
# 3. Deploy dabao ✅
```
