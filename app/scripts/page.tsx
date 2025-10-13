'use client';

import { useState, useMemo } from 'react';
import { Plus, FileText, Filter, Search, Clock, User, Eye, Edit3, Trash2, Copy } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { STORAGE_KEYS } from '@/lib/storage';
import { ContentScript } from '@/types';
import { Navigation } from '@/components/Navigation';
import { format } from 'date-fns';

const SCRIPT_TYPES = ['short-form', 'long-form', 'review', 'tutorial', 'unboxing'] as const;
const SCRIPT_STATUSES = ['draft', 'review', 'approved', 'filming', 'published'] as const;
const PLATFORMS = ['YouTube', 'TikTok', 'Instagram'] as const;

const statusColors = {
  draft: 'text-gray-400 bg-gray-500/20',
  review: 'text-yellow-400 bg-yellow-500/20',
  approved: 'text-blue-400 bg-blue-500/20',
  filming: 'text-purple-400 bg-purple-500/20',
  published: 'text-green-400 bg-green-500/20',
};

const typeColors = {
  'short-form': 'text-pink-400 bg-pink-500/20',
  'long-form': 'text-blue-400 bg-blue-500/20',
  'review': 'text-orange-400 bg-orange-500/20',
  'tutorial': 'text-green-400 bg-green-500/20',
  'unboxing': 'text-purple-400 bg-purple-500/20',
};

