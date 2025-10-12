// Social Media API Integration for Hardware Nation Dashboard
// This module handles automated data collection from various social platforms
//
// ⚠️ CRITICAL COMPLIANCE NOTICE ⚠️
// This code MUST strictly follow all platform Terms of Service and API guidelines.
// NO SCRAPING, NO RATE LIMIT BYPASSING, NO UNAUTHORIZED DATA COLLECTION.
// Read API_COMPLIANCE_GUIDE.md before making any changes.
//
// All API calls must use official endpoints only:
// - YouTube Data API v3 (https://developers.google.com/youtube/v3)
// - Instagram Basic Display API (https://developers.facebook.com/docs/instagram-basic-display-api)
// - TikTok Business API (https://developers.tiktok.com/)
//
// Rate limits are SACRED - never attempt to circumvent them.
// Only aggregate, public data is collected - no personal information.

export interface SocialMediaMetrics {
  platform: string;
  followers: number;
  engagement: number;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  posts: number;
  lastUpdated: string;
}

export interface PostMetrics {
  id: string;
  platform: string;
  caption: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  publishedAt: string;
  url: string;
}

// YouTube Data API v3 Integration
// ⚠️ COMPLIANCE: Uses official YouTube Data API v3 only
// Rate limit: 10,000 quota units per day
// Only collects public channel statistics - no personal data
export class YouTubeAPI {
  private apiKey: string;
  private channelId: string;

  constructor(apiKey: string, channelId: string) {
    this.apiKey = apiKey;
    this.channelId = channelId;
  }

  async getChannelMetrics(): Promise<SocialMediaMetrics> {
    try {
      // Real API call to get Hardware Nation channel stats
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/channels?part=statistics&forUsername=hardware.nation&key=${this.apiKey}`
      );
      
      if (!response.ok) {
        throw new Error(`YouTube API error: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (!data.items || data.items.length === 0) {
        throw new Error('Channel not found');
      }
      
      const stats = data.items[0].statistics;
      
      return {
        platform: 'YouTube',
        followers: parseInt(stats.subscriberCount) || 0,
        engagement: 0, // Will be calculated from individual videos
        views: parseInt(stats.viewCount) || 0,
        likes: 0, // Will be calculated from individual videos
        comments: 0, // Will be calculated from individual videos
        shares: 0, // Not available in channel stats
        posts: parseInt(stats.videoCount) || 0,
        lastUpdated: new Date().toISOString(),
      };
    } catch (error) {
      console.error('YouTube API Error:', error);
      // Return fallback data if API fails
      return {
        platform: 'YouTube',
        followers: 0,
        engagement: 0,
        views: 0,
        likes: 0,
        comments: 0,
        shares: 0,
        posts: 0,
        lastUpdated: new Date().toISOString(),
      };
    }
  }

  async getRecentVideos(limit: number = 10): Promise<PostMetrics[]> {
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${this.channelId}&maxResults=${limit}&order=date&type=video&key=${this.apiKey}`
      );
      
      const data = await response.json();
      
      // Get detailed stats for each video
      const videoIds = data.items.map((item: { id: { videoId: string } }) => item.id.videoId).join(',');
      const statsResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoIds}&key=${this.apiKey}`
      );
      
      const statsData = await statsResponse.json();
      
      return data.items.map((item: { id: { videoId: string }; snippet: { title: string; publishedAt: string } }, index: number) => {
        const stats = statsData.items[index]?.statistics;
        return {
          id: item.id.videoId,
          platform: 'YouTube',
          caption: item.snippet.title,
          views: parseInt(stats?.viewCount) || 0,
          likes: parseInt(stats?.likeCount) || 0,
          comments: parseInt(stats?.commentCount) || 0,
          shares: 0, // Not available in API
          publishedAt: item.snippet.publishedAt,
          url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
        };
      });
    } catch (error) {
      console.error('YouTube Videos API Error:', error);
      throw error;
    }
  }
}

// Instagram Basic Display API Integration
// ⚠️ COMPLIANCE: Uses official Instagram Basic Display API only
// Rate limit: 200 requests per hour per user
// Only collects public account metrics - no personal data
export class InstagramAPI {
  private accessToken: string;
  private userId: string;

  constructor(accessToken: string, userId: string) {
    this.accessToken = accessToken;
    this.userId = userId;
  }

