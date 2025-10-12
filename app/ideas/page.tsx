'use client';

import { useState } from 'react';
import { Plus, Lightbulb, Send, Filter, Tag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { IdeaCard } from '@/types';
import { STORAGE_KEYS } from '@/lib/storage';
import { Navigation } from '@/components/Navigation';

const IDEA_TYPES = ['short-form', 'long-form', 'collab'] as const;
const IDEA_TAGS = ['AI Tech', 'Wearables', 'Home Hardware', 'Automotive', 'Audio'];

export default function IdeasPage() {
  const [ideas, setIdeas] = useLocalStorage<IdeaCard[]>(STORAGE_KEYS.IDEA_CARDS, []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [newIdea, setNewIdea] = useState<{
    title: string;
    type: 'short-form' | 'long-form' | 'collab';
    hook: string;
    tags: string[];
  }>({
    title: '',
    type: 'short-form',
    hook: '',
    tags: [],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIdea.title.trim()) return;

    const idea: IdeaCard = {
      id: Date.now().toString(),
      title: newIdea.title,
      type: newIdea.type,
      hook: newIdea.hook,
      tags: newIdea.tags,
      createdAt: new Date().toISOString(),
    };

    setIdeas([idea, ...ideas]);
    setNewIdea({ title: '', type: 'short-form', hook: '', tags: [] });
    setIsModalOpen(false);
  };

  const handleSendToPipeline = (idea: IdeaCard) => {
    // This would integrate with the Content Pipeline
    console.log('Sending to pipeline:', idea);
    // For now, just remove from ideas
    setIdeas(ideas.filter(i => i.id !== idea.id));
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const filteredIdeas = ideas.filter(idea => 
    selectedTags.length === 0 || 
    selectedTags.some(tag => idea.tags.includes(tag))
  );

  return (
    <div className="flex min-h-screen">
      <Navigation />
      
      <main className="ml-64 flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[var(--color-text-primary)] mb-2">
            Ideation Board
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            Capture content ideas before they enter the pipeline
          </p>
        </div>

        {/* Tag Filters */}
        <Card className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Filter className="text-[var(--color-accent-primary)]" size={20} />
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
              Filter by Tags
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {IDEA_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`
                  px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-[180ms]
                  ${selectedTags.includes(tag)
                    ? 'bg-[var(--color-accent-primary)] text-[var(--color-text-primary)]'
                    : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[var(--color-border-hover)]'
                  }
                `}
              >
                <Tag size={12} className="inline mr-1" />
                {tag}
              </button>
            ))}
          </div>
        </Card>

        {/* Add New Idea Button */}
        <div className="mb-8">
          <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
            <Plus size={20} />
            New Idea
          </Button>
        </div>

        {/* Ideas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIdeas.map((idea) => (
            <Card key={idea.id} glow className="relative">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">
                    {idea.title}
                  </h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`
                      px-2 py-1 rounded text-xs font-medium
                      ${idea.type === 'short-form' ? 'bg-blue-500/20 text-blue-400' :
                        idea.type === 'long-form' ? 'bg-purple-500/20 text-purple-400' :
                        'bg-green-500/20 text-green-400'}
                    `}>
                      {idea.type.replace('-', ' ')}
                    </span>
                  </div>
                </div>
                <Lightbulb className="text-[var(--color-accent-primary)]" size={24} />
              </div>

              {idea.hook && (
                <p className="text-[var(--color-text-secondary)] text-sm mb-4 line-clamp-3">
                  {idea.hook}
                </p>
              )}

              {idea.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-4">
                  {idea.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-[var(--color-border)] text-[var(--color-text-secondary)] text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="text-xs text-[var(--color-text-muted)]">
                  {new Date(idea.createdAt).toLocaleDateString()}
                </span>
                <Button
                  onClick={() => handleSendToPipeline(idea)}
                  className="flex items-center gap-1 text-xs px-3 py-1.5"
                >
                  <Send size={14} />
                  Send to Pipeline
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {filteredIdeas.length === 0 && (
          <Card className="text-center py-12">
            <Lightbulb className="text-[var(--color-text-muted)] mx-auto mb-4" size={48} />
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">
              No Ideas Yet
            </h3>
            <p className="text-[var(--color-text-secondary)] mb-4">
              {selectedTags.length > 0 
                ? 'No ideas match your current filters. Try removing some tags.'
                : 'Start capturing your content ideas to build your pipeline.'
              }
            </p>
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus size={20} className="mr-2" />
              Add Your First Idea
            </Button>
          </Card>
        )}

        {/* Add Idea Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="New Content Idea"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Idea Title"
              value={newIdea.title}
              onChange={(e) => setNewIdea({ ...newIdea, title: e.target.value })}
              placeholder="What's your content idea?"
              required
            />

            <div>
              <label className="block text-xs text-[var(--color-text-secondary)] font-medium mb-1">
                Content Type
              </label>
              <select
                value={newIdea.type}
                onChange={(e) => setNewIdea({ ...newIdea, type: e.target.value as 'short-form' | 'long-form' | 'collab' })}
                className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)]"
              >
                <option value="short-form">Short Form</option>
                <option value="long-form">Long Form</option>
                <option value="collab">Collaboration</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-[var(--color-text-secondary)] font-medium mb-1">
                Quick Hook / Notes
              </label>
              <textarea
                value={newIdea.hook}
                onChange={(e) => setNewIdea({ ...newIdea, hook: e.target.value })}
                placeholder="What makes this idea compelling? Key points, hooks, or notes..."
                rows={3}
                className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)] resize-none"
              />
            </div>

            <div>
              <label className="block text-xs text-[var(--color-text-secondary)] font-medium mb-2">
                Tags
              </label>
              <div className="flex flex-wrap gap-2">
                {IDEA_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setNewIdea({
                      ...newIdea,
                      tags: newIdea.tags.includes(tag)
                        ? newIdea.tags.filter(t => t !== tag)
                        : [...newIdea.tags, tag]
                    })}
                    className={`
                      px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-[180ms]
                      ${newIdea.tags.includes(tag)
                        ? 'bg-[var(--color-accent-primary)] text-[var(--color-text-primary)]'
                        : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[var(--color-border-hover)]'
                      }
                    `}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">
                Add Idea
              </Button>
            </div>
          </form>
        </Modal>
      </main>
    </div>
  );
}