export default function ScriptsPage() {
  const [scripts, setScripts] = useLocalStorage<ContentScript[]>(STORAGE_KEYS.CONTENT_SCRIPTS, []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingScript, setEditingScript] = useState<ContentScript | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  
  const [newScript, setNewScript] = useState<{
    title: string;
    type: 'short-form' | 'long-form' | 'review' | 'tutorial' | 'unboxing';
    platform: 'YouTube' | 'TikTok' | 'Instagram';
    status: 'draft' | 'review' | 'approved' | 'filming' | 'published';
    content: string;
    duration: string;
    keywords: string;
    notes: string;
    assignedTo: string;
  }>({
    title: '',
    type: 'short-form',
    platform: 'YouTube',
    status: 'draft',
    content: '',
    duration: '',
    keywords: '',
    notes: '',
    assignedTo: '',
  });

  const filteredScripts = useMemo(() => {
    return scripts.filter(script => {
      const matchesSearch = script.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           script.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || script.status === statusFilter;
      const matchesType = typeFilter === 'all' || script.type === typeFilter;
      
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [scripts, searchTerm, statusFilter, typeFilter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newScript.title.trim() || !newScript.content.trim()) return;

    const now = new Date().toISOString();
    const script: ContentScript = {
      id: editingScript?.id || Date.now().toString(),
      title: newScript.title,
      type: newScript.type,
      platform: newScript.platform,
      status: newScript.status,
      content: newScript.content,
      duration: newScript.duration ? parseInt(newScript.duration) : undefined,
      keywords: newScript.keywords.split(',').map(k => k.trim()).filter(k => k),
      notes: newScript.notes,
      assignedTo: newScript.assignedTo,
      createdAt: editingScript?.createdAt || now,
      updatedAt: now,
    };

    if (editingScript) {
      setScripts(prev => prev.map(s => s.id === editingScript.id ? script : s));
    } else {
      setScripts(prev => [...prev, script]);
    }

    resetForm();
    setIsModalOpen(false);
  };

  const resetForm = () => {
    setNewScript({
      title: '',
      type: 'short-form',
      platform: 'YouTube',
      status: 'draft',
      content: '',
      duration: '',
      keywords: '',
      notes: '',
      assignedTo: '',
    });
    setEditingScript(null);
  };

  const handleEdit = (script: ContentScript) => {
    setNewScript({
      title: script.title,
      type: script.type,
      platform: script.platform,
      status: script.status,
      content: script.content,
      duration: script.duration?.toString() || '',
      keywords: script.keywords.join(', '),
      notes: script.notes || '',
      assignedTo: script.assignedTo || '',
    });
    setEditingScript(script);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this script?')) {
      setScripts(prev => prev.filter(s => s.id !== id));
    }
  };

  const handleDuplicate = (script: ContentScript) => {
    const duplicatedScript: ContentScript = {
      ...script,
      id: Date.now().toString(),
      title: `${script.title} (Copy)`,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setScripts(prev => [...prev, duplicatedScript]);
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return 'N/A';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex min-h-screen">
      <Navigation />
      
      <main className="ml-64 flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[var(--color-accent-primary)]/10 rounded-xl">
                <FileText className="text-[var(--color-accent-primary)]" size={24} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">Content Scripts</h1>
                <p className="text-[var(--color-text-secondary)]">Manage and organize your content scripts</p>
              </div>
            </div>
            <Button
              onClick={() => setIsModalOpen(true)}
              variant="primary"
              className="flex items-center gap-2"
            >
              <Plus size={20} />
              New Script
            </Button>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--color-text-muted)]" size={18} />
              <Input
                type="text"
                placeholder="Search scripts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)]"
            >
              <option value="all">All Status</option>
              {SCRIPT_STATUSES.map(status => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)]"
            >
              <option value="all">All Types</option>
              {SCRIPT_TYPES.map(type => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Scripts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredScripts.length > 0 ? (
            filteredScripts.map((script) => (
              <Card key={script.id} className="group hover:shadow-[0_8px_25px_rgba(0,0,0,0.15)] transition-all duration-300">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2 line-clamp-2">
                        {script.title}
                      </h3>
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${typeColors[script.type]}`}>
                          {script.type.replace('-', ' ')}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[script.status]}`}>
                          {script.status}
                        </span>
                        <span className="text-xs px-2 py-1 rounded-full bg-[var(--color-surface)] text-[var(--color-text-secondary)] font-medium">
                          {script.platform}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(script)}
                        className="p-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] rounded"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => handleDuplicate(script)}
                        className="p-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] rounded"
                      >
                        <Copy size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(script.id)}
                        className="p-1.5 text-[var(--color-text-muted)] hover:text-red-400 hover:bg-[var(--color-surface)] rounded"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                      <Clock size={14} />
                      <span>{formatDuration(script.duration)}</span>
                    </div>
                    
                    {script.assignedTo && (
                      <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                        <User size={14} />
                        <span>{script.assignedTo}</span>
                      </div>
                    )}

                    <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                      <Eye size={14} />
                      <span>{script.content.length} characters</span>
                    </div>
                  </div>

                  <div className="text-sm text-[var(--color-text-secondary)] line-clamp-3 mb-4">
                    {script.content}
                  </div>

                  {script.keywords.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {script.keywords.slice(0, 3).map((keyword, index) => (
                        <span key={index} className="text-xs px-2 py-1 bg-[var(--color-surface)] text-[var(--color-text-muted)] rounded">
                          {keyword}
                        </span>
                      ))}
                      {script.keywords.length > 3 && (
                        <span className="text-xs px-2 py-1 text-[var(--color-text-muted)]">
                          +{script.keywords.length - 3} more
                        </span>
                      )}
                    </div>
                  )}

                  <div className="text-xs text-[var(--color-text-muted)]">
                    Updated {format(new Date(script.updatedAt), 'MMM dd, yyyy')}
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="col-span-full">
              <Card className="text-center py-12">
                <FileText className="text-[var(--color-text-muted)] mx-auto mb-4" size={48} />
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">No scripts found</h3>
                <p className="text-[var(--color-text-secondary)] mb-6">
                  {searchTerm || statusFilter !== 'all' || typeFilter !== 'all' 
                    ? 'Try adjusting your search or filters'
                    : 'Create your first content script to get started'
                  }
                </p>
                {(!searchTerm && statusFilter === 'all' && typeFilter === 'all') && (
                  <Button onClick={() => setIsModalOpen(true)} variant="primary">
                    <Plus size={20} className="mr-2" />
                    Create First Script
                  </Button>
                )}
              </Card>
            </div>
          )}
        </div>

        {/* Script Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            resetForm();
          }}
          title={editingScript ? 'Edit Script' : 'New Script'}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-[var(--color-text-secondary)] font-medium mb-2">
                  Script Title
                </label>
                <Input
                  type="text"
                  value={newScript.title}
                  onChange={(e) => setNewScript({ ...newScript, title: e.target.value })}
                  placeholder="Enter script title..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-[var(--color-text-secondary)] font-medium mb-2">
                  Script Type
                </label>
                <select
                  value={newScript.type}
                  onChange={(e) => setNewScript({ ...newScript, type: e.target.value as ContentScript['type'] })}
                  className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)]"
                >
                  {SCRIPT_TYPES.map(type => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-[var(--color-text-secondary)] font-medium mb-2">
                  Platform
                </label>
                <select
                  value={newScript.platform}
                  onChange={(e) => setNewScript({ ...newScript, platform: e.target.value as ContentScript['platform'] })}
                  className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)]"
                >
                  {PLATFORMS.map(platform => (
                    <option key={platform} value={platform}>{platform}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-[var(--color-text-secondary)] font-medium mb-2">
                  Status
                </label>
                <select
                  value={newScript.status}
                  onChange={(e) => setNewScript({ ...newScript, status: e.target.value as ContentScript['status'] })}
                  className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)]"
                >
                  {SCRIPT_STATUSES.map(status => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-[var(--color-text-secondary)] font-medium mb-2">
                  Duration (seconds)
                </label>
                <Input
                  type="number"
                  value={newScript.duration}
                  onChange={(e) => setNewScript({ ...newScript, duration: e.target.value })}
                  placeholder="e.g., 180"
                />
              </div>

              <div>
                <label className="block text-sm text-[var(--color-text-secondary)] font-medium mb-2">
                  Assigned To
                </label>
                <Input
                  type="text"
                  value={newScript.assignedTo}
                  onChange={(e) => setNewScript({ ...newScript, assignedTo: e.target.value })}
                  placeholder="Team member name..."
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-[var(--color-text-secondary)] font-medium mb-2">
                Script Content
              </label>
              <textarea
                value={newScript.content}
                onChange={(e) => setNewScript({ ...newScript, content: e.target.value })}
                placeholder="Write your script content here..."
                className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)] min-h-[200px] resize-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-[var(--color-text-secondary)] font-medium mb-2">
                Keywords (comma-separated)
              </label>
              <Input
                type="text"
                value={newScript.keywords}
                onChange={(e) => setNewScript({ ...newScript, keywords: e.target.value })}
                placeholder="hardware, review, unboxing, tech..."
              />
            </div>

            <div>
              <label className="block text-sm text-[var(--color-text-secondary)] font-medium mb-2">
                Notes
              </label>
              <textarea
                value={newScript.notes}
                onChange={(e) => setNewScript({ ...newScript, notes: e.target.value })}
                placeholder="Additional notes or production details..."
                className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)] min-h-[100px] resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--color-border)]">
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
              <Button type="submit" variant="primary">
                {editingScript ? 'Update Script' : 'Create Script'}
              </Button>
            </div>
          </form>
        </Modal>
      </main>
    </div>
  );
}