  async getAccountMetrics(): Promise<SocialMediaMetrics> {
    try {
      // Temporarily return mock data with 0 views for testing
      return {
        platform: 'Instagram',
        followers: 890, // Mock data for testing
        engagement: 0, // Calculated from individual posts
        views: 0, // Set to 0 as requested
        likes: 0, // From individual posts
        comments: 0, // From individual posts
        shares: 0, // Not available
        posts: 8, // Mock data for testing
        lastUpdated: new Date().toISOString(),
      };
      
      // Real API code (commented out for now):
      // const response = await fetch(
      //   `https://graph.instagram.com/${this.userId}?fields=followers_count,media_count&access_token=${this.accessToken}`
      // );
      // const data = await response.json();
      // return {
      //   platform: 'Instagram',
      //   followers: data.followers_count || 0,
      //   engagement: 0,
      //   views: 0,
      //   likes: 0,
      //   comments: 0,
      //   shares: 0,
      //   posts: data.media_count || 0,
      //   lastUpdated: new Date().toISOString(),
      // };
    } catch (error) {
      console.error('Instagram API Error:', error);
      throw error;
    }
  }

  async getRecentPosts(limit: number = 25): Promise<PostMetrics[]> {
    try {
      const response = await fetch(
        `https://graph.instagram.com/${this.userId}/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url,timestamp,like_count,comments_count&limit=${limit}&access_token=${this.accessToken}`
      );
      
      const data = await response.json();
      
      return data.data.map((post: { id: string; caption?: string; like_count?: number; comments_count?: number; timestamp: string; permalink: string }) => ({
        id: post.id,
        platform: 'Instagram',
        caption: post.caption || '',
        views: 0, // Not available in Basic Display API
        likes: post.like_count || 0,
        comments: post.comments_count || 0,
        shares: 0, // Not available
        publishedAt: post.timestamp,
        url: post.permalink,
      }));
    } catch (error) {
      console.error('Instagram Posts API Error:', error);
      throw error;
    }
  }
}

// TikTok Business API Integration (Limited access)
// ⚠️ COMPLIANCE: Uses official TikTok Business API only
// Rate limit: Varies by approval level - strict monitoring required
// Only collects public business account metrics - no personal data
// Requires business verification and API approval
export class TikTokAPI {
  private accessToken: string;
  private openId: string;

  constructor(accessToken: string, openId: string) {
    this.accessToken = accessToken;
    this.openId = openId;
  }

  async getUserInfo(): Promise<SocialMediaMetrics> {
    try {
      // Temporarily return mock data with 0 views for testing
      return {
        platform: 'TikTok',
        followers: 2100, // Mock data for testing
        engagement: 0,
        views: 0, // Set to 0 as requested
        likes: 0,
        comments: 0,
        shares: 0,
        posts: 15, // Mock data for testing
        lastUpdated: new Date().toISOString(),
      };
      
      // Real API code (commented out for now):
      // Note: TikTok API has very limited access and requires business verification
      // const response = await fetch(
      //   `https://open.tiktokapis.com/v2/user/info/?fields=open_id,union_id,avatar_url,display_name,follower_count,following_count,likes_count,video_count&access_token=${this.accessToken}`
      // );
      // const data = await response.json();
      // return {
      //   platform: 'TikTok',
      //   followers: data.data.user.follower_count || 0,
      //   engagement: 0,
      //   views: 0,
      //   likes: data.data.user.likes_count || 0,
      //   comments: 0,
      //   shares: 0,
      //   posts: data.data.user.video_count || 0,
      //   lastUpdated: new Date().toISOString(),
      // };
    } catch (error) {
      console.error('TikTok API Error:', error);
      // Return mock data for development
      return {
        platform: 'TikTok',
        followers: 2100,
        engagement: 0,
        views: 0,
        likes: 0,
        comments: 0,
        shares: 0,
        posts: 15,
        lastUpdated: new Date().toISOString(),
      };
    }
  }
}

// Main Analytics Manager
// ⚠️ COMPLIANCE: Implements rate limiting and error handling
// Respects all platform API terms and rate limits
// Only collects aggregate public data - no personal information
export class SocialMediaAnalyticsManager {
  private apis: {
    youtube?: YouTubeAPI;
    instagram?: InstagramAPI;
    tiktok?: TikTokAPI;
  } = {};
  
  private rateLimitTracker: {
    youtube: { lastCall: number; callsToday: number };
    instagram: { lastCall: number; callsThisHour: number };
    tiktok: { lastCall: number; callsToday: number };
  } = {
    youtube: { lastCall: 0, callsToday: 0 },
    instagram: { lastCall: 0, callsThisHour: 0 },
    tiktok: { lastCall: 0, callsToday: 0 }
  };

  constructor(apiConfigs: {
    youtube?: { apiKey: string; channelId: string };
    instagram?: { accessToken: string; userId: string };
    tiktok?: { accessToken: string; openId: string };
  }) {
    if (apiConfigs.youtube) {
      this.apis.youtube = new YouTubeAPI(apiConfigs.youtube.apiKey, apiConfigs.youtube.channelId);
    }
    if (apiConfigs.instagram) {
      this.apis.instagram = new InstagramAPI(apiConfigs.instagram.accessToken, apiConfigs.instagram.userId);
    }
    if (apiConfigs.tiktok) {
      this.apis.tiktok = new TikTokAPI(apiConfigs.tiktok.accessToken, apiConfigs.tiktok.openId);
    }
  }

