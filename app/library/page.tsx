'use client';

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Plus, Edit, Trash2, ExternalLink, Eye, Heart, Filter } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { ReferenceVideo, Platform } from '@/types';
import { STORAGE_KEYS } from '@/lib/storage';
import { format } from 'date-fns';

const PLATFORMS: Platform[] = ['TikTok', 'Instagram', 'YouTube'];

export default function LibraryPage() {
  const [referenceVideos, setReferenceVideos, isLoaded] = useLocalStorage<ReferenceVideo[]>(
    STORAGE_KEYS.REFERENCE_VIDEOS,
    []
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<ReferenceVideo | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    thumbnailUrl: '',
    creator: '',
    handle: '',
    productTopic: '',
    platform: 'TikTok' as Platform,
    views: 0,
    likes: 0,
    uploadedDate: format(new Date(), 'yyyy-MM-dd'),
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingVideo) {
      setReferenceVideos(referenceVideos.map(video => 
        video.id === editingVideo.id 
          ? { ...video, ...formData, views: Number(formData.views), likes: Number(formData.likes) }
          : video
      ));
    } else {
      const newVideo: ReferenceVideo = {
        id: Date.now().toString(),
        ...formData,
        views: Number(formData.views),
        likes: Number(formData.likes),
      };
      setReferenceVideos([newVideo, ...referenceVideos]);
    }

    resetForm();
    setIsModalOpen(false);
  };

  const resetForm = () => {
    setFormData({
      thumbnailUrl: '',
      creator: '',
      handle: '',
      productTopic: '',
      platform: 'TikTok',
      views: 0,
      likes: 0,
      uploadedDate: format(new Date(), 'yyyy-MM-dd'),
      notes: '',
    });
    setEditingVideo(null);
  };

  const handleEdit = (video: ReferenceVideo) => {
    setEditingVideo(video);
    setFormData({
      thumbnailUrl: video.thumbnailUrl,
      creator: video.creator,
      handle: video.handle,
      productTopic: video.productTopic,
      platform: video.platform,
      views: video.views,
      likes: video.likes,
      uploadedDate: video.uploadedDate,
      notes: video.notes || '',
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this reference video?')) {
      setReferenceVideos(referenceVideos.filter(video => video.id !== id));
    }
  };

  // Filter videos
  const filteredVideos = referenceVideos.filter(video => {
    const matchesPlatform = selectedPlatform === 'All' || video.platform === selectedPlatform;
    const matchesSearch = searchQuery === '' || 
      video.creator.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.productTopic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.handle.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesPlatform && matchesSearch;
  });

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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Reference Library</h1>
            <p className="text-white/60">
              Curated collection of inspirational short-form content
            </p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus size={20} className="mr-2" />
            Add Reference
          </Button>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search by creator, product, or handle..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="text-white/50" size={20} />
            {['All', ...PLATFORMS].map((platform) => (
              <Button
                key={platform}
                variant={selectedPlatform === platform ? 'primary' : 'ghost'}
                onClick={() => setSelectedPlatform(platform as Platform | 'All')}
                className="text-sm"
              >
                {platform}
              </Button>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        {filteredVideos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video) => (
              <Card key={video.id} glow>
                <div className="space-y-4">
                  {/* Thumbnail */}
                  <div className="aspect-video bg-[#0B0B0B] rounded-xl overflow-hidden relative group">
                    {video.thumbnailUrl ? (
                      <img 
                        src={video.thumbnailUrl} 
                        alt={video.productTopic}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/30">
                        No thumbnail
                      </div>
                    )}
                    <div className="absolute top-2 right-2">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-[#00B4FF] text-white">
                        {video.platform}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div>
                    <h3 className="text-white font-semibold mb-1 line-clamp-1">
                      {video.productTopic}
                    </h3>
                    <p className="text-white/60 text-sm mb-2">
                      by {video.creator} <span className="text-[#00B4FF]">@{video.handle}</span>
                    </p>
                    <div className="flex items-center gap-4 text-sm text-white/50 mb-3">
                      <div className="flex items-center gap-1">
                        <Eye size={14} />
                        <span>{video.views.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart size={14} />
                        <span>{video.likes.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>{format(new Date(video.uploadedDate), 'MMM dd, yyyy')}</span>
                      </div>
                    </div>
                    {video.notes && (
                      <p className="text-white/50 text-sm line-clamp-2 mb-3">
                        {video.notes}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-3 border-t border-white/5">
                    <Button
                      variant="ghost"
                      className="flex-1 text-sm"
                      onClick={() => handleEdit(video)}
                    >
                      <Edit size={14} className="mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      className="flex-1 text-sm text-red-400 hover:text-red-300"
                      onClick={() => handleDelete(video.id)}
                    >
                      <Trash2 size={14} className="mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <div className="text-center py-12">
              <ExternalLink className="mx-auto mb-4 text-white/30" size={48} />
              <h3 className="text-xl font-semibold text-white mb-2">
                {searchQuery || selectedPlatform !== 'All' 
                  ? 'No videos match your filters'
                  : 'No reference videos yet'
                }
              </h3>
              <p className="text-white/50 mb-6">
                {searchQuery || selectedPlatform !== 'All'
                  ? 'Try adjusting your search or filters'
                  : 'Start building your inspiration library'
                }
              </p>
              {!searchQuery && selectedPlatform === 'All' && (
                <Button onClick={() => setIsModalOpen(true)}>
                  <Plus size={20} className="mr-2" />
                  Add First Reference
                </Button>
              )}
            </div>
          </Card>
        )}

        {/* Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            resetForm();
          }}
          title={editingVideo ? 'Edit Reference Video' : 'Add Reference Video'}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Thumbnail URL"
              placeholder="https://..."
              value={formData.thumbnailUrl}
              onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
              type="url"
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Creator Name"
                placeholder="e.g., Marques Brownlee"
                value={formData.creator}
                onChange={(e) => setFormData({ ...formData, creator: e.target.value })}
                required
              />

              <Input
                label="Handle"
                placeholder="e.g., mkbhd"
                value={formData.handle}
                onChange={(e) => setFormData({ ...formData, handle: e.target.value })}
                required
              />
            </div>

            <Input
              label="Product / Topic"
              placeholder="e.g., iPhone 15 Pro Review"
              value={formData.productTopic}
              onChange={(e) => setFormData({ ...formData, productTopic: e.target.value })}
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm text-white/70 font-medium">Platform</label>
                <select
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value as Platform })}
                  className="bg-[#0B0B0B] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00B4FF] focus:ring-1 focus:ring-[#00B4FF]/50"
                  required
                >
                  {PLATFORMS.map(platform => (
                    <option key={platform} value={platform}>{platform}</option>
                  ))}
                </select>
              </div>

              <Input
                type="date"
                label="Uploaded Date"
                value={formData.uploadedDate}
                onChange={(e) => setFormData({ ...formData, uploadedDate: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                type="number"
                label="Views"
                placeholder="0"
                value={formData.views}
                onChange={(e) => setFormData({ ...formData, views: Number(e.target.value) })}
                min="0"
                required
              />

              <Input
                type="number"
                label="Likes"
                placeholder="0"
                value={formData.likes}
                onChange={(e) => setFormData({ ...formData, likes: Number(e.target.value) })}
                min="0"
                required
              />
            </div>

            <Textarea
              label="Notes (optional)"
              placeholder="Why is this video inspiring? What techniques stand out?"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
            />

            <div className="flex gap-3">
              <Button type="submit" className="flex-1">
                {editingVideo ? 'Update Reference' : 'Add Reference'}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Modal>
      </main>
    </div>
  );
}

