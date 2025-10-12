# 🚀 Quick Start Guide

Get HN-Content Hub running in under 2 minutes.

## Prerequisites
- Node.js 18+ installed ([download](https://nodejs.org))
- A modern web browser

## Installation

```bash
# 1. Navigate to project directory
cd hardware-nation-dashboard

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

## Access the Dashboard

Open your browser and go to:
```
http://localhost:3000
```

## First Steps

### 1. Load Sample Data (Recommended)
When you first open the dashboard, you'll see a popup in the bottom-right corner:

- Click **"Load Data"** to populate the dashboard with example content
- Or click **"Skip"** to start with a blank slate

### 2. Explore the Modules

#### 📔 Daily Journal (`/journal`)
- Document your daily content operations
- Click **"+ New Entry"** to create your first journal entry
- Edit or delete entries with the action buttons

#### 📊 Content Tracker (`/tracker`)
- Manage your content pipeline with a Kanban board
- Click **"+ Add Content"** to track a new video project
- Drag and drop between columns (Idea → Scripted → Filmed → Editing → Posted)

#### 📈 Analytics (`/analytics`)
- View performance metrics and engagement data
- Charts automatically populate based on posted content
- Track top performers and platform distribution

#### 📚 Reference Library (`/library`)
- Curate inspirational videos for reference
- Click **"+ Add Reference"** to save a video
- Filter by platform or search by creator

### 3. Customize Your Data

All forms support:
- **Platform selection**: TikTok, Instagram, YouTube
- **Metrics tracking**: Views, likes, comments, completion rate
- **Team assignments**: Ryan, Ritwik, Nij, Gabe (or add your own)
- **Notes and descriptions**: Document your creative process

## Data Persistence

Your data is automatically saved to **localStorage** in your browser.

⚠️ **Important**: Data is browser-specific and will be lost if you:
- Clear browser cache
- Switch browsers
- Use incognito mode

## Keyboard Shortcuts

- `Esc` - Close open modals
- `Cmd/Ctrl + Click` - Open links in new tab

## Common Tasks

### Add a Journal Entry
1. Go to Daily Journal
2. Click "New Entry"
3. Fill in date and all sections
4. Click "Create Entry"

### Track New Content
1. Go to Content Tracker
2. Click "Add Content"
3. Enter product name and details
4. Select platform and status
5. Assign to team member
6. Click "Add Content"

### Update Content Status
1. Go to Content Tracker
2. Find your content card
3. Use the dropdown at the bottom to change status
4. Status automatically saves

### View Analytics
1. Post some content (mark status as "Posted" with metrics)
2. Go to Analytics
3. View charts and performance data

## Troubleshooting

### No data showing?
- Click "Load Sample Data" from the dashboard
- Or manually add entries through the forms

### Page not loading?
- Check that dev server is running (`npm run dev`)
- Verify you're on `http://localhost:3000`
- Check console for errors (F12)

### Styles look broken?
- Clear browser cache (Cmd/Ctrl + Shift + R)
- Restart dev server

## Project Structure (Quick Reference)

```
📁 app/
  ├── page.tsx          → Dashboard Home
  ├── journal/          → Daily Journal
  ├── tracker/          → Content Tracker
  ├── analytics/        → Analytics
  └── library/          → Reference Library

📁 components/
  ├── Navigation.tsx    → Sidebar
  └── ui/               → Reusable components

📁 types/
  └── index.ts          → Data models
```

## Next Steps

1. **Customize** - Modify colors, add team members, adjust metrics
2. **Extend** - Add new features or modules
3. **Deploy** - Follow `DEPLOYMENT.md` to go live
4. **Phase 2** - Plan API integrations and database migration

## Getting Help

- **Documentation**: See `README.md` for full details
- **Development**: See `DEVELOPMENT.md` for technical guide
- **Deployment**: See `DEPLOYMENT.md` for hosting options

## Key Features at a Glance

✅ Dark, cinematic UI with blue glow effects  
✅ 4 main modules (Journal, Tracker, Analytics, Library)  
✅ Real-time data persistence with localStorage  
✅ Responsive Kanban board  
✅ Interactive charts and metrics  
✅ Smooth animations and transitions  
✅ Sample data for quick demo  

---

**Version**: 0.1.0 (Phase 1)  
**Built for**: Hardware Nation  
**Built by**: Ryan McHargue

**Enjoy building! 🚀**