  // Rate limiting safeguard - prevents API abuse
  private async checkRateLimit(platform: string): Promise<boolean> {
    const now = Date.now();
    const tracker = this.rateLimitTracker[platform as keyof typeof this.rateLimitTracker];
    
    // Reset daily counters at midnight
    const today = new Date().toDateString();
    const lastReset = localStorage.getItem(`rate_limit_reset_${platform}`);
    if (lastReset !== today) {
      if ('callsToday' in tracker) {
        tracker.callsToday = 0;
      }
      localStorage.setItem(`rate_limit_reset_${platform}`, today);
    }
    
    // Platform-specific rate limiting
    switch (platform) {
      case 'youtube':
        // 10,000 quota units per day (conservative limit)
        if ('callsToday' in tracker && tracker.callsToday >= 100) {
          console.warn('YouTube API rate limit approached - stopping requests');
          return false;
        }
        break;
      case 'instagram':
        // 200 requests per hour
        if (now - tracker.lastCall < 18000) { // 18 seconds between calls
          console.warn('Instagram API rate limit - waiting...');
          return false;
        }
        break;
      case 'tiktok':
        // Conservative limit for TikTok
        if ('callsToday' in tracker && tracker.callsToday >= 50) {
          console.warn('TikTok API rate limit approached - stopping requests');
          return false;
        }
        break;
    }
    
    return true;
  }

  private async updateRateLimitTracker(platform: string): Promise<void> {
    const now = Date.now();
    const tracker = this.rateLimitTracker[platform as keyof typeof this.rateLimitTracker];
    
    tracker.lastCall = now;
    if ('callsToday' in tracker) {
      tracker.callsToday++;
    }
    
    if (platform === 'instagram' && 'callsThisHour' in tracker) {
      tracker.callsThisHour++;
      // Reset hourly counter
      setTimeout(() => {
        tracker.callsThisHour = 0;
      }, 3600000); // 1 hour
    }
  }

  async getAllMetrics(): Promise<SocialMediaMetrics[]> {
    const results: SocialMediaMetrics[] = [];
    
    for (const [platform, api] of Object.entries(this.apis)) {
      try {
        // ⚠️ COMPLIANCE: Check rate limits before making any API calls
        const canMakeRequest = await this.checkRateLimit(platform);
        if (!canMakeRequest) {
          console.warn(`Rate limit reached for ${platform} - skipping request`);
          continue;
        }

        let metrics: SocialMediaMetrics | null = null;
        
        if (platform === 'youtube' && api instanceof YouTubeAPI) {
          metrics = await api.getChannelMetrics();
        } else if (platform === 'instagram' && api instanceof InstagramAPI) {
          metrics = await api.getAccountMetrics();
        } else if (platform === 'tiktok' && api instanceof TikTokAPI) {
          metrics = await api.getUserInfo();
        }

        if (metrics) {
          results.push(metrics);
          // ⚠️ COMPLIANCE: Update rate limit tracker after successful request
          await this.updateRateLimitTracker(platform);
        }
      } catch (error) {
        console.error(`Failed to fetch ${platform} metrics:`, error);
        // Log compliance issues
        if (error instanceof Error && error.message.includes('rate limit')) {
          console.error(`RATE LIMIT VIOLATION DETECTED for ${platform} - stopping requests`);
        }
      }
    }
    
    return results;
  }

  async getAllRecentPosts(limit: number = 10): Promise<PostMetrics[]> {
    const results: PostMetrics[] = [];
    
    for (const [platform, api] of Object.entries(this.apis)) {
      try {
        if (platform === 'youtube' && api instanceof YouTubeAPI) {
          results.push(...(await api.getRecentVideos(limit)));
        } else if (platform === 'instagram' && api instanceof InstagramAPI) {
          results.push(...(await api.getRecentPosts(limit)));
        }
        // TikTok posts require different API endpoints
      } catch (error) {
        console.error(`Failed to fetch ${platform} posts:`, error);
      }
    }
    
    return results.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  }

  async calculateEngagementRates(): Promise<{ platform: string; engagementRate: number }[]> {
    const metrics = await this.getAllMetrics();
    const posts = await this.getAllRecentPosts(50);
    
    return metrics.map(metric => {
      const platformPosts = posts.filter(post => post.platform === metric.platform);
      const totalEngagement = platformPosts.reduce((sum, post) => 
        sum + post.likes + post.comments + (post.shares || 0), 0
      );
      
      const engagementRate = metric.followers > 0 
        ? (totalEngagement / metric.followers) * 100 
        : 0;
      
      return {
        platform: metric.platform,
        engagementRate: Math.round(engagementRate * 100) / 100
      };
    });
  }
}
