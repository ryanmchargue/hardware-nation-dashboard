# 🎥 YouTube API Setup for Hardware Nation

## Quick Setup Guide

Follow these steps to connect your Hardware Nation YouTube channel to the dashboard:

### 1. Get YouTube Data API Key

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/
   - Sign in with your Google account

2. **Create or Select Project**
   - Create a new project or select existing one
   - Name it "Hardware Nation Dashboard"

3. **Enable YouTube Data API v3**
   - Go to "APIs & Services" → "Library"
   - Search for "YouTube Data API v3"
   - Click "Enable"

4. **Create API Key**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "API Key"
   - Copy the generated API key

### 2. Configure Environment Variables

1. **Create `.env.local` file** in your project root:
```bash
NEXT_PUBLIC_YOUTUBE_API_KEY=your_api_key_here
```

2. **Replace `your_api_key_here`** with your actual API key

### 3. Restart Development Server

```bash
npm run dev
```

## What You'll Get

Once set up, your dashboard will automatically pull:

### Channel Statistics
- **Subscriber Count**: Real-time subscriber numbers
- **Total Views**: All-time channel views
- **Video Count**: Total videos uploaded
- **Last Updated**: Timestamp of last sync

### Video Analytics
- **Recent Videos**: Latest 10 videos from your channel
- **View Counts**: Individual video performance
- **Like/Comment Counts**: Engagement metrics
- **Upload Dates**: Video publishing timeline

## Channel Details

- **Channel**: https://www.youtube.com/@hardware.nation
- **Username**: hardware.nation
- **API Endpoint**: Uses `forUsername` parameter for reliable access

## API Limits

- **Daily Quota**: 10,000 units (plenty for dashboard use)
- **Rate Limits**: 100 requests per 100 seconds
- **Data Freshness**: Updates every 4 hours automatically

## Troubleshooting

### Common Issues

1. **"Channel not found"**
   - Verify username is exactly "hardware.nation"
   - Check API key has YouTube Data API v3 enabled

2. **"API key not valid"**
   - Ensure API key is correctly set in `.env.local`
   - Restart development server after adding key

3. **"Quota exceeded"**
   - Check Google Cloud Console for quota usage
   - Consider upgrading quota if needed

### Testing API Connection

You can test your API key manually:

```bash
curl "https://www.googleapis.com/youtube/v3/channels?part=statistics&forUsername=hardware.nation&key=YOUR_API_KEY"
```

## Security Notes

- ✅ API key is safe to use in frontend (YouTube Data API v3 allows this)
- ✅ Only public channel data is accessed
- ✅ No personal information is collected
- ✅ Complies with YouTube Terms of Service

## Next Steps

Once YouTube is working:
1. Set up Instagram Basic Display API
2. Configure TikTok Business API (when available)
3. Enable automated daily sync
4. Set up performance alerts

---

**Your Hardware Nation channel data will appear in the Analytics dashboard once the API key is configured!** 🚀
