# ☁️ Cloud Buddy

> Your AI bestie for cloud learning, developer productivity, and infrastructure education.

Cloud Buddy is an AI-powered cloud learning and developer productivity platform designed to simplify the journey into cloud engineering, DevOps, and modern infrastructure. Built with React, TypeScript, and Vite, the platform aggregates real-time technical content and transforms scattered learning resources into a centralized, approachable experience for engineers, students, and aspiring cloud professionals. From certification prep to infrastructure concepts, tooling insights, and curated developer resources, Cloud Buddy aims to become the “AI bestie” for navigating the evolving cloud ecosystem.

## Features

- 📡 Live article feed from Dev.to (no API key needed)
- 🔍 Search across titles and descriptions
- 🏷️ Filter by topic tag (GCP, Kubernetes, Terraform, BigQuery, etc.)
- 📊 Stats dashboard (article count, avg read time, total reactions)
- 🔄 One-click refresh
- 📱 Responsive design

## Tech Stack

- React 18
- TypeScript
- Vite
- Dev.to public API

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Deploying

This app is a static frontend — deploy instantly on [Vercel](https://vercel.com) or [Netlify](https://netlify.com) by connecting your GitHub repo. No backend or environment variables required.

## Project Structure

```
src/
├── App.tsx                  # Root component, filtering logic
├── index.css                # Global styles
├── main.tsx                 # Entry point
├── hooks/
│   └── useArticles.ts       # Data fetching hook
└── components/
    ├── Header.tsx           # Logo + refresh button
    ├── StatCards.tsx        # Metrics dashboard
    ├── SearchBar.tsx        # Search input
    ├── FilterTags.tsx       # Topic filter buttons
    └── ArticleCard.tsx      # Individual article card
```

## Future Ideas

- [ ] Bookmark articles to read later
- [ ] Dark/light mode toggle
- [ ] GCP exam topic categorization
- [ ] User accounts + reading history

---

Built by [Taneya Boyde](https://linkedin.com/in/taneyaboyde) · [@taneyaboyde](https://github.com/taneyaboyde)
