'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Navigation } from '@/components/Navigation';
import { SampleDataLoader } from '@/components/SampleDataLoader';
import { SecurityMonitor } from '@/components/SecurityMonitor';
import { BookOpen, LayoutDashboard, BarChart3, Library, Plus, TrendingUp, Lightbulb, Package, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { JournalEntry, ContentItem, EquipmentRequest, IdeaCard, SpaceZone } from '@/types';
import { STORAGE_KEYS } from '@/lib/storage';
import { format } from 'date-fns';

export default function Dashboard() {
  const [journalEntries] = useLocalStorage<JournalEntry[]>(STORAGE_KEYS.JOURNAL_ENTRIES, []);
  const [contentItems] = useLocalStorage<ContentItem[]>(STORAGE_KEYS.CONTENT_ITEMS, []);
  
  // Load new section data
  const [equipmentRequests] = useLocalStorage<EquipmentRequest[]>(STORAGE_KEYS.EQUIPMENT_REQUESTS, []);
  const [ideaCards] = useLocalStorage<IdeaCard[]>(STORAGE_KEYS.IDEA_CARDS, []);
  const [spaceZones] = useLocalStorage<SpaceZone[]>(STORAGE_KEYS.SPACE_ZONES, []);
  
  // Load social media analytics data
  const [youtubeVideos] = useLocalStorage<Array<{
    id: string;
    title: string;
    videoId: string;
    link: string;
    views: number;
    likes: number;
    comments: number;
    replies: number;
    lastUpdated: string;
  }>>(STORAGE_KEYS.YOUTUBE_VIDEOS, []);
  
  const [tiktokVideos] = useLocalStorage<Array<{
    id: string;
    title: string;
    videoId: string;
    link: string;
    views: number;
    likes: number;
    comments: number;
    shares: number;
    lastUpdated: string;
  }>>(STORAGE_KEYS.TIKTOK_VIDEOS, []);
  
  const [xPosts] = useLocalStorage<Array<{
    id: string;
    title: string;
    postId: string;
    link: string;
    views: number;
    likes: number;
    comments: number;
    reposts: number;
    lastUpdated: string;
  }>>(STORAGE_KEYS.X_POSTS, []);
  
  const [instagramPosts] = useLocalStorage<Array<{
    id: string;
    title: string;
    postId: string;
    link: string;
    views: number;
    likes: number;
    comments: number;
    shares: number;
    lastUpdated: string;
  }>>(STORAGE_KEYS.INSTAGRAM_POSTS, []);

  // Calculate total analytics
  const totalViews = youtubeVideos.reduce((sum, v) => sum + v.views, 0) +
                     tiktokVideos.reduce((sum, v) => sum + v.views, 0) +
                     xPosts.reduce((sum, p) => sum + p.views, 0) +
                     instagramPosts.reduce((sum, p) => sum + p.views, 0);
  
  const totalLikes = youtubeVideos.reduce((sum, v) => sum + v.likes, 0) +
                     tiktokVideos.reduce((sum, v) => sum + v.likes, 0) +
                     xPosts.reduce((sum, p) => sum + p.likes, 0) +
                     instagramPosts.reduce((sum, p) => sum + p.likes, 0);
  
  const totalContent = youtubeVideos.length + tiktokVideos.length + xPosts.length + instagramPosts.length;

  const recentEntries = journalEntries.slice(0, 3);
  const activeContent = contentItems.filter(item => item.status !== 'posted');
  
  // New section summaries
  const activeRequests = equipmentRequests.filter(req => req.status === 'Pending' || req.status === 'Approved');
  const ideasInReview = ideaCards.slice(0, 3);
  const zonesInProgress = spaceZones.filter(zone => zone.status === 'In Progress');

  return (
    <div className="flex min-h-screen">
      <Navigation />
      <SampleDataLoader />
      
      <main className="ml-64 flex-1 p-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-[var(--color-text-primary)] mb-2">
            Hardware Nation Content Command Center
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            Your central command for Hardware Nation content operations
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[var(--color-accent-primary)]/10 rounded-xl">
                <BookOpen className="text-[var(--color-accent-primary)]" size={24} />
              </div>
              <div>
                <p className="text-[var(--color-text-secondary)] text-sm">Journal Entries</p>
                <p className="text-3xl font-bold text-[var(--color-text-primary)]">{journalEntries.length}</p>
              </div>
            </div>
          </Card>

          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#FF8C42]/10 rounded-xl">
                <LayoutDashboard className="text-[#FF8C42]" size={24} />
              </div>
              <div>
                <p className="text-[var(--color-text-secondary)] text-sm">Active Content</p>
                <p className="text-3xl font-bold text-[var(--color-text-primary)]">{activeContent.length}</p>
              </div>
            </div>
          </Card>

          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-500/10 rounded-xl">
                <TrendingUp className="text-purple-400" size={24} />
              </div>
              <div>
                <p className="text-[var(--color-text-secondary)] text-sm">Total Content</p>
                <p className="text-3xl font-bold text-[var(--color-text-primary)]">{totalContent}</p>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">Across all platforms</p>
              </div>
            </div>
          </Card>

          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[var(--color-accent-primary)]/10 rounded-xl">
                <BarChart3 className="text-[var(--color-accent-primary)]" size={24} />
              </div>
              <div>
                <p className="text-[var(--color-text-secondary)] text-sm">Total Views</p>
                <p className="text-3xl font-bold text-[var(--color-text-primary)]">{totalViews.toLocaleString()}</p>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">
                  {totalLikes.toLocaleString()} likes
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-[#00B4FF]/10 to-transparent border-[#00B4FF]/20">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Daily Journal</h3>
                <p className="text-white/60">Document your creative process</p>
              </div>
              <BookOpen className="text-[#00B4FF]" size={32} />
            </div>
            <Link href="/journal">
              <Button variant="primary" className="w-full">
                <Plus size={20} className="mr-2" />
                New Entry
              </Button>
            </Link>
          </Card>

          <Card className="bg-gradient-to-br from-[#FF8C42]/10 to-transparent border-[#FF8C42]/20">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Content Pipeline</h3>
                <p className="text-white/60">Manage your content pipeline</p>
              </div>
              <LayoutDashboard className="text-[#FF8C42]" size={32} />
            </div>
            <Link href="/tracker">
              <Button variant="secondary" className="w-full border-[#FF8C42]/30 hover:border-[#FF8C42]">
                <Plus size={20} className="mr-2" />
                Add Content
              </Button>
            </Link>
          </Card>
        </div>

        {/* New v2.0 Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-[var(--color-accent-secondary)]/10 to-transparent border-[var(--color-accent-secondary)]/20">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-2">Active Requests</h3>
                <p className="text-[var(--color-text-secondary)] text-sm">Equipment pending approval</p>
                <p className="text-2xl font-bold text-[var(--color-text-primary)] mt-2">{activeRequests.length}</p>
              </div>
              <Package className="text-[var(--color-accent-secondary)]" size={32} />
            </div>
            <Link href="/equipment">
              <Button variant="secondary" className="w-full border-[var(--color-accent-secondary)]/30 hover:border-[var(--color-accent-secondary)]">
                View Requests
              </Button>
            </Link>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/10 to-transparent border-green-500/20">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-2">Ideas in Review</h3>
                <p className="text-[var(--color-text-secondary)] text-sm">Content ideas ready for pipeline</p>
                <p className="text-2xl font-bold text-[var(--color-text-primary)] mt-2">{ideasInReview.length}</p>
              </div>
              <Lightbulb className="text-green-400" size={32} />
            </div>
            <Link href="/ideas">
              <Button variant="secondary" className="w-full border-green-500/30 hover:border-green-400">
                View Ideas
              </Button>
            </Link>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/20">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-2">Zones in Progress</h3>
                <p className="text-[var(--color-text-secondary)] text-sm">Studio setup in development</p>
                <p className="text-2xl font-bold text-[var(--color-text-primary)] mt-2">{zonesInProgress.length}</p>
              </div>
              <MapPin className="text-purple-400" size={32} />
            </div>
            <Link href="/space">
              <Button variant="secondary" className="w-full border-purple-500/30 hover:border-purple-400">
                View Zones
              </Button>
            </Link>
          </Card>
        </div>

        {/* Security Monitor */}
        <div className="mb-8">
          <SecurityMonitor />
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Journal Entries */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">Recent Journal Entries</h2>
              <Link href="/journal">
                <Button variant="ghost" className="text-sm">
                  View All
                </Button>
              </Link>
            </div>
            <div className="space-y-4">
              {recentEntries.length > 0 ? (
                recentEntries.map((entry) => (
                  <Card key={entry.id}>
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-[var(--color-accent-primary)] font-medium">
                        {format(new Date(entry.date), 'MMM dd, yyyy')}
                      </p>
                    </div>
                    <p className="text-[var(--color-text-primary)]/80 line-clamp-2 mb-2">{entry.output}</p>
                    <p className="text-[var(--color-text-secondary)] text-sm line-clamp-1">{entry.teamThoughts}</p>
                  </Card>
                ))
              ) : (
                <Card>
                  <p className="text-[var(--color-text-secondary)] text-center py-8">
                    No journal entries yet. Start documenting your journey!
                  </p>
                </Card>
              )}
            </div>
          </div>

          {/* Content in Progress */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">Content in Progress</h2>
              <Link href="/tracker">
                <Button variant="ghost" className="text-sm">
                  View All
                </Button>
              </Link>
            </div>
            <div className="space-y-4">
              {activeContent.length > 0 ? (
                activeContent.slice(0, 5).map((item) => (
                  <Card key={item.id}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-[var(--color-text-primary)] font-medium mb-1">{item.productName}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs px-2 py-1 rounded-full bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-primary)]">
                            {item.platform}
                          </span>
                          <span className="text-xs px-2 py-1 rounded-full bg-[var(--color-surface)] text-[var(--color-text-secondary)] capitalize">
                            {item.status}
                          </span>
                        </div>
                      </div>
                      <div className="text-right max-w-[200px]">
                        <p className="text-[var(--color-text-secondary)] text-sm">Progress</p>
                        <p className="text-[var(--color-text-primary)] text-sm line-clamp-1">{item.progressNote}</p>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <Card>
                  <p className="text-[var(--color-text-secondary)] text-center py-8">
                    No active content. Add your first project!
                  </p>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
