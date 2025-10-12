'use client';

import { useState, useEffect } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { RefreshCw, Settings, AlertCircle, CheckCircle, Clock, Zap } from 'lucide-react';
import { AutoSyncManager, AutoSyncScheduler } from '@/lib/analytics/autoSync';
import { SocialMediaAnalyticsManager } from '@/lib/analytics/socialMediaAPIs';
import { getLocalStorage } from '@/lib/storage';

interface SyncStatusProps {
  onSyncComplete?: () => void;
}

export function AnalyticsSync({ onSyncComplete }: SyncStatusProps) {
  const [syncManager, setSyncManager] = useState<AutoSyncManager | null>(null);
  const [scheduler, setScheduler] = useState<AutoSyncScheduler | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [lastSync, setLastSync] = useState<string>('');
  const [nextSync, setNextSync] = useState<string>('');
  const [isEnabled, setIsEnabled] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [alerts, setAlerts] = useState<Array<{ id: string; type: string; message: string; timestamp: string }>>([]);

  useEffect(() => {
    initializeSync();
    loadAlerts();
    
    // Check for alerts every 30 seconds
    const alertInterval = setInterval(loadAlerts, 30000);
    
    return () => {
      if (scheduler) {
        scheduler.stop();
      }
      clearInterval(alertInterval);
    };
  }, []);

  const initializeSync = async () => {
    try {
      // Manual data entry mode - no API calls needed
      // Just document the public numbers from YouTube videos
      const analyticsManager = new SocialMediaAnalyticsManager({
        // No API configs needed for manual entry
      });

      const manager = new AutoSyncManager(analyticsManager);
      const autoScheduler = new AutoSyncScheduler(manager);
      
      setSyncManager(manager);
      setScheduler(autoScheduler);
      
      // Start the scheduler
      autoScheduler.start();
      
      // Update sync status
      updateSyncStatus(manager);
      
    } catch (error) {
      console.error('Failed to initialize sync:', error);
    }
  };

  const updateSyncStatus = (manager: AutoSyncManager) => {
    const status = manager.getSyncStatus();
    setLastSync(status.config.lastSync);
    setNextSync(status.config.nextSync);
    setIsEnabled(status.config.enabled);
  };

  const loadAlerts = () => {
    const storedAlerts = getLocalStorage('hn_alerts', []);
    const unreadAlerts = storedAlerts.filter((alert: { read?: boolean }) => !alert.read);
    setAlerts(unreadAlerts.slice(-5)); // Show last 5 alerts
  };

  const handleManualSync = async () => {
    if (!syncManager) return;
    
    setIsLoading(true);
    try {
      await syncManager.triggerSync();
      updateSyncStatus(syncManager);
      loadAlerts();
      onSyncComplete?.();
      
      // Show success message
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Manual sync failed:', error);
      setIsLoading(false);
    }
  };

  const toggleSync = () => {
    if (!syncManager) return;
    
    const newEnabled = !isEnabled;
    syncManager.updateSyncConfig({ enabled: newEnabled });
    setIsEnabled(newEnabled);
    
    if (newEnabled && scheduler) {
      scheduler.start();
    } else if (!newEnabled && scheduler) {
      scheduler.stop();
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleString();
  };

  const getTimeUntilNextSync = () => {
    if (!nextSync) return '';
    
    const now = new Date();
    const next = new Date(nextSync);
    const diff = next.getTime() - now.getTime();
    
    if (diff <= 0) return 'Due now';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `in ${hours}h ${minutes}m`;
    } else {
      return `in ${minutes}m`;
    }
  };

  return (
    <div className="space-y-4">
      {/* Main Sync Status Card */}
      <Card glow>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#00B4FF]/10 rounded-lg">
              <RefreshCw className="text-[#00B4FF]" size={20} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Analytics Sync</h3>
              <p className="text-sm text-white/60">Automated social media data collection</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              onClick={() => setShowSettings(!showSettings)}
              className="p-2"
            >
              <Settings size={18} />
            </Button>
            
            <Button
              onClick={handleManualSync}
              disabled={isLoading}
              className="px-4 py-2"
            >
              {isLoading ? (
                <RefreshCw className="animate-spin" size={16} />
              ) : (
                <RefreshCw size={16} />
              )}
              {isLoading ? 'Updating...' : 'Update Data'}
            </Button>
          </div>
        </div>

        {/* Sync Status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-[#121212] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="text-[#00B4FF]" size={16} />
              <span className="text-sm font-medium text-white">Last Sync</span>
            </div>
            <p className="text-white/70 text-sm">{formatDate(lastSync)}</p>
          </div>
          
          <div className="bg-[#121212] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="text-[#FF8C42]" size={16} />
              <span className="text-sm font-medium text-white">Next Sync</span>
            </div>
            <p className="text-white/70 text-sm">{getTimeUntilNextSync()}</p>
          </div>
          
          <div className="bg-[#121212] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              {isEnabled ? (
                <CheckCircle className="text-green-400" size={16} />
              ) : (
                <AlertCircle className="text-red-400" size={16} />
              )}
              <span className="text-sm font-medium text-white">Status</span>
            </div>
            <p className="text-white/70 text-sm">
              {isEnabled ? 'Enabled' : 'Disabled'}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2">
          <Button
            variant={isEnabled ? "secondary" : "primary"}
            onClick={toggleSync}
            className="flex-1"
          >
            {isEnabled ? 'Disable Auto-Sync' : 'Enable Auto-Sync'}
          </Button>
        </div>
      </Card>

      {/* Alerts */}
      {alerts.length > 0 && (
        <Card glow>
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="text-[#FF8C42]" size={18} />
            <h3 className="text-lg font-semibold text-white">Recent Alerts</h3>
          </div>
          
          <div className="space-y-2">
            {alerts.map((alert) => (
              <div key={alert.id} className="bg-[#121212] rounded-lg p-3 border-l-4 border-[#FF8C42]">
                <p className="text-white text-sm">{alert.message}</p>
                <p className="text-white/50 text-xs mt-1">
                  {formatDate(alert.timestamp)}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Settings Panel */}
      {showSettings && (
        <Card glow>
          <h3 className="text-lg font-semibold text-white mb-4">Sync Settings</h3>
          
          <div className="space-y-4">
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="text-green-400 mt-0.5" size={18} />
                <div>
                  <h4 className="text-green-400 font-medium mb-1">Manual Data Entry Active</h4>
                  <p className="text-green-300/80 text-sm mb-3">
                    Simply document the public view/like counts from your YouTube videos. No API needed - just documenting what&apos;s already public!
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="text-green-400" size={14} />
                      <span className="text-white/70">YouTube: Manual entry from @hardware.nation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="text-green-400" size={14} />
                      <span className="text-white/70">Instagram: Manual entry</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="text-green-400" size={14} />
                      <span className="text-white/70">TikTok: Manual entry</span>
                    </div>
                  </div>
                  <div className="mt-3 p-3 bg-[#0B0B0B] rounded-lg">
                    <p className="text-white/80 text-xs mb-2">How it works:</p>
                    <ul className="text-white/60 text-xs space-y-1 ml-4">
                      <li>• Check your YouTube videos for view/like counts</li>
                      <li>• Enter the public numbers in the dashboard</li>
                      <li>• Track performance over time</li>
                      <li>• No API keys or technical setup needed!</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#121212] rounded-lg p-4">
              <h4 className="text-white font-medium mb-3">Setup Instructions</h4>
              <div className="space-y-3 text-sm text-white/70">
                <div>
                  <h5 className="text-white font-medium mb-1">1. YouTube Setup</h5>
                  <p>• Go to Google Cloud Console</p>
                  <p>• Enable YouTube Data API v3</p>
                  <p>• Create API key and add to environment variables</p>
                </div>
                <div>
                  <h5 className="text-white font-medium mb-1">2. Instagram Setup</h5>
                  <p>• Create Facebook App</p>
                  <p>• Add Instagram Basic Display product</p>
                  <p>• Get access token and user ID</p>
                </div>
                <div>
                  <h5 className="text-white font-medium mb-1">3. Environment Variables</h5>
                  <p>• Add API keys to .env.local file</p>
                  <p>• Restart development server</p>
                  <p>• Enable sync in settings</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
