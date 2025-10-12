'use client';

import { useMemo, useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/Card';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { STORAGE_KEYS } from '@/lib/storage';
import { ContentItem } from '@/types';
import { Eye, Heart, MessageCircle, Activity } from 'lucide-react';

export default function AnalyticsPage() {
  const [, , isLoaded] = useLocalStorage<ContentItem[]>(
    STORAGE_KEYS.CONTENT_ITEMS,
    []
  );
  
  // Platform video stats state
  const [youtubeVideos, setYoutubeVideos] = useLocalStorage<Array<{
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
  
  const [tiktokVideos, setTiktokVideos] = useLocalStorage<Array<{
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
  
  const [xPosts, setXPosts] = useLocalStorage<Array<{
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
  
  const [instagramPosts, setInstagramPosts] = useLocalStorage<Array<{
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
  
  const [selectedPlatform, setSelectedPlatform] = useState('youtube');
  const [newVideo, setNewVideo] = useState({
    title: '',
    videoId: '',
    link: '',
    views: '',
    likes: '',
    comments: '',
    replies: ''
  });

  // Handle saving video stats
  const handleSaveVideo = () => {
    if (!newVideo.title || !newVideo.views || !newVideo.likes) {
      alert('Please fill in at least title, views, and likes');
      return;
    }

    const baseData = {
      id: Date.now().toString(),
      title: newVideo.title,
      link: newVideo.link || '',
      views: parseInt(newVideo.views) || 0,
      likes: parseInt(newVideo.likes) || 0,
      comments: parseInt(newVideo.comments) || 0,
      lastUpdated: new Date().toISOString()
    };

    switch (selectedPlatform) {
      case 'youtube':
        const youtubeData = {
          ...baseData,
          videoId: newVideo.videoId || 'KcD5X6KPv3Q',
          replies: parseInt(newVideo.replies) || 0
        };
        setYoutubeVideos([...youtubeVideos, youtubeData]);
        break;
      case 'tiktok':
        const tiktokData = {
          ...baseData,
          videoId: newVideo.videoId || '',
          shares: parseInt(newVideo.replies) || 0
        };
        setTiktokVideos([...tiktokVideos, tiktokData]);
        break;
      case 'x':
        const xData = {
          ...baseData,
          postId: newVideo.videoId || '',
          reposts: parseInt(newVideo.replies) || 0
        };
        setXPosts([...xPosts, xData]);
        break;
      case 'instagram':
        const instagramData = {
          ...baseData,
          postId: newVideo.videoId || '',
          shares: parseInt(newVideo.replies) || 0
        };
        setInstagramPosts([...instagramPosts, instagramData]);
        break;
    }
    
    // Reset form
    setNewVideo({
      title: '',
      videoId: '',
      link: '',
      views: '',
      likes: '',
      comments: '',
      replies: ''
    });
  };

  // Handle editing video stats
  const handleEditVideo = (videoId: string) => {
    const video = youtubeVideos.find(v => v.videoId === videoId);
    if (video) {
      setNewVideo({
        title: video.title,
        videoId: video.videoId,
        link: video.link || '',
        views: video.views.toString(),
        likes: video.likes.toString(),
        comments: video.comments.toString(),
        replies: video.replies.toString()
      });
      // Remove the old entry
      setYoutubeVideos(youtubeVideos.filter(v => v.videoId !== videoId));
    }
  };

  // Handle deleting video
  const handleDeleteVideo = (videoId: string) => {
    setYoutubeVideos(youtubeVideos.filter(v => v.videoId !== videoId));
  };

  const analytics = useMemo(() => {

    // Aggregate social media platform stats
    const youtubeTotalViews = youtubeVideos.reduce((sum, video) => sum + video.views, 0);
    const youtubeTotalLikes = youtubeVideos.reduce((sum, video) => sum + video.likes, 0);
    const youtubeTotalComments = youtubeVideos.reduce((sum, video) => sum + video.comments, 0);
    const youtubeTotalReplies = youtubeVideos.reduce((sum, video) => sum + video.replies, 0);

    const tiktokTotalViews = tiktokVideos.reduce((sum, video) => sum + video.views, 0);
    const tiktokTotalLikes = tiktokVideos.reduce((sum, video) => sum + video.likes, 0);
    const tiktokTotalComments = tiktokVideos.reduce((sum, video) => sum + video.comments, 0);
    const tiktokTotalShares = tiktokVideos.reduce((sum, video) => sum + video.shares, 0);

    const xTotalViews = xPosts.reduce((sum, post) => sum + post.views, 0);
    const xTotalLikes = xPosts.reduce((sum, post) => sum + post.likes, 0);
    const xTotalComments = xPosts.reduce((sum, post) => sum + post.comments, 0);
    const xTotalReposts = xPosts.reduce((sum, post) => sum + post.reposts, 0);

    const instagramTotalViews = instagramPosts.reduce((sum, post) => sum + post.views, 0);
    const instagramTotalLikes = instagramPosts.reduce((sum, post) => sum + post.likes, 0);
    const instagramTotalComments = instagramPosts.reduce((sum, post) => sum + post.comments, 0);
    const instagramTotalShares = instagramPosts.reduce((sum, post) => sum + post.shares, 0);

    // Total stats (only from manually entered social media data)
    const totalViews = youtubeTotalViews + tiktokTotalViews + xTotalViews + instagramTotalViews;
    const totalLikes = youtubeTotalLikes + tiktokTotalLikes + xTotalLikes + instagramTotalLikes;
    const totalComments = youtubeTotalComments + tiktokTotalComments + xTotalComments + instagramTotalComments;
    const totalReplies = youtubeTotalReplies + tiktokTotalShares + xTotalReposts + instagramTotalShares;

    return {
      totalViews,
      totalLikes,
      totalComments,
      totalReplies,
    };
  }, [youtubeVideos, tiktokVideos, xPosts, instagramPosts]);

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen">
        <Navigation />
        <main className="ml-64 flex-1 p-8 flex items-center justify-center">
          <div className="text-white/50">Loading...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Navigation />
      
      <main className="ml-64 flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Analytics</h1>
          <p className="text-white/60">
            Track performance metrics and engagement across platforms
          </p>
        </div>

        {/* Key Metrics - AT THE TOP */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#00B4FF]/10 rounded-xl">
                <Eye className="text-[#00B4FF]" size={24} />
              </div>
              <div>
                <p className="text-white/60 text-sm">Total Views</p>
                <p className="text-3xl font-bold text-white">{analytics.totalViews.toLocaleString()}</p>
              </div>
            </div>
          </Card>

          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#FF8C42]/10 rounded-xl">
                <Heart className="text-[#FF8C42]" size={24} />
              </div>
              <div>
                <p className="text-white/60 text-sm">Total Likes</p>
                <p className="text-3xl font-bold text-white">{analytics.totalLikes.toLocaleString()}</p>
              </div>
            </div>
          </Card>

          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-500/10 rounded-xl">
                <MessageCircle className="text-purple-400" size={24} />
              </div>
              <div>
                <p className="text-white/60 text-sm">Total Comments</p>
                <p className="text-3xl font-bold text-white">{analytics.totalComments.toLocaleString()}</p>
              </div>
            </div>
          </Card>

          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-500/10 rounded-xl">
                <Activity className="text-green-400" size={24} />
              </div>
              <div>
                <p className="text-white/60 text-sm">Engagement Actions</p>
                <p className="text-3xl font-bold text-white">{analytics.totalReplies.toLocaleString()}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Highest Performing Content */}
        {(youtubeVideos.length > 0 || tiktokVideos.length > 0 || xPosts.length > 0 || instagramPosts.length > 0) && (
          <Card glow className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">🏆 Highest Performing Content</h2>
            <div className="space-y-4">
              {[
                ...youtubeVideos.map(v => ({ ...v, platform: 'YouTube', emoji: '📺', color: '#FF0000', id: `yt-${v.id}`, engagement: v.replies })),
                ...tiktokVideos.map(v => ({ ...v, platform: 'TikTok', emoji: '🎵', color: '#69C9D0', id: `tt-${v.id}`, engagement: v.shares })),
                ...xPosts.map(p => ({ ...p, platform: 'X', emoji: '🐦', color: '#1DA1F2', id: `x-${p.id}`, engagement: p.reposts })),
                ...instagramPosts.map(p => ({ ...p, platform: 'Instagram', emoji: '📸', color: '#E4405F', id: `ig-${p.id}`, engagement: p.shares }))
              ]
                .sort((a, b) => b.views - a.views)
                .slice(0, 10)
                .map((content, index) => (
                  <div key={content.id} className="p-4 bg-[#0B0B0B] rounded-lg hover:bg-[#0B0B0B]/80 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl font-bold text-white/40">#{index + 1}</span>
                          <span className="text-xl">{content.emoji}</span>
                          <h3 className="text-lg font-semibold text-white">{content.title}</h3>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 bg-white/10 rounded text-xs text-white/80" style={{ borderLeft: `3px solid ${content.color}` }}>
                            {content.platform}
                          </span>
                          {content.platform === 'YouTube' && 'videoId' in content && content.videoId && (
                            <a 
                              href={`https://www.youtube.com/watch?v=${content.videoId}`} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-[#00B4FF] text-xs hover:underline"
                            >
                              Watch →
                            </a>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-4 text-center">
                        <div>
                          <div className="text-[#00B4FF] font-bold text-lg">{content.views.toLocaleString()}</div>
                          <div className="text-white/60 text-xs">Views</div>
                        </div>
                        <div>
                          <div className="text-[#FF8C42] font-bold text-lg">{content.likes.toLocaleString()}</div>
                          <div className="text-white/60 text-xs">Likes</div>
                        </div>
                        <div>
                          <div className="text-white font-bold text-lg">{content.comments.toLocaleString()}</div>
                          <div className="text-white/60 text-xs">Comments</div>
                        </div>
                        <div>
                          <div className="text-[#00FF88] font-bold text-lg">{content.engagement.toLocaleString()}</div>
                          <div className="text-white/60 text-xs">
                            {content.platform === 'YouTube' ? 'Replied' : 
                             content.platform === 'X' ? 'Reposts' : 
                             'Shares'}
                          </div>
                        </div>
                      </div>
                    </div>
                    {content.views > 0 && (
                      <div className="mt-2 text-sm text-white/60">
                        Engagement Rate: <span className="text-[#00B4FF] font-semibold">
                          {((content.likes / content.views) * 100).toFixed(2)}%
                        </span>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </Card>
        )}
        
        {/* Social Media Stats Entry */}
        <Card glow className="mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">📱 Social Media Stats Entry</h3>
          <p className="text-white/60 mb-4">
            Document the public stats from your Hardware Nation content across all platforms.
          </p>
          
          <div className="mb-4">
            <label className="text-white/80 text-sm mb-2 block">Platform</label>
            <select 
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
              className="w-full px-3 py-2 bg-[#0B0B0B] border border-white/10 rounded-lg text-white"
            >
              <option value="youtube">📺 YouTube</option>
              <option value="tiktok">🎵 TikTok</option>
              <option value="x">🐦 X (Twitter)</option>
              <option value="instagram">📸 Instagram</option>
            </select>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-white/80 text-sm">Content Title</label>
              <input 
                type="text" 
                placeholder="e.g., Nothing Phone 3 Review"
                value={newVideo.title}
                onChange={(e) => setNewVideo({...newVideo, title: e.target.value})}
                className="w-full px-3 py-2 bg-[#0B0B0B] border border-white/10 rounded-lg text-white placeholder-white/40"
              />
            </div>
            <div className="space-y-2">
              <label className="text-white/80 text-sm">
                {selectedPlatform === 'youtube' ? 'Video ID' : 
                 selectedPlatform === 'tiktok' ? 'Video ID' : 
                 'Post ID'} (optional)
              </label>
              <input 
                type="text" 
                placeholder={selectedPlatform === 'youtube' ? 'e.g., KcD5X6KPv3Q' : 
                            selectedPlatform === 'tiktok' ? 'e.g., video_id' : 
                            'e.g., post_id'}
                value={newVideo.videoId}
                onChange={(e) => setNewVideo({...newVideo, videoId: e.target.value})}
                className="w-full px-3 py-2 bg-[#0B0B0B] border border-white/10 rounded-lg text-white placeholder-white/40"
              />
            </div>
            <div className="space-y-2">
              <label className="text-white/80 text-sm">Link / URL</label>
              <input 
                type="url" 
                placeholder={selectedPlatform === 'youtube' ? 'https://www.youtube.com/watch?v=...' : 
                            selectedPlatform === 'tiktok' ? 'https://www.tiktok.com/@...' : 
                            selectedPlatform === 'x' ? 'https://x.com/.../status/...' :
                            'https://www.instagram.com/p/...'}
                value={newVideo.link}
                onChange={(e) => setNewVideo({...newVideo, link: e.target.value})}
                className="w-full px-3 py-2 bg-[#0B0B0B] border border-white/10 rounded-lg text-white placeholder-white/40"
              />
            </div>
            <div className="space-y-2">
              <label className="text-white/80 text-sm">Views</label>
              <input 
                type="number" 
                placeholder="e.g., 12500"
                value={newVideo.views}
                onChange={(e) => setNewVideo({...newVideo, views: e.target.value})}
                className="w-full px-3 py-2 bg-[#0B0B0B] border border-white/10 rounded-lg text-white placeholder-white/40"
              />
            </div>
            <div className="space-y-2">
              <label className="text-white/80 text-sm">Likes</label>
              <input 
                type="number" 
                placeholder="e.g., 450"
                value={newVideo.likes}
                onChange={(e) => setNewVideo({...newVideo, likes: e.target.value})}
                className="w-full px-3 py-2 bg-[#0B0B0B] border border-white/10 rounded-lg text-white placeholder-white/40"
              />
            </div>
            <div className="space-y-2">
              <label className="text-white/80 text-sm">Comments</label>
              <input 
                type="number" 
                placeholder="e.g., 25"
                value={newVideo.comments}
                onChange={(e) => setNewVideo({...newVideo, comments: e.target.value})}
                className="w-full px-3 py-2 bg-[#0B0B0B] border border-white/10 rounded-lg text-white placeholder-white/40"
              />
            </div>
            <div className="space-y-2">
              <label className="text-white/80 text-sm">
                {selectedPlatform === 'youtube' ? 'Comments Replied To' :
                 selectedPlatform === 'tiktok' ? 'Shares' :
                 selectedPlatform === 'x' ? 'Reposts' :
                 'Shares'}
              </label>
              <input 
                type="number" 
                placeholder="e.g., 15"
                value={newVideo.replies}
                onChange={(e) => setNewVideo({...newVideo, replies: e.target.value})}
                className="w-full px-3 py-2 bg-[#0B0B0B] border border-white/10 rounded-lg text-white placeholder-white/40"
              />
            </div>
          </div>
          
          <div className="mt-4 flex gap-3">
            <button 
              onClick={handleSaveVideo}
              className="px-4 py-2 bg-[#00B4FF] text-white rounded-lg hover:bg-[#00B4FF]/80 transition-colors"
            >
              Add {selectedPlatform === 'youtube' ? 'Video' : 
                   selectedPlatform === 'tiktok' ? 'Video' : 
                   'Post'} Stats
            </button>
            <button 
              onClick={() => setNewVideo({title: '', videoId: '', link: '', views: '', likes: '', comments: '', replies: ''})}
              className="px-4 py-2 bg-[#121212] border border-white/20 text-white rounded-lg hover:bg-[#121212]/80 transition-colors"
            >
              Clear Form
            </button>
          </div>
          
          <div className="mt-4 p-3 bg-[#0B0B0B] rounded-lg">
            <p className="text-white/60 text-sm">
              💡 <strong>Tip:</strong> Just check your YouTube channel, copy the public numbers, and paste them here. 
              It&apos;s not scraping - just documenting what&apos;s already public!
            </p>
          </div>
        </Card>

        {/* YouTube Videos */}
        {youtubeVideos.length > 0 && (
          <Card glow className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">📺 YouTube Videos</h3>
            <div className="space-y-4">
              {youtubeVideos.map((video) => (
                <div key={video.id} className="p-4 bg-[#0B0B0B] rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
                    <div className="md:col-span-2">
                      <h4 className="text-white font-medium mb-1">{video.title}</h4>
                      <p className="text-white/60 text-sm">ID: {video.videoId}</p>
                      {video.link ? (
                        <a 
                          href={video.link} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-[#00B4FF] text-xs hover:underline"
                        >
                          Watch on YouTube →
                        </a>
                      ) : (
                        <a 
                          href={`https://www.youtube.com/watch?v=${video.videoId}`} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-[#00B4FF] text-xs hover:underline"
                        >
                          Watch on YouTube →
                        </a>
                      )}
                      <p className="text-white/40 text-xs mt-1">
                        Updated: {new Date(video.lastUpdated).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center md:col-span-2">
                      <div>
                        <div className="text-[#00B4FF] font-bold">{video.views.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Views</div>
                      </div>
                      <div>
                        <div className="text-[#FF8C42] font-bold">{video.likes.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Likes</div>
                      </div>
                      <div>
                        <div className="text-white font-bold">{video.comments.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Comments</div>
                      </div>
                      <div>
                        <div className="text-[#00FF88] font-bold">{video.replies.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Replied</div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 md:col-span-1">
                      <button 
                        onClick={() => handleEditVideo(video.videoId)}
                        className="px-3 py-1 bg-[#FF8C42] text-white rounded text-xs hover:bg-[#FF8C42]/80 transition-colors"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDeleteVideo(video.videoId)}
                        className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* TikTok Videos */}
        {tiktokVideos.length > 0 && (
          <Card glow className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">🎵 TikTok Videos</h3>
            <div className="space-y-4">
              {tiktokVideos.map((video) => (
                <div key={video.id} className="p-4 bg-[#0B0B0B] rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
                    <div className="md:col-span-2">
                      <h4 className="text-white font-medium mb-1">{video.title}</h4>
                      <p className="text-white/60 text-sm">ID: {video.videoId}</p>
                      <p className="text-white/40 text-xs mt-1">
                        Updated: {new Date(video.lastUpdated).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center md:col-span-2">
                      <div>
                        <div className="text-[#00B4FF] font-bold">{video.views.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Views</div>
                      </div>
                      <div>
                        <div className="text-[#FF8C42] font-bold">{video.likes.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Likes</div>
                      </div>
                      <div>
                        <div className="text-white font-bold">{video.comments.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Comments</div>
                      </div>
                      <div>
                        <div className="text-[#00FF88] font-bold">{video.shares.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Shares</div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 md:col-span-1">
                      <button className="px-3 py-1 bg-[#FF8C42] text-white rounded text-xs hover:bg-[#FF8C42]/80 transition-colors">
                        Edit
                      </button>
                      <button className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700 transition-colors">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* X Posts */}
        {xPosts.length > 0 && (
          <Card glow className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">🐦 X (Twitter) Posts</h3>
            <div className="space-y-4">
              {xPosts.map((post) => (
                <div key={post.id} className="p-4 bg-[#0B0B0B] rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
                    <div className="md:col-span-2">
                      <h4 className="text-white font-medium mb-1">{post.title}</h4>
                      <p className="text-white/60 text-sm">ID: {post.postId}</p>
                      <p className="text-white/40 text-xs mt-1">
                        Updated: {new Date(post.lastUpdated).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center md:col-span-2">
                      <div>
                        <div className="text-[#00B4FF] font-bold">{post.views.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Views</div>
                      </div>
                      <div>
                        <div className="text-[#FF8C42] font-bold">{post.likes.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Likes</div>
                      </div>
                      <div>
                        <div className="text-white font-bold">{post.comments.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Comments</div>
                      </div>
                      <div>
                        <div className="text-[#00FF88] font-bold">{post.reposts.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Reposts</div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 md:col-span-1">
                      <button className="px-3 py-1 bg-[#FF8C42] text-white rounded text-xs hover:bg-[#FF8C42]/80 transition-colors">
                        Edit
                      </button>
                      <button className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700 transition-colors">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Instagram Posts */}
        {instagramPosts.length > 0 && (
          <Card glow className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">📸 Instagram Posts</h3>
            <div className="space-y-4">
              {instagramPosts.map((post) => (
                <div key={post.id} className="p-4 bg-[#0B0B0B] rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
                    <div className="md:col-span-2">
                      <h4 className="text-white font-medium mb-1">{post.title}</h4>
                      <p className="text-white/60 text-sm">ID: {post.postId}</p>
                      <p className="text-white/40 text-xs mt-1">
                        Updated: {new Date(post.lastUpdated).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center md:col-span-2">
                      <div>
                        <div className="text-[#00B4FF] font-bold">{post.views.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Views</div>
                      </div>
                      <div>
                        <div className="text-[#FF8C42] font-bold">{post.likes.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Likes</div>
                      </div>
                      <div>
                        <div className="text-white font-bold">{post.comments.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Comments</div>
                      </div>
                      <div>
                        <div className="text-[#00FF88] font-bold">{post.shares.toLocaleString()}</div>
                        <div className="text-white/60 text-xs">Shares</div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 md:col-span-1">
                      <button className="px-3 py-1 bg-[#FF8C42] text-white rounded text-xs hover:bg-[#FF8C42]/80 transition-colors">
                        Edit
                      </button>
                      <button className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700 transition-colors">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

      </main>
    </div>
  );
}
