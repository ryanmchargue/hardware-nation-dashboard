'use client';

import { useState } from 'react';
import { Plus, MapPin, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { SpaceZone } from '@/types';
import { STORAGE_KEYS } from '@/lib/storage';
import { Navigation } from '@/components/Navigation';

const STATUS_LEVELS = ['Complete', 'In Progress', 'Planned'] as const;

const statusIcons = {
  Complete: CheckCircle,
  'In Progress': Clock,
  Planned: AlertCircle,
};

const statusColors = {
  Complete: 'text-green-400 bg-green-500/20',
  'In Progress': 'text-yellow-400 bg-yellow-500/20',
  Planned: 'text-blue-400 bg-blue-500/20',
};

export default function SpacePage() {
  const [zones, setZones] = useLocalStorage<SpaceZone[]>(STORAGE_KEYS.SPACE_ZONES, []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newZone, setNewZone] = useState<{
    zone: string;
    description: string;
    status: 'Planned' | 'In Progress' | 'Complete';
    photoUrl: string;
  }>({
    zone: '',
    description: '',
    status: 'Planned',
    photoUrl: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newZone.zone.trim() || !newZone.description.trim()) return;

    const zone: SpaceZone = {
      id: Date.now().toString(),
      zone: newZone.zone,
      description: newZone.description,
      status: newZone.status,
      photoUrl: newZone.photoUrl || undefined,
      createdAt: new Date().toISOString(),
    };

    setZones([zone, ...zones]);
    setNewZone({ zone: '', description: '', status: 'Planned', photoUrl: '' });
    setIsModalOpen(false);
  };

  const handleUpdateStatus = (id: string, newStatus: typeof STATUS_LEVELS[number]) => {
    setZones(zones.map(zone => 
      zone.id === id ? { ...zone, status: newStatus } : zone
    ));
  };

  const handleDelete = (id: string) => {
    setZones(zones.filter(zone => zone.id !== id));
  };

  const statusCounts = zones.reduce((counts, zone) => {
    counts[zone.status]++;
    return counts;
  }, { Complete: 0, 'In Progress': 0, Planned: 0 });

  return (
    <div className="flex min-h-screen">
      <Navigation />
      
      <main className="ml-64 flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[var(--color-text-primary)] mb-2">
            Space Planning
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            Visualize physical studio setup & filming zones
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[var(--color-accent-primary)]/10 rounded-xl">
                <MapPin className="text-[var(--color-accent-primary)]" size={24} />
              </div>
              <div>
                <p className="text-[var(--color-text-secondary)] text-sm">Total Zones</p>
                <p className="text-3xl font-bold text-[var(--color-text-primary)]">{zones.length}</p>
              </div>
            </div>
          </Card>

          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-500/10 rounded-xl">
                <CheckCircle className="text-green-400" size={24} />
              </div>
              <div>
                <p className="text-[var(--color-text-secondary)] text-sm">Complete</p>
                <p className="text-3xl font-bold text-[var(--color-text-primary)]">
                  {statusCounts.Complete}
                </p>
              </div>
            </div>
          </Card>

          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-500/10 rounded-xl">
                <Clock className="text-yellow-400" size={24} />
              </div>
              <div>
                <p className="text-[var(--color-text-secondary)] text-sm">In Progress</p>
                <p className="text-3xl font-bold text-[var(--color-text-primary)]">
                  {statusCounts['In Progress']}
                </p>
              </div>
            </div>
          </Card>

          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <AlertCircle className="text-blue-400" size={24} />
              </div>
              <div>
                <p className="text-[var(--color-text-secondary)] text-sm">Planned</p>
                <p className="text-3xl font-bold text-[var(--color-text-primary)]">
                  {statusCounts.Planned}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Add New Zone Button */}
        <div className="mb-8">
          <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
            <Plus size={20} />
            New Zone
          </Button>
        </div>

        {/* Zones List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {zones.map((zone) => {
            const StatusIcon = statusIcons[zone.status];
            
            return (
              <Card key={zone.id} glow className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-[var(--color-text-primary)]">
                        {zone.zone}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${statusColors[zone.status]}`}>
                        <StatusIcon size={12} />
                        {zone.status}
                      </span>
                    </div>
                    <p className="text-[var(--color-text-secondary)]">{zone.description}</p>
                  </div>
                </div>

                {zone.photoUrl && (
                  <div className="mb-4">
                    <img
                      src={zone.photoUrl}
                      alt={`${zone.zone} setup`}
                      className="w-full h-48 object-cover rounded-md border border-[var(--color-border)]"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-xs text-[var(--color-text-muted)]">
                    Created {new Date(zone.createdAt).toLocaleDateString()}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    {STATUS_LEVELS.map((status) => (
                      <button
                        key={status}
                        onClick={() => handleUpdateStatus(zone.id, status)}
                        className={`
                          px-3 py-1 rounded text-xs font-medium transition-all duration-[180ms]
                          ${zone.status === status
                            ? 'bg-[var(--color-accent-primary)] text-[var(--color-text-primary)]'
                            : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[var(--color-border-hover)]'
                          }
                        `}
                      >
                        {status}
                      </button>
                    ))}
                    
                    <Button
                      variant="ghost"
                      onClick={() => handleDelete(zone.id)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-500/10 text-xs px-2 py-1"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {zones.length === 0 && (
          <Card className="text-center py-12">
            <MapPin className="text-[var(--color-text-muted)] mx-auto mb-4" size={48} />
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">
              No Studio Zones
            </h3>
            <p className="text-[var(--color-text-secondary)] mb-4">
              Start planning your studio setup and filming zones.
            </p>
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus size={20} className="mr-2" />
              Add First Zone
            </Button>
          </Card>
        )}

        {/* Add Zone Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="New Studio Zone"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Zone Name"
              value={newZone.zone}
              onChange={(e) => setNewZone({ ...newZone, zone: e.target.value })}
              placeholder="e.g., Desk 1, Corner 2, Shelf"
              required
            />

            <div>
              <label className="block text-xs text-[var(--color-text-secondary)] font-medium mb-1">
                Description
              </label>
              <textarea
                value={newZone.description}
                onChange={(e) => setNewZone({ ...newZone, description: e.target.value })}
                placeholder="e.g., Product close-ups (LED backlight), Interview setup, Background display"
                rows={3}
                className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)] resize-none"
                required
              />
            </div>

            <Input
              label="Photo URL (Optional)"
              value={newZone.photoUrl}
              onChange={(e) => setNewZone({ ...newZone, photoUrl: e.target.value })}
              placeholder="https://example.com/studio-setup.jpg"
              type="url"
            />

            <div>
              <label className="block text-xs text-[var(--color-text-secondary)] font-medium mb-1">
                Status
              </label>
              <select
                value={newZone.status}
                onChange={(e) => setNewZone({ ...newZone, status: e.target.value as 'Planned' | 'In Progress' | 'Complete' })}
                className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)]"
              >
                <option value="Planned">Planned</option>
                <option value="In Progress">In Progress</option>
                <option value="Complete">Complete</option>
              </select>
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
                Add Zone
              </Button>
            </div>
          </form>
        </Modal>
      </main>
    </div>
  );
}
