# Cloud Buddy — Claude Code Context

## Project Overview
Cloud Buddy is a Google Cloud learning feed built with React + TypeScript. It pulls live articles from the Dev.to public API (no API key required), filtered for GCP, Kubernetes, Terraform, BigQuery, and other cloud topics. The goal is to give cloud certification learners — specifically GCP ACE exam preppers — a curated, always-fresh reading feed.

**Tagline:** Cloud Buddy — Your AI bestie for your next cloud cert

---

## Tech Stack
- **Framework:** React 18
- **Language:** TypeScript
- **Bundler:** Vite 4
- **Styling:** Plain CSS (index.css) — no CSS framework
- **Data:** Dev.to public API (`https://dev.to/api/articles`)
- **Node version:** 18 (managed via nvm)
- **Package manager:** npm

---

## Project Structure
```
cloud-buddy/
├── public/
│   └── buddy-logo.png         # Cloud Buddy logo (white/cyan/coral retro script)
├── src/
│   ├── App.tsx                # Root component — filtering + search logic lives here
│   ├── main.tsx               # Entry point
│   ├── index.css              # All global styles — sky blue cloud theme
│   ├── components/
│   │   ├── Header.tsx         # Logo + refresh button
│   │   ├── StatCards.tsx      # Article count, avg read time, total reactions
│   │   ├── SearchBar.tsx      # Keyword search input
│   │   ├── FilterTags.tsx     # Topic filter buttons (GCP, Kubernetes, etc.)
│   │   └── ArticleCard.tsx    # Individual article card with cover, meta, tags
│   └── hooks/
│       └── useArticles.ts     # Data fetching — hits Dev.to API, dedupes, sorts
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
└── package.json
```

---

## Design System
- **Aesthetic:** Sky blue cloud theme — playful, bold, mobile-friendly
- **Background:** Sky blue gradient (`#87CEEB` → `#5BC8E0` → `#3AABBF`) with floating cloud animations that look like clouds
- **Cards:** White cloud-style cards with soft shadows
- **Accent colors:** Cyan (`#2DC6C6`) and coral (`#F28B82`) — pulled from the logo
- **Fonts:** Nunito (headings, bold/playful) + DM Sans (body, clean)
- **Logo:** Retro script — "Cloud" in white with coral shadow, "Buddy" in cyan. Sits on a white cloud bubble in the header.

---

## Data Layer
- **API:** `https://dev.to/api/articles?tag={tag}&per_page=15&top=1`
- **Tags fetched:** `googlecloud`, `gcp`, `kubernetes`
- **Deduplication:** Articles are deduped by `id` across tag fetches
- **Sorting:** By `public_reactions_count` descending
- **No backend:** All fetching happens client-side. No API key needed.

---

## Key Component Behaviors
- `useArticles.ts` — fetches on mount, exposes `{ articles, loading, error, refresh }`
- `App.tsx` — handles filtering by `activeTag` and `searchQuery`, passes filtered list to feed
- `FilterTags.tsx` — only shows tags that actually appear in fetched articles
- `ArticleCard.tsx` — clicking opens article in new tab via `href`
- `Header.tsx` — refresh button re-triggers `useArticles` fetch

---

## Dev Commands
```bash
npm run dev        # Start local dev server at http://localhost:5173 (use this for development)
npm run build      # Compile for production → outputs to /dist
npm run preview    # Preview the production build locally
```

---

## Planned Features (not yet built)
- [ ] Quiz mode — GCP ACE exam practice questions
- [ ] Bookmark articles to read later
- [ ] Reading history / progress tracking
- [ ] User accounts + auth
- [ ] Backend API layer with caching
- [ ] Dark/light mode toggle
- [ ] GCP exam topic categorization
- [ ] Mobile app (potentially Flutter)

---

## Important Notes
- **Do not use localStorage or sessionStorage** — not supported in this environment
- **No CSS framework** — all styling is in `src/index.css` using CSS custom properties
- **TypeScript strict mode is on** — no unused variables, no implicit any
- **All article data is read-only** — we consume the Dev.to API, never write to it
- **Keep components small and focused** — one responsibility per file
- When adding new components, place them in `src/components/`
- When adding new data logic, place it in `src/hooks/`
