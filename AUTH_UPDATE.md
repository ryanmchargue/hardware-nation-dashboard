# 🔐 Authentication Update

## What's New

Your HN-Content Hub now includes **authentication and permissions**!

### Changes Made:

1. **✅ Admin Access** - Only `ryan.mchargue@fragile.co` can edit/add/delete content
2. **✅ Team Access** - Others can view with password: `Fragilestrong`
3. **✅ Progress Tracking** - Replaced "Assigned To" with progress notes (e.g., "Waiting for shipment of lighting", "Received Nothing Phone")
4. **✅ Permission Indicators** - Lock icons show when you're in view-only mode

---

## How to Access

### First Time Setup

Your browser will show a login screen on first visit.

**Option 1: Admin (Full Edit Access)**
- Choose "Admin Access"
- Enter email: `ryan.mchargue@fragile.co`
- You'll have full permissions to create, edit, and delete

**Option 2: Team Member (View Only)**
- Choose "Team Access"
- Enter password: `Fragilestrong`
- You can view all content but cannot make changes

---

## Testing the New Features

### To Test Immediately:

**Clear your browser's localStorage:**

1. Open Chrome DevTools (Cmd + Option + I)
2. Go to "Application" tab
3. Expand "Local Storage" in left sidebar
4. Click on `http://localhost:3000`
5. Click "Clear All" button
6. Refresh the page (Cmd + R)

**Or run this in the browser console:**
```javascript
localStorage.clear();
location.reload();
```

---

## What You'll See

### As Admin (ryan.mchargue@fragile.co):
- ✏️ Full Access badge in sidebar
- All "Add" buttons work
- Edit/Delete buttons visible on all items
- Can change content status
- Can add journal entries, content, references

### As Team Member (password: Fragilestrong):
- 👁️ View Only badge in sidebar
- Lock icons on all "Add" buttons
- Edit/Delete buttons hidden
- Status dropdowns disabled
- Alert messages when trying to edit

---

## Progress Notes Examples

Instead of assigning to people, track where each video is at:

✅ **Good Examples:**
- "Waiting for shipment of lighting equipment"
- "Received Nothing Phone 3, ready to film"
- "Script approved by team, scheduling shoot"
- "Color grading in final stages"
- "Posted 2 days ago, strong engagement"
- "B-roll footage complete, waiting for voiceover"

❌ **Old Way:**
- "Assigned to Ryan"
- "Nij's project"

---

## Navigation Changes

**New in Sidebar:**
- Shows your login status
- "Sign Out" button at bottom
- Access level indicator (Full Access / View Only)

---

## Security Notes

⚠️ **Phase 1 (Current):** 
- Authentication stored in browser localStorage
- Simple password for demo/trial period
- Fine for internal team use

🔒 **Phase 2 (Future):**
- Will add proper NextAuth.js
- Database-backed sessions
- More secure password handling
- Team member management

---

## Troubleshooting

### Can't log in?
- Make sure you're using the exact email: `ryan.mchargue@fragile.co`
- Team password is case-sensitive: `Fragilestrong`

### Stuck on login screen?
- Clear localStorage (see instructions above)
- Hard refresh: Cmd + Shift + R

### Getting "permission denied" messages?
- You're logged in as a viewer
- Only admin can edit content
- Click "Sign Out" and log in as admin

### Want to test both modes?
1. Log in as admin, test editing
2. Click "Sign Out" in sidebar
3. Log in with team password
4. Try clicking buttons - you'll see permission alerts

---

## Summary

**Admin Email:** `ryan.mchargue@fragile.co` (Full editing access)  
**Team Password:** `Fragilestrong` (View-only access)  
**Change:** Progress notes instead of team assignments  
**To Reset:** Clear localStorage and refresh

Enjoy the new permission system! 🎉

