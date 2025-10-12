'use client';

import { useState, useMemo } from 'react';
import { Plus, Package, DollarSign, Download, AlertTriangle, CheckCircle, Clock, Truck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { EquipmentRequest } from '@/types';
import { STORAGE_KEYS } from '@/lib/storage';
import { Navigation } from '@/components/Navigation';

const PRIORITY_LEVELS = ['High', 'Medium', 'Low'] as const;
const STATUS_LEVELS = ['Pending', 'Approved', 'Purchased', 'Delivered'] as const;

const statusIcons = {
  Pending: Clock,
  Approved: CheckCircle,
  Purchased: Package,
  Delivered: Truck,
};

const priorityColors = {
  High: 'text-red-400 bg-red-500/20',
  Medium: 'text-yellow-400 bg-yellow-500/20',
  Low: 'text-green-400 bg-green-500/20',
};

export default function EquipmentPage() {
  const [requests, setRequests] = useLocalStorage<EquipmentRequest[]>(STORAGE_KEYS.EQUIPMENT_REQUESTS, []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRequest, setNewRequest] = useState<{
    item: string;
    purpose: string;
    cost: string;
    priority: 'High' | 'Medium' | 'Low';
    status: 'Pending' | 'Approved' | 'Purchased' | 'Delivered';
    notes: string;
  }>({
    item: '',
    purpose: '',
    cost: '',
    priority: 'Medium',
    status: 'Pending',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRequest.item.trim() || !newRequest.purpose.trim()) return;

    const request: EquipmentRequest = {
      id: Date.now().toString(),
      item: newRequest.item,
      purpose: newRequest.purpose,
      cost: parseFloat(newRequest.cost) || 0,
      priority: newRequest.priority,
      status: newRequest.status,
      notes: newRequest.notes,
      createdAt: new Date().toISOString(),
    };

    setRequests([request, ...requests]);
    setNewRequest({ item: '', purpose: '', cost: '', priority: 'Medium', status: 'Pending', notes: '' });
    setIsModalOpen(false);
  };

  const handleUpdateStatus = (id: string, newStatus: typeof STATUS_LEVELS[number]) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: newStatus } : req
    ));
  };

  const handleDelete = (id: string) => {
    setRequests(requests.filter(req => req.id !== id));
  };

  const exportToCSV = () => {
    const headers = ['Item', 'Purpose', 'Cost (USD)', 'Priority', 'Status', 'Notes', 'Created'];
    const csvContent = [
      headers.join(','),
      ...requests.map(req => [
        `"${req.item}"`,
        `"${req.purpose}"`,
        req.cost,
        req.priority,
        req.status,
        `"${req.notes}"`,
        new Date(req.createdAt).toLocaleDateString()
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `equipment-requests-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const totalCost = useMemo(() => 
    requests.reduce((sum, req) => sum + req.cost, 0), 
    [requests]
  );

  const pendingCost = useMemo(() => 
    requests
      .filter(req => req.status === 'Pending')
      .reduce((sum, req) => sum + req.cost, 0), 
    [requests]
  );

  const statusCounts = useMemo(() => {
    const counts = { Pending: 0, Approved: 0, Purchased: 0, Delivered: 0 };
    requests.forEach(req => counts[req.status]++);
    return counts;
  }, [requests]);

  return (
    <div className="flex min-h-screen">
      <Navigation />
      
      <main className="ml-64 flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[var(--color-text-primary)] mb-2">
            Equipment Requests
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            Track and justify purchases for hardware, lighting, cameras, and studio tools
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[var(--color-accent-primary)]/10 rounded-xl">
                <Package className="text-[var(--color-accent-primary)]" size={24} />
              </div>
              <div>
                <p className="text-[var(--color-text-secondary)] text-sm">Total Requests</p>
                <p className="text-3xl font-bold text-[var(--color-text-primary)]">{requests.length}</p>
              </div>
            </div>
          </Card>

          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-500/10 rounded-xl">
                <DollarSign className="text-green-400" size={24} />
              </div>
              <div>
                <p className="text-[var(--color-text-secondary)] text-sm">Total Cost</p>
                <p className="text-3xl font-bold text-[var(--color-text-primary)]">
                  ${totalCost.toLocaleString()}
                </p>
              </div>
            </div>
          </Card>

          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-500/10 rounded-xl">
                <AlertTriangle className="text-yellow-400" size={24} />
              </div>
              <div>
                <p className="text-[var(--color-text-secondary)] text-sm">Pending Cost</p>
                <p className="text-3xl font-bold text-[var(--color-text-primary)]">
                  ${pendingCost.toLocaleString()}
                </p>
              </div>
            </div>
          </Card>

          <Card glow>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-500/10 rounded-xl">
                <CheckCircle className="text-purple-400" size={24} />
              </div>
              <div>
                <p className="text-[var(--color-text-secondary)] text-sm">Delivered</p>
                <p className="text-3xl font-bold text-[var(--color-text-primary)]">
                  {statusCounts.Delivered}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 mb-8">
          <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
            <Plus size={20} />
            New Request
          </Button>
          
          {requests.length > 0 && (
            <Button 
              variant="secondary" 
              onClick={exportToCSV}
              className="flex items-center gap-2"
            >
              <Download size={20} />
              Export CSV
            </Button>
          )}
        </div>

        {/* Requests List */}
        <div className="space-y-4">
          {requests.map((request) => {
            const StatusIcon = statusIcons[request.status];
            
            return (
              <Card key={request.id} glow className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-[var(--color-text-primary)]">
                        {request.item}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[request.priority]}`}>
                        {request.priority}
                      </span>
                      <span className="flex items-center gap-1 px-2 py-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-full text-xs">
                        <StatusIcon size={12} />
                        {request.status}
                      </span>
                    </div>
                    <p className="text-[var(--color-text-secondary)] mb-2">{request.purpose}</p>
                    <p className="text-2xl font-bold text-[var(--color-accent-primary)]">
                      ${request.cost.toLocaleString()}
                    </p>
                  </div>
                </div>

                {request.notes && (
                  <div className="mb-4 p-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md">
                    <p className="text-sm text-[var(--color-text-secondary)]">{request.notes}</p>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-xs text-[var(--color-text-muted)]">
                    Created {new Date(request.createdAt).toLocaleDateString()}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    {STATUS_LEVELS.map((status) => (
                      <button
                        key={status}
                        onClick={() => handleUpdateStatus(request.id, status)}
                        className={`
                          px-3 py-1 rounded text-xs font-medium transition-all duration-[180ms]
                          ${request.status === status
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
                      onClick={() => handleDelete(request.id)}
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

        {requests.length === 0 && (
          <Card className="text-center py-12">
            <Package className="text-[var(--color-text-muted)] mx-auto mb-4" size={48} />
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">
              No Equipment Requests
            </h3>
            <p className="text-[var(--color-text-secondary)] mb-4">
              Start tracking your equipment needs and budget requirements.
            </p>
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus size={20} className="mr-2" />
              Add First Request
            </Button>
          </Card>
        )}

        {/* Add Request Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="New Equipment Request"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Item"
              value={newRequest.item}
              onChange={(e) => setNewRequest({ ...newRequest, item: e.target.value })}
              placeholder="e.g., Sony A7C II body"
              required
            />

            <Input
              label="Purpose"
              value={newRequest.purpose}
              onChange={(e) => setNewRequest({ ...newRequest, purpose: e.target.value })}
              placeholder="e.g., B-camera for studio unboxings"
              required
            />

            <Input
              label="Cost (USD)"
              type="number"
              value={newRequest.cost}
              onChange={(e) => setNewRequest({ ...newRequest, cost: e.target.value })}
              placeholder="1799"
              min="0"
              step="0.01"
            />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[var(--color-text-secondary)] font-medium mb-1">
                  Priority
                </label>
                <select
                  value={newRequest.priority}
                  onChange={(e) => setNewRequest({ ...newRequest, priority: e.target.value as 'High' | 'Medium' | 'Low' })}
                  className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)]"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-[var(--color-text-secondary)] font-medium mb-1">
                  Status
                </label>
                <select
                  value={newRequest.status}
                  onChange={(e) => setNewRequest({ ...newRequest, status: e.target.value as 'Pending' | 'Approved' | 'Purchased' | 'Delivered' })}
                  className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)]"
                >
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Purchased">Purchased</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-[var(--color-text-secondary)] font-medium mb-1">
                Notes
              </label>
              <textarea
                value={newRequest.notes}
                onChange={(e) => setNewRequest({ ...newRequest, notes: e.target.value })}
                placeholder="Additional details, timeline, or justification..."
                rows={3}
                className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:ring-2 focus:ring-[rgba(0,180,255,0.1)] resize-none"
              />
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
                Add Request
              </Button>
            </div>
          </form>
        </Modal>
      </main>
    </div>
  );
}
