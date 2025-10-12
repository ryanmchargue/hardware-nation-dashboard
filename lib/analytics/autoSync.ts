// Automated Social Media Data Synchronization
// This module handles scheduled data collection and storage
//
// ⚠️ CRITICAL COMPLIANCE NOTICE ⚠️
// This module MUST strictly follow all platform Terms of Service and API guidelines.
// NO SCRAPING, NO RATE LIMIT BYPASSING, NO UNAUTHORIZED DATA COLLECTION.
// Read API_COMPLIANCE_GUIDE.md before making any changes.
//
// All data collection is:
// - Official APIs only (YouTube Data API v3, Instagram Basic Display API, TikTok Business API)
// - Rate limit compliant (respects all platform quotas)
// - Public data only (no personal information)
// - Aggregate metrics only (no individual user data)

import { SocialMediaAnalyticsManager, SocialMediaMetrics, PostMetrics } from './socialMediaAPIs';
import { setLocalStorage, getLocalStorage } from '../storage';

export interface AnalyticsData {
  id: string;
  platform: string;
  date: string;
  metrics: SocialMediaMetrics;
  posts: PostMetrics[];
  engagementRate: number;
}

export interface SyncConfig {
  enabled: boolean;
  platforms: string[];
  frequency: 'hourly' | 'daily' | 'weekly';
  lastSync: string;
  nextSync: string;
}

class AutoSyncManager {
  private analyticsManager: SocialMediaAnalyticsManager;
  private syncConfig: SyncConfig;
  private isRunning: boolean = false;

  constructor(analyticsManager: SocialMediaAnalyticsManager) {
    this.analyticsManager = analyticsManager;
    this.syncConfig = this.getSyncConfig();
  }

  private getSyncConfig(): SyncConfig {
    return getLocalStorage('hn_sync_config', {
      enabled: true,
      platforms: ['youtube', 'instagram'],
      frequency: 'daily',
      lastSync: '',
      nextSync: this.calculateNextSync('daily'),
    });
  }

  private saveSyncConfig(): void {
    setLocalStorage('hn_sync_config', this.syncConfig);
  }

  private calculateNextSync(frequency: string): string {
    const now = new Date();
    const nextSync = new Date();

    switch (frequency) {
      case 'hourly':
        nextSync.setHours(now.getHours() + 1);
        break;
      case 'daily':
        nextSync.setDate(now.getDate() + 1);
        nextSync.setHours(6, 0, 0, 0); // 6 AM daily
        break;
      case 'weekly':
        nextSync.setDate(now.getDate() + 7);
        nextSync.setHours(9, 0, 0, 0); // 9 AM weekly
        break;
    }

    return nextSync.toISOString();
  }

  async syncData(): Promise<void> {
    if (this.isRunning) {
      console.log('Sync already in progress...');
      return;
    }

    if (!this.syncConfig.enabled) {
      console.log('Auto-sync is disabled');
      return;
    }

    this.isRunning = true;
    console.log('Starting automated social media sync...');

    try {
      // Fetch all metrics
      const metrics = await this.analyticsManager.getAllMetrics();
      const posts = await this.analyticsManager.getAllRecentPosts(20);
      const engagementRates = await this.analyticsManager.calculateEngagementRates();

      // Store current analytics data
      const analyticsData: AnalyticsData[] = metrics.map(metric => {
        const platformPosts = posts.filter(post => post.platform === metric.platform);
        const engagementData = engagementRates.find(e => e.platform === metric.platform);
        
        return {
          id: `${metric.platform}_${new Date().toISOString().split('T')[0]}`,
          platform: metric.platform,
          date: new Date().toISOString(),
          metrics: metric,
          posts: platformPosts,
          engagementRate: engagementData?.engagementRate || 0,
        };
      });

      // Save to localStorage
      const existingData = getLocalStorage('hn_analytics_history', []);
      const updatedData = [...existingData, ...analyticsData];
      
      // Keep only last 30 days of data
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      const filteredData = updatedData.filter(item => 
        new Date(item.date) > thirtyDaysAgo
      );

      setLocalStorage('hn_analytics_history', filteredData);
      setLocalStorage('hn_current_analytics', analyticsData);

      // Update sync config
      this.syncConfig.lastSync = new Date().toISOString();
      this.syncConfig.nextSync = this.calculateNextSync(this.syncConfig.frequency);
      this.saveSyncConfig();

      console.log('✅ Social media sync completed successfully');
      
      // Trigger any notifications or alerts
      await this.checkForAlerts(analyticsData);

    } catch (error) {
      console.error('❌ Social media sync failed:', error);
    } finally {
      this.isRunning = false;
    }
  }

