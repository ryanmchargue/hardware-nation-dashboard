# 🚀 Hardware Nation Dashboard - API Setup Guide

This guide will help you connect your Hardware Nation dashboard to social media platforms for automated analytics data collection.

## 📋 Overview

The dashboard can automatically pull data from:
- ✅ **YouTube Data API v3** - Full analytics access
- ✅ **Instagram Basic Display API** - Limited but useful
- ⚠️ **TikTok Business API** - Limited access, requires business verification
- ✅ **Twitter/X API** - Good analytics (optional)

## 🔧 Setup Instructions

### 1. YouTube Data API v3 Setup

**Step 1: Create Google Cloud Project**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the YouTube Data API v3

**Step 2: Create API Key**
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy your API key

**Step 3: Get Your Channel ID**
1. Go to your YouTube channel
2. Your Channel ID is in the URL: `youtube.com/channel/CHANNEL_ID`
3. Or go to YouTube Studio > Settings > Channel > Advanced settings

**Step 4: Configure Environment Variables**
Create a `.env.local` file in your project root:
```env
NEXT_PUBLIC_YOUTUBE_API_KEY=your_api_key_here
NEXT_PUBLIC_YOUTUBE_CHANNEL_ID=your_channel_id_here
```

### 2. Instagram Basic Display API Setup

**Step 1: Create Facebook App**
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app
3. Add "Instagram Basic Display" product

**Step 2: Configure Instagram Basic Display**
1. In your app dashboard, go to "Instagram Basic Display"
2. Add Instagram Testers (your Instagram account)
3. Generate a User Access Token

**Step 3: Get User ID**
1. Use the Graph API Explorer to get your Instagram User ID
2. Make a GET request to: `https://graph.instagram.com/me?fields=id&access_token=YOUR_TOKEN`

**Step 4: Configure Environment Variables**
Add to your `.env.local`:
```env
NEXT_PUBLIC_INSTAGRAM_ACCESS_TOKEN=your_access_token_here
NEXT_PUBLIC_INSTAGRAM_USER_ID=your_user_id_here
```

### 3. TikTok Business API Setup (Optional)

**Note:** TikTok Business API has very limited access and requires business verification.

**Step 1: Apply for TikTok Business API**
1. Go to [TikTok for Business](https://business.tiktok.com/)
2. Apply for API access
3. Complete business verification

**Step 2: Configure (when approved)**
Add to your `.env.local`:
```env
NEXT_PUBLIC_TIKTOK_ACCESS_TOKEN=your_access_token_here
NEXT_PUBLIC_TIKTOK_OPEN_ID=your_open_id_here
```

## 🚀 Enable Automated Sync

### 1. Update API Configuration

Edit `lib/analytics/socialMediaAPIs.ts` and uncomment the API configuration:

```typescript
const analyticsManager = new SocialMediaAnalyticsManager({
  youtube: {
    apiKey: process.env.NEXT_PUBLIC_YOUTUBE_API_KEY || '',
    channelId: process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID || '',
  },
  instagram: {
    accessToken: process.env.NEXT_PUBLIC_INSTAGRAM_ACCESS_TOKEN || '',
    userId: process.env.NEXT_PUBLIC_INSTAGRAM_USER_ID || '',
  },
  // tiktok: {
  //   accessToken: process.env.NEXT_PUBLIC_TIKTOK_ACCESS_TOKEN || '',
  //   openId: process.env.NEXT_PUBLIC_TIKTOK_OPEN_ID || '',
  // },
});
```

### 2. Restart Development Server

```bash
npm run dev
```

### 3. Enable Sync in Dashboard

1. Go to the Analytics page
2. Click the "Settings" button in the Analytics Sync card
3. The system will automatically detect your configured APIs
4. Click "Enable Auto-Sync"

## 📊 What Data Gets Collected

### YouTube
- Subscriber count
- Total video views
- Video count
- Recent video performance (views, likes, comments)
- Channel statistics

### Instagram
- Follower count
- Media count
- Recent post performance (likes, comments)
- Post engagement rates

### TikTok (when available)
- Follower count
- Video count
- Likes count
- User information

## 🔄 Sync Schedule

- **Frequency**: Daily at 6 AM (configurable)
- **Data Retention**: 30 days of historical data
- **Manual Sync**: Available anytime via "Sync Now" button
- **Alerts**: Automatic notifications for:
  - Significant follower growth (>5%)
  - High engagement rates (>3%)
  - Performance milestones

## 🛠️ Troubleshooting

### Common Issues

**1. "API key not configured" error**
- Check your `.env.local` file exists
- Verify API keys are correct
- Restart the development server

**2. "Rate limit exceeded" error**
- APIs have daily limits
- Wait 24 hours or request quota increase
- Consider reducing sync frequency

**3. "Access token expired" error**
- Instagram tokens expire every 60 days
- Generate a new token in Facebook Developer Console
- Update your environment variables

**4. "Channel not found" error**
- Verify your YouTube Channel ID is correct
- Ensure the channel is public
- Check if the API key has proper permissions

### Debug Mode

Enable debug logging by adding to your `.env.local`:
```env
NEXT_PUBLIC_DEBUG_ANALYTICS=true
```

## 🔐 Security Notes

- Never commit your `.env.local` file to version control
- Use environment variables for all API keys
- Regularly rotate access tokens
- Monitor API usage in respective developer consoles

## 📈 Expected Results

Once configured, you'll see:
- Real-time follower counts
- Automated post performance tracking
- Engagement rate calculations
- Historical trend data
- Performance alerts
- Unified analytics dashboard

## 🆘 Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify API configurations
3. Test individual API endpoints
4. Check rate limits and quotas

The dashboard will gracefully handle API failures and continue working with available data.

---

**Ready to automate your social media analytics? Follow these steps and never manually enter data again!** 🚀
