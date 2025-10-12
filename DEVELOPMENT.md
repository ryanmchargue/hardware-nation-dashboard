# Development Guide

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Project Structure

```
hardware-nation-dashboard/
├── app/                          # Next.js 15 App Router
│   ├── page.tsx                 # Dashboard home
│   ├── journal/page.tsx         # Daily Journal
│   ├── tracker/page.tsx         # Content Tracker
│   ├── analytics/page.tsx       # Analytics
│   ├── library/page.tsx         # Reference Library
│   ├── layout.tsx               # Root layout with metadata
│   ├── globals.css              # Global styles + design tokens
│   └── not-found.tsx            # 404 page
│
├── components/
│   ├── Navigation.tsx           # Sidebar navigation
│   ├── SampleDataLoader.tsx    # Sample data prompt
│   └── ui/                      # Reusable UI components
│       ├── Button.tsx           # Animated button with variants
│       ├── Card.tsx             # Glowing card component
│       ├── Input.tsx            # Form inputs & textareas
│       └── Modal.tsx            # Animated modal
│
├── hooks/
│   └── useLocalStorage.ts       # localStorage hook with SSR safety
│
├── lib/
│   ├── storage.ts               # Storage utilities & keys
│   └── sampleData.ts            # Sample data for demo
│
└── types/
    └── index.ts                 # TypeScript type definitions
```

## Key Features

### 1. Daily Journal (`/journal`)
- Create, read, update, and delete journal entries
- Auto-sorted by date (descending)
- Fields: Date, Output, Team Thoughts, Vision, Next Steps

### 2. Content Tracker (`/tracker`)
- Kanban-style board with 5 columns
- Track content from idea → posted
- Platform-specific tracking (TikTok, Instagram, YouTube)
- Metrics: views, likes, comments, completion rate

### 3. Analytics Dashboard (`/analytics`)
- Real-time metrics visualization using Recharts
- Platform performance comparison
- Top performers leaderboard
- Engagement rate calculations

### 4. Reference Library (`/library`)
- Curated video gallery
- Filter by platform, search by creator/product
- Track inspiration sources

## Data Persistence

Currently using **localStorage** for Phase 1:

```typescript
// Storage keys
STORAGE_KEYS = {
  JOURNAL_ENTRIES: 'hn_journal_entries',
  CONTENT_ITEMS: 'hn_content_items',
  REFERENCE_VIDEOS: 'hn_reference_videos',
  ANALYTICS_DATA: 'hn_analytics_data',
}
```

Data persists in the browser. Clear localStorage to reset:
```javascript
localStorage.clear()
```

## Design System

### Colors
```css
--color-carbon: #0B0B0B;        /* Primary background */
--color-onyx: #121212;           /* Cards & surfaces */
--color-hn-blue: #00B4FF;        /* Primary accent */
--color-hn-orange: #FF8C42;      /* Secondary accent */
```

### Component Variants

**Button**
```tsx
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
```

**Card**
```tsx
<Card glow>...</Card>           // With blue glow effect
<Card>...</Card>                // Standard card
```

## Adding New Features

### Creating a New Page

1. Create file in `app/[route]/page.tsx`
2. Add route to navigation in `components/Navigation.tsx`
3. Use existing UI components from `components/ui/`

Example:
```tsx
'use client';

import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/Card';

export default function NewPage() {
  return (
    <div className="flex min-h-screen">
      <Navigation />
      <main className="ml-64 flex-1 p-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          New Feature
        </h1>
        <Card glow>
          {/* Your content */}
        </Card>
      </main>
    </div>
  );
}
```

### Creating a New Component

1. Add to `components/` or `components/ui/`
2. Follow existing patterns (TypeScript, Framer Motion)
3. Use design tokens from `globals.css`

## Environment Setup

### Required
- Node.js 18+ (preferably 20+)
- npm or yarn

### Recommended VS Code Extensions
- ESLint
- Tailwind CSS IntelliSense
- TypeScript and JavaScript Language Features

## Build & Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
vercel
```

The project is optimized for Vercel deployment with zero configuration needed.

## Troubleshooting

### Issue: No data showing
**Solution**: Click "Load Sample Data" on the dashboard, or manually add entries through the forms.

### Issue: Styles not updating
**Solution**: 
1. Clear `.next` folder: `rm -rf .next`
2. Restart dev server: `npm run dev`

### Issue: TypeScript errors
**Solution**: Check `types/index.ts` for proper type definitions

### Issue: localStorage not persisting
**Solution**: Check browser privacy settings, ensure localStorage is enabled

## Performance

- **Lighthouse Score**: Optimized for 90+ performance
- **Bundle Size**: Minimal dependencies
- **SSR**: Client-side rendering for localStorage compatibility
- **Images**: Using Next.js Image optimization (add when needed)

## Code Style

- **TypeScript**: Strict mode enabled
- **Component Pattern**: Functional components with hooks
- **Naming**: 
  - Components: PascalCase
  - Files: PascalCase for components, camelCase for utilities
  - Props: camelCase

## Phase 2 Roadmap

1. **Backend Integration**
   - Supabase or PostgreSQL
   - Notion API sync
   - Social media APIs (TikTok, Instagram, YouTube)

2. **Authentication**
   - NextAuth.js
   - Team member access control

3. **Advanced Features**
   - Weekly digest generation
   - Real-time collaboration
   - Export to PDF

4. **Analytics Enhancement**
   - Trend prediction
   - A/B testing results
   - Historical data charts

## Contributing

This is an internal Hardware Nation tool. For questions or suggestions:
- **Project Lead**: Ryan McHargue
- **Team**: Ritwik, Nij, Gabe

---

**Happy Building! 🚀**