  private async checkForAlerts(analyticsData: AnalyticsData[]): Promise<void> {
    // Check for significant changes that might warrant alerts
    const previousData = getLocalStorage('hn_previous_analytics', []) as AnalyticsData[];
    
    analyticsData.forEach(current => {
      const previous = previousData.find(p => p.platform === current.platform);
      
      if (previous) {
        const followerGrowth = current.metrics.followers - previous.metrics.followers;
        const growthPercentage = previous.metrics.followers > 0 
          ? (followerGrowth / previous.metrics.followers) * 100 
          : 0;

        // Alert for significant follower growth (>5%)
        if (growthPercentage > 5) {
          this.sendAlert({
            type: 'follower_growth',
            platform: current.platform,
            message: `🎉 ${current.platform} gained ${followerGrowth} followers (${growthPercentage.toFixed(1)}% growth)!`,
            value: followerGrowth,
            percentage: growthPercentage,
          });
        }

        // Alert for high engagement rate (>3%)
        if (current.engagementRate > 3) {
          this.sendAlert({
            type: 'high_engagement',
            platform: current.platform,
            message: `🔥 High engagement on ${current.platform}: ${current.engagementRate}%`,
            value: current.engagementRate,
          });
        }
      }
    });

    // Update previous data for next comparison
    setLocalStorage('hn_previous_analytics', analyticsData);
  }

  private sendAlert(alert: {
    type: string;
    platform: string;
    message: string;
    value: number;
    percentage?: number;
  }): void {
    // Store alert in localStorage for dashboard display
    const alerts = getLocalStorage('hn_alerts', []) as Array<{
      id: string;
      timestamp: string;
      read: boolean;
      type: string;
      platform: string;
      message: string;
      value: number;
      percentage?: number;
    }>;
    alerts.push({
      ...alert,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      read: false,
    });

    // Keep only last 50 alerts
    if (alerts.length > 50) {
      alerts.splice(0, alerts.length - 50);
    }

    setLocalStorage('hn_alerts', alerts);
    console.log('🚨 Alert:', alert.message);
  }

  // Manual sync trigger
  async triggerSync(): Promise<void> {
    await this.syncData();
  }

  // Check if sync is due
  shouldSync(): boolean {
    if (!this.syncConfig.enabled) return false;
    
    const now = new Date();
    const nextSync = new Date(this.syncConfig.nextSync);
    
    return now >= nextSync;
  }

  // Update sync configuration
  updateSyncConfig(config: Partial<SyncConfig>): void {
    this.syncConfig = { ...this.syncConfig, ...config };
    this.saveSyncConfig();
  }

  // Get sync status
  getSyncStatus(): {
    config: SyncConfig;
    isRunning: boolean;
    shouldSync: boolean;
  } {
    return {
      config: this.syncConfig,
      isRunning: this.isRunning,
      shouldSync: this.shouldSync(),
    };
  }
}

// Auto-sync scheduler (runs in browser)
export class AutoSyncScheduler {
  private syncManager: AutoSyncManager;
  private intervalId: number | null = null;

  constructor(syncManager: AutoSyncManager) {
    this.syncManager = syncManager;
  }

  start(): void {
    if (this.intervalId) return;

    // Check every 5 minutes if sync is due
    this.intervalId = window.setInterval(async () => {
      if (this.syncManager.shouldSync()) {
        await this.syncManager.syncData();
      }
    }, 5 * 60 * 1000); // 5 minutes

    console.log('🔄 Auto-sync scheduler started');
  }

  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      console.log('⏹️ Auto-sync scheduler stopped');
    }
  }

  // Manual trigger
  async triggerSync(): Promise<void> {
    await this.syncManager.triggerSync();
  }
}

export { AutoSyncManager };
