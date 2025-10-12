'use client';

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Plus, Edit, Trash2, ExternalLink, TrendingUp, Lightbulb } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { ContentItem, ContentStatus, Platform, IdeaCard } from '@/types';
import { STORAGE_KEYS } from '@/lib/storage';

const STATUSES: { value: ContentStatus; label: string; color: string }[] = [
  { value: 'idea', label: 'Idea', color: '#6B7280' },
  { value: 'scripted', label: 'Scripted', color: '#8B5CF6' },
  { value: 'filmed', label: 'Filmed', color: '#F59E0B' },
  { value: 'editing', label: 'Editing', color: '#00B4FF' },
  { value: 'posted', label: 'Posted', color: '#10B981' },
];

const PLATFORMS: Platform[] = ['TikTok', 'Instagram', 'YouTube'];

export default function TrackerPage() {
  const [contentItems, setContentItems, isLoaded] = useLocalStorage<ContentItem[]>(
    STORAGE_KEYS.CONTENT_ITEMS,
    []
  );
  const [ideaCards] = useLocalStorage<IdeaCard[]>(STORAGE_KEYS.IDEA_CARDS, []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ContentItem | null>(null);
  const [formData, setFormData] = useState({
    platform: 'TikTok' as Platform,
    productName: '',
    status: 'idea' as ContentStatus,
    progressNote: '',
    views: 0,
    likes: 0,
    comments: 0,
    completionRate: 0,
    postUrl: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingItem) {
      setContentItems(contentItems.map(item => 
        item.id === editingItem.id 
          ? { 
              ...item, 
              ...formData,
              metrics: {
                views: Number(formData.views),
                likes: Number(formData.likes),
                comments: Number(formData.comments),
                completionRate: Number(formData.completionRate),
              }
            }
          : item
      ));
    } else {
      const newItem: ContentItem = {
        id: Date.now().toString(),
        platform: formData.platform,
        productName: formData.productName,
        status: formData.status,
        progressNote: formData.progressNote,
        metrics: {
          views: Number(formData.views),
          likes: Number(formData.likes),
          comments: Number(formData.comments),
          completionRate: Number(formData.completionRate),
        },
        postUrl: formData.postUrl || undefined,
        createdAt: new Date().toISOString(),
      };
      setContentItems([...contentItems, newItem]);
    }

    resetForm();
    setIsModalOpen(false);
  };

  const resetForm = () => {
    setFormData({
      platform: 'TikTok',
      productName: '',
      status: 'idea',
      progressNote: '',
      views: 0,
      likes: 0,
      comments: 0,
      completionRate: 0,
      postUrl: '',
    });
    setEditingItem(null);
  };

  const handleEdit = (item: ContentItem) => {
    setEditingItem(item);
    setFormData({
      platform: item.platform,
      productName: item.productName,
      status: item.status,
      progressNote: item.progressNote,
      views: item.metrics.views,
      likes: item.metrics.likes,
      comments: item.metrics.comments,
      completionRate: item.metrics.completionRate,
      postUrl: item.postUrl || '',
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this content item?')) {
      setContentItems(contentItems.filter(item => item.id !== id));
    }
  };

  const handleStatusChange = (itemId: string, newStatus: ContentStatus) => {
    setContentItems(contentItems.map(item => 
      item.id === itemId ? { ...item, status: newStatus } : item
    ));
  };


  const getItemsByStatus = (status: ContentStatus) => {
    return contentItems.filter(item => item.status === status);
  };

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
            <h1 className="text-4xl font-bold text-white mb-2">Content Pipeline</h1>
            <p className="text-white/60">
              Manage your short-form content pipeline from idea to post
            </p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus size={20} className="mr-2" />
              Add Content
            </Button>
            
            {ideaCards.length > 0 && (
              <Button 
                variant="secondary" 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2"
              >
                <Lightbulb size={20} />
                Add from Idea ({ideaCards.length})
              </Button>
            )}
          </div>
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-5 gap-6 pb-8">
          {STATUSES.map((status) => {
            const items = getItemsByStatus(status.value);
            
            return (
              <div key={status.value} className="flex flex-col">
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: status.color }}
                    />
                    <h3 className="text-lg font-semibold text-white">
                      {status.label}
                    </h3>
                    <span className="text-white/50 text-sm">
                      {items.length}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 flex-1">
                  {items.map((item) => (
                    <Card key={item.id} className="cursor-pointer hover:border-white/20">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="text-white font-medium mb-2">
                              {item.productName}
                            </h4>
                            <span 
                              className="text-xs px-2 py-1 rounded-full"
                              style={{ 
                                backgroundColor: `${status.color}20`,
                                color: status.color 
                              }}
                            >
                              {item.platform}
                            </span>
                          </div>
                        </div>

                        <div className="text-sm text-white/60">
                          <p className="flex items-start gap-1">
                            <span className="text-white/40">📝</span>
                            <span className="flex-1">{item.progressNote || 'No progress notes'}</span>
                          </p>
                        </div>

                        {status.value === 'posted' && (
                          <div className="flex items-center gap-2 text-xs text-white/50">
                            <TrendingUp size={12} />
                            <span>{item.metrics.views.toLocaleString()} views</span>
                          </div>
                        )}

                        <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                          <select
                                value={item.status}
                                onChange={(e) => handleStatusChange(item.id, e.target.value as ContentStatus)}
                                className="flex-1 text-xs bg-[#0B0B0B] border border-white/10 rounded px-2 py-1 text-white"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {STATUSES.map(s => (
                                  <option key={s.value} value={s.value}>
                                    {s.label}
                                  </option>
                                ))}
                              </select>
                              <Button
                                variant="ghost"
                                className="p-1 text-xs"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEdit(item);
                                }}
                              >
                                <Edit size={14} />
                              </Button>
                              <Button
                                variant="ghost"
                                className="p-1 text-xs text-red-400"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDelete(item.id);
                                }}
                              >
                                <Trash2 size={14} />
                              </Button>
                        </div>

                        {item.postUrl && (
                          <a
                            href={item.postUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-xs text-[#00B4FF] hover:text-[#0095d9]"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ExternalLink size={12} />
                            View Post
                          </a>
                        )}
                      </div>
                    </Card>
                  ))}

                  {items.length === 0 && (
                    <div className="text-center py-8 text-white/30 text-sm">
                      No items
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            resetForm();
          }}
          title={editingItem ? 'Edit Content' : 'Add Content'}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Product Name"
              placeholder="e.g., Nothing Phone 3 Unboxing"
              value={formData.productName}
              onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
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

              <div className="flex flex-col gap-2">
                <label className="text-sm text-white/70 font-medium">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as ContentStatus })}
                  className="bg-[#0B0B0B] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00B4FF] focus:ring-1 focus:ring-[#00B4FF]/50"
                  required
                >
                  {STATUSES.map(status => (
                    <option key={status.value} value={status.value}>{status.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <Textarea
              label="Progress Notes"
              placeholder="e.g., Waiting for shipment of lighting equipment, Received Nothing Phone, Script approved by team..."
              value={formData.progressNote}
              onChange={(e) => setFormData({ ...formData, progressNote: e.target.value })}
              rows={3}
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                type="number"
                label="Views"
                placeholder="0"
                value={formData.views}
                onChange={(e) => setFormData({ ...formData, views: Number(e.target.value) })}
                min="0"
              />

              <Input
                type="number"
                label="Likes"
                placeholder="0"
                value={formData.likes}
                onChange={(e) => setFormData({ ...formData, likes: Number(e.target.value) })}
                min="0"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                type="number"
                label="Comments"
                placeholder="0"
                value={formData.comments}
                onChange={(e) => setFormData({ ...formData, comments: Number(e.target.value) })}
                min="0"
              />

              <Input
                type="number"
                label="Completion Rate (%)"
                placeholder="0"
                value={formData.completionRate}
                onChange={(e) => setFormData({ ...formData, completionRate: Number(e.target.value) })}
                min="0"
                max="100"
              />
            </div>

            <Input
              label="Post URL (optional)"
              placeholder="https://..."
              value={formData.postUrl}
              onChange={(e) => setFormData({ ...formData, postUrl: e.target.value })}
              type="url"
            />

            <div className="flex gap-3">
              <Button type="submit" className="flex-1">
                {editingItem ? 'Update Content' : 'Add Content'}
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
