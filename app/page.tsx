'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Navigation } from '@/components/Navigation';
import { SampleDataLoader } from '@/components/SampleDataLoader';
import { AirtableConfig } from '@/components/AirtableConfig';
import { AirtableSync } from '@/components/AirtableSync';
import { BookOpen, LayoutDashboard, BarChart3, Plus, TrendingUp, Lightbulb, Package, MapPin, Calendar, Users, Target, Zap, FileText } from 'lucide-react';
import Link from 'next/link';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { JournalEntry, ContentItem, EquipmentRequest, IdeaCard, SpaceZone, ContentScript } from '@/types';
import { STORAGE_KEYS } from '@/lib/storage';
import { format } from 'date-fns';

export default function Dashboard() {
  const [journalEntries] = useLocalStorage<JournalEntry[]>(STORAGE_KEYS.JOURNAL_ENTRIES, []);
  const [contentItems] = useLocalStorage<ContentItem[]>(STORAGE_KEYS.CONTENT_ITEMS, []);
  
  // Load new section data
  const [equipmentRequests] = useLocalStorage<EquipmentRequest[]>(STORAGE_KEYS.EQUIPMENT_REQUESTS, []);
  const [ideaCards] = useLocalStorage<IdeaCard[]>(STORAGE_KEYS.IDEA_CARDS, []);
  const [spaceZones] = useLocalStorage<SpaceZone[]>(STORAGE_KEYS.SPACE_ZONES, []);
  const [contentScripts] = useLocalStorage<ContentScript[]>(STORAGE_KEYS.CONTENT_SCRIPTS, []);
  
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
  const draftScripts = contentScripts.filter(script => script.status === 'draft');

  return (
    <div className="flex min-h-screen">
      <Navigation />
      <SampleDataLoader />
      
      <main className="ml-64 flex-1 p-8">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-5xl font-bold text-[var(--color-text-primary)] mb-3 tracking-tight">
                Hardware Nation
              </h1>
              <h2 className="text-2xl font-medium text-[var(--color-text-secondary)] mb-4">
                Content Command Center
              </h2>
              <p className="text-lg text-[var(--color-text-muted)] max-w-2xl leading-relaxed">
                Central command for Hardware Nation content operations
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-[var(--color-text-muted)] mb-1">Last updated</div>
              <div className="text-lg font-medium text-[var(--color-text-primary)]">
                {format(new Date(), 'MMM dd, yyyy')}
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-8">Key Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="group hover:shadow-[0_8px_25px_rgba(0,180,255,0.15)] transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-[var(--color-accent-primary)]/20 to-[var(--color-accent-primary)]/5 rounded-xl">
                  <BookOpen className="text-[var(--color-accent-primary)]" size={24} />
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[var(--color-text-primary)]">{journalEntries.length}</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">entries</div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-1">Creative Journal</h3>
                <p className="text-xs text-[var(--color-text-muted)]">Documenting the creative process</p>
              </div>
            </Card>

            <Card className="group hover:shadow-[0_8px_25px_rgba(255,140,66,0.15)] transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-[#FF8C42]/20 to-[#FF8C42]/5 rounded-xl">
                  <LayoutDashboard className="text-[#FF8C42]" size={24} />
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[var(--color-text-primary)]">{activeContent.length}</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">active</div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-1">Content Pipeline</h3>
                <p className="text-xs text-[var(--color-text-muted)]">Projects in progress</p>
              </div>
            </Card>

            <Card className="group hover:shadow-[0_8px_25px_rgba(139,92,246,0.15)] transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-purple-500/20 to-purple-500/5 rounded-xl">
                  <TrendingUp className="text-purple-400" size={24} />
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[var(--color-text-primary)]">{totalContent}</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">total</div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-1">Content Library</h3>
                <p className="text-xs text-[var(--color-text-muted)]">Across all platforms</p>
              </div>
            </Card>

            <Card className="group hover:shadow-[0_8px_25px_rgba(0,180,255,0.15)] transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-[var(--color-accent-primary)]/20 to-[var(--color-accent-primary)]/5 rounded-xl">
                  <BarChart3 className="text-[var(--color-accent-primary)]" size={24} />
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[var(--color-text-primary)]">
                    {totalViews > 1000000 ? `${(totalViews / 1000000).toFixed(1)}M` : 
                     totalViews > 1000 ? `${(totalViews / 1000).toFixed(1)}K` : 
                     totalViews.toLocaleString()}
                  </div>
                  <div className="text-sm text-[var(--color-text-secondary)]">views</div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-1">Total Reach</h3>
                <p className="text-xs text-[var(--color-text-muted)]">
                  {totalLikes.toLocaleString()} likes
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-8">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="group hover:shadow-[0_8px_25px_rgba(0,180,255,0.15)] transition-all duration-300 bg-gradient-to-br from-[#00B4FF]/5 to-transparent border-[#00B4FF]/20">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-[#00B4FF]/20 rounded-lg">
                      <BookOpen className="text-[#00B4FF]" size={20} />
                    </div>
                    <h3 className="text-xl font-semibold text-[var(--color-text-primary)]">Daily Journal</h3>
                  </div>
                  <p className="text-[var(--color-text-secondary)] mb-4 leading-relaxed">
                    Document your creative process, capture insights, and track team collaboration
                  </p>
                  <div className="text-sm text-[var(--color-text-muted)] mb-4">
                    {journalEntries.length} entries • Last: {journalEntries.length > 0 ? format(new Date(journalEntries[journalEntries.length - 1].date), 'MMM dd') : 'None'}
                  </div>
                </div>
              </div>
              <Link href="/journal">
                <Button variant="primary" className="w-full group-hover:shadow-lg transition-all duration-300">
                  <Plus size={20} className="mr-2" />
                  New Journal Entry
                </Button>
              </Link>
            </Card>

            <Card className="group hover:shadow-[0_8px_25px_rgba(255,140,66,0.15)] transition-all duration-300 bg-gradient-to-br from-[#FF8C42]/5 to-transparent border-[#FF8C42]/20">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-[#FF8C42]/20 rounded-lg">
                      <LayoutDashboard className="text-[#FF8C42]" size={20} />
                    </div>
                    <h3 className="text-xl font-semibold text-[var(--color-text-primary)]">Content Pipeline</h3>
                  </div>
                  <p className="text-[var(--color-text-secondary)] mb-4 leading-relaxed">
                    Manage your content from ideation to publication with visual workflow tracking
                  </p>
                  <div className="text-sm text-[var(--color-text-muted)] mb-4">
                    {activeContent.length} active projects • {contentItems.filter(item => item.status === 'posted').length} published
                  </div>
                </div>
              </div>
              <Link href="/tracker">
                <Button variant="secondary" className="w-full border-[#FF8C42]/30 hover:border-[#FF8C42] group-hover:shadow-lg transition-all duration-300">
                  <Plus size={20} className="mr-2" />
                  Add Content Project
                </Button>
              </Link>
            </Card>
          </div>
        </div>

        {/* Operations Overview */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-8">Operations Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            <Card className="group hover:shadow-[0_8px_25px_rgba(136,136,255,0.15)] transition-all duration-300 bg-gradient-to-br from-[var(--color-accent-secondary)]/5 to-transparent border-[var(--color-accent-secondary)]/20">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-[var(--color-accent-secondary)]/20 rounded-lg">
                      <Package className="text-[var(--color-accent-secondary)]" size={20} />
                    </div>
                    <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Equipment Requests</h3>
                  </div>
                  <p className="text-[var(--color-text-secondary)] text-sm mb-4">
                    Track hardware purchases and studio investments
                  </p>
                  <div className="text-3xl font-bold text-[var(--color-text-primary)] mb-2">{activeRequests.length}</div>
                  <div className="text-xs text-[var(--color-text-muted)]">Pending approval</div>
                </div>
              </div>
              <Link href="/equipment">
                <Button variant="secondary" className="w-full border-[var(--color-accent-secondary)]/30 hover:border-[var(--color-accent-secondary)] group-hover:shadow-lg transition-all duration-300">
                  Manage Equipment
                </Button>
              </Link>
            </Card>

            <Card className="group hover:shadow-[0_8px_25px_rgba(34,197,94,0.15)] transition-all duration-300 bg-gradient-to-br from-green-500/5 to-transparent border-green-500/20">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-green-500/20 rounded-lg">
                      <Lightbulb className="text-green-400" size={20} />
                    </div>
                    <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Ideation Board</h3>
                  </div>
                  <p className="text-[var(--color-text-secondary)] text-sm mb-4">
                    Capture and organize content ideas before production
                  </p>
                  <div className="text-3xl font-bold text-[var(--color-text-primary)] mb-2">{ideaCards.length}</div>
                  <div className="text-xs text-[var(--color-text-muted)]">Ideas captured</div>
                </div>
              </div>
              <Link href="/ideas">
                <Button variant="secondary" className="w-full border-green-500/30 hover:border-green-400 group-hover:shadow-lg transition-all duration-300">
                  View Ideas
                </Button>
              </Link>
            </Card>

            <Card className="group hover:shadow-[0_8px_25px_rgba(139,92,246,0.15)] transition-all duration-300 bg-gradient-to-br from-purple-500/5 to-transparent border-purple-500/20">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-purple-500/20 rounded-lg">
                      <MapPin className="text-purple-400" size={20} />
                    </div>
                    <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Space Planning</h3>
                  </div>
                  <p className="text-[var(--color-text-secondary)] text-sm mb-4">
                    Visualize and manage your studio setup and zones
                  </p>
                  <div className="text-3xl font-bold text-[var(--color-text-primary)] mb-2">{zonesInProgress.length}</div>
                  <div className="text-xs text-[var(--color-text-muted)]">Zones in progress</div>
                </div>
              </div>
              <Link href="/space">
                <Button variant="secondary" className="w-full border-purple-500/30 hover:border-purple-400 group-hover:shadow-lg transition-all duration-300">
                  Plan Studio
                </Button>
              </Link>
            </Card>

            <Card className="group hover:shadow-[0_8px_25px_rgba(59,130,246,0.15)] transition-all duration-300 bg-gradient-to-br from-blue-500/5 to-transparent border-blue-500/20">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <FileText className="text-blue-400" size={20} />
                    </div>
                    <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Content Scripts</h3>
                  </div>
                  <p className="text-[var(--color-text-secondary)] text-sm mb-4">
                    Write and organize content scripts for production
                  </p>
                  <div className="text-3xl font-bold text-[var(--color-text-primary)] mb-2">{draftScripts.length}</div>
                  <div className="text-xs text-[var(--color-text-muted)]">Draft scripts</div>
                </div>
              </div>
              <Link href="/scripts">
                <Button variant="secondary" className="w-full border-blue-500/30 hover:border-blue-400 group-hover:shadow-lg transition-all duration-300">
                  Manage Scripts
                </Button>
              </Link>
            </Card>
          </div>
        </div>

        {/* Airtable Integration */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-8">Data Integration</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AirtableConfig />
            <AirtableSync />
          </div>
        </div>

        {/* Content Leadership Insights */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-6">
            Content Leadership Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Target className="text-blue-400" size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Content Velocity</h3>
                  <p className="text-xs text-[var(--color-text-secondary)]">This week</p>
                </div>
              </div>
              <div className="text-2xl font-bold text-[var(--color-text-primary)] mb-1">
                {activeContent.length}
              </div>
              <div className="text-xs text-[var(--color-text-secondary)]">
                Active projects in pipeline
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-green-500/10 to-transparent border-green-500/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-green-500/20 rounded-lg">
                  <Zap className="text-green-400" size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Engagement Rate</h3>
                  <p className="text-xs text-[var(--color-text-secondary)]">Last 30 days</p>
                </div>
              </div>
              <div className="text-2xl font-bold text-[var(--color-text-primary)] mb-1">
                {totalViews > 0 ? ((totalLikes / totalViews) * 100).toFixed(1) : '0.0'}%
              </div>
              <div className="text-xs text-[var(--color-text-secondary)]">
                Average across platforms
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Users className="text-purple-400" size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Team Activity</h3>
                  <p className="text-xs text-[var(--color-text-secondary)]">Last 7 days</p>
                </div>
              </div>
              <div className="text-2xl font-bold text-[var(--color-text-primary)] mb-1">
                {journalEntries.filter(entry => 
                  new Date(entry.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                ).length}
              </div>
              <div className="text-xs text-[var(--color-text-secondary)]">
                Journal entries logged
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-orange-500/10 to-transparent border-orange-500/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-orange-500/20 rounded-lg">
                  <Calendar className="text-orange-400" size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Content Calendar</h3>
                  <p className="text-xs text-[var(--color-text-secondary)]">Upcoming</p>
                </div>
              </div>
              <div className="text-2xl font-bold text-[var(--color-text-primary)] mb-1">
                {contentItems.filter(item => item.status === 'editing').length}
              </div>
              <div className="text-xs text-[var(--color-text-secondary)]">
                Ready to publish
              </div>
            </Card>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-8">Recent Activity</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Journal Entries */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[var(--color-accent-primary)]/10 rounded-lg">
                    <BookOpen className="text-[var(--color-accent-primary)]" size={18} />
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--color-text-primary)]">Creative Journal</h3>
                </div>
                <Link href="/journal">
                  <Button variant="ghost" className="text-sm hover:bg-[var(--color-border)]">
                    View All →
                  </Button>
                </Link>
              </div>
              <div className="space-y-4">
                {recentEntries.length > 0 ? (
                  recentEntries.map((entry) => (
                    <Card key={entry.id} className="group hover:shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all duration-300">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-[var(--color-accent-primary)] rounded-full"></div>
                          <p className="text-[var(--color-accent-primary)] font-medium text-sm">
                            {format(new Date(entry.date), 'MMM dd, yyyy')}
                          </p>
                        </div>
                      </div>
                      <p className="text-[var(--color-text-primary)] line-clamp-2 mb-3 leading-relaxed">{entry.output}</p>
                      <p className="text-[var(--color-text-secondary)] text-sm line-clamp-1">{entry.teamThoughts}</p>
                    </Card>
                  ))
                ) : (
                  <Card className="text-center py-12">
                    <BookOpen className="text-[var(--color-text-muted)] mx-auto mb-4" size={48} />
                    <p className="text-[var(--color-text-secondary)] mb-4">No journal entries yet</p>
                    <p className="text-[var(--color-text-muted)] text-sm">Start documenting your creative journey</p>
                  </Card>
                )}
              </div>
            </div>

            {/* Content in Progress */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#FF8C42]/10 rounded-lg">
                    <LayoutDashboard className="text-[#FF8C42]" size={18} />
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--color-text-primary)]">Content Pipeline</h3>
                </div>
                <Link href="/tracker">
                  <Button variant="ghost" className="text-sm hover:bg-[var(--color-border)]">
                    View All →
                  </Button>
                </Link>
              </div>
              <div className="space-y-4">
                {activeContent.length > 0 ? (
                  activeContent.slice(0, 5).map((item) => (
                    <Card key={item.id} className="group hover:shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all duration-300">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="text-[var(--color-text-primary)] font-medium mb-2">{item.productName}</h4>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xs px-2 py-1 rounded-full bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-primary)] font-medium">
                              {item.platform}
                            </span>
                            <span className="text-xs px-2 py-1 rounded-full bg-[var(--color-surface)] text-[var(--color-text-secondary)] capitalize font-medium">
                              {item.status}
                            </span>
                          </div>
                          <p className="text-[var(--color-text-secondary)] text-sm line-clamp-2">{item.progressNote}</p>
                        </div>
                      </div>
                    </Card>
                  ))
                ) : (
                  <Card className="text-center py-12">
                    <LayoutDashboard className="text-[var(--color-text-muted)] mx-auto mb-4" size={48} />
                    <p className="text-[var(--color-text-secondary)] mb-4">No active content</p>
                    <p className="text-[var(--color-text-muted)] text-sm">Add your first project to get started</p>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
