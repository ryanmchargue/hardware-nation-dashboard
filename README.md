# HN-Content Hub

**Internal Content Operations Dashboard for Hardware Nation**

Built by Ryan McHargue during trial period at Fragile.

## ⚠️ **CRITICAL: API COMPLIANCE REQUIREMENTS**

**ALL DEVELOPERS MUST READ BEFORE MAKING CHANGES:**

- 📋 **[API_COMPLIANCE_GUIDE.md](./API_COMPLIANCE_GUIDE.md)** - MANDATORY reading
- 🛡️ **NO SCRAPING** - Only official APIs allowed
- ⏱️ **RATE LIMITS ARE SACRED** - Never bypass platform limits
- 📊 **PUBLIC DATA ONLY** - No personal information collection

**VIOLATING THESE RULES CAN RESULT IN:**
- Platform API access revocation
- Legal action from platforms  
- Damage to Hardware Nation's reputation

**READ THE COMPLIANCE GUIDE BEFORE TOUCHING ANY API CODE!**

---

## 🎯 Overview

HN-Content Hub is a centralized internal tool for managing Hardware Nation's short-form content ecosystem. It provides a cinematic, dark-themed interface for tracking daily operations, content pipeline, analytics, and creative inspiration.

## ✨ Features

### 📔 Daily Journal
- Document daily content operations and creative decisions
- Track output summaries, team thoughts, and experimental ideas
- Plan next steps and maintain creative momentum
- Full CRUD (Create, Read, Update, Delete) functionality

### 📊 Content Tracker
- Kanban-style board for managing content pipeline
- Track content from idea → scripted → filmed → editing → posted
- Multi-platform support (TikTok, Instagram, YouTube)
- Assign team members and track progress
- Metrics tracking for each piece of content

### 📈 Analytics Dashboard
- Real-time performance metrics across all platforms
- Visual charts showing platform performance and distribution
- Top performing content leaderboard
- Engagement rate calculations and completion tracking
- Platform-specific breakdowns

### 📚 Reference Library
- Curated gallery of inspirational short-form videos
- Filter by platform, creator, or product
- Track metrics and upload dates
- Add personal notes on what makes content inspiring

## 🎨 Design System

### Color Palette
- **Carbon Black**: `#0B0B0B` (Primary background)
- **Onyx**: `#121212` (Secondary surfaces)
- **HN Blue**: `#00B4FF` (Primary accent, glow effects)
- **Orange Accent**: `#FF8C42` (Secondary highlights)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)

### Visual Features
- Ambient blue glow effects on interactive elements
- Soft shadows and rounded corners (2xl radius)
- Smooth transitions and micro-interactions
- Dark theme optimized for long sessions

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS (v4 CSS-native config)
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Data Persistence**: localStorage (Phase 1)

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

The application uses localStorage for data persistence in Phase 1, so all data is stored locally in your browser.

## 📁 Project Structure

```
hardware-nation-dashboard/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Main dashboard
│   ├── journal/             # Daily Journal module
│   ├── tracker/             # Content Tracker module
│   ├── analytics/           # Analytics dashboard
│   ├── library/             # Reference Library
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles & design tokens
├── components/              # Reusable components
│   ├── Navigation.tsx       # Sidebar navigation
│   └── ui/                  # UI component library
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       └── Modal.tsx
├── hooks/                   # Custom React hooks
│   └── useLocalStorage.ts   # localStorage hook
├── lib/                     # Utility functions
│   └── storage.ts           # Storage utilities
└── types/                   # TypeScript type definitions
    └── index.ts             # Shared types
```

## 🎯 Phase 1 Deliverables (Current)

✅ Fully functional dark UI with Hardware Nation aesthetic  
✅ Manual data entry for all modules  
✅ Daily Journal with add/edit/delete functionality  
✅ Content Tracker Kanban board  
✅ Analytics dashboard with charts  
✅ Reference Library with filtering  
✅ localStorage persistence  
✅ Responsive navigation and layouts  
✅ Smooth animations and transitions  

## 🔮 Phase 2 Roadmap (Post-Trial)

- [ ] Notion API integration for data sync
- [ ] TikTok / Instagram Graph API integration
- [ ] Automated weekly digest generation
- [ ] Team collaboration features
- [ ] Export reports as PDF
- [ ] Real-time notifications
- [ ] Deploy to Vercel with authentication

## 📊 Data Models

### Journal Entry
```typescript
{
  id: string
  date: string
  output: string
  teamThoughts: string
  vision: string
  nextSteps: string
  createdAt: string
}
```

### Content Item
```typescript
{
  id: string
  platform: 'TikTok' | 'Instagram' | 'YouTube'
  productName: string
  status: 'idea' | 'scripted' | 'filmed' | 'editing' | 'posted'
  assignedTo: string
  metrics: {
    views: number
    likes: number
    comments: number
    completionRate: number
  }
  postUrl?: string
  createdAt: string
}
```

### Reference Video
```typescript
{
  id: string
  thumbnailUrl: string
  creator: string
  handle: string
  productTopic: string
  platform: 'TikTok' | 'Instagram' | 'YouTube'
  views: number
  likes: number
  uploadedDate: string
  notes?: string
}
```

## 🎨 Design Philosophy

The HN-Content Hub embodies the same craftsmanship and precision that Hardware Nation represents publicly. Every interaction is intentional, every animation purposeful, and every color choice deliberate.

The interface mirrors the aesthetic of fragile.co and Hardware Nation's brand identity—cinematic, minimal, and tech-forward with ambient LED-inspired glow effects.

## 👥 Team

- **Hardware Nation**: Ritwik, Nij, Gabe
- **Built by**: Ryan McHargue (Marketing Lead, Trial Period)

## 📝 License

Internal tool for Hardware Nation. Not for public distribution.

---

**Built with ❤️ for Hardware Nation**
