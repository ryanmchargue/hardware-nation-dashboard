'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Download, Upload, Database, CheckCircle, AlertTriangle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { airtableSyncManager, SyncOptions } from '@/lib/airtable/syncManager';
import { SyncResult } from '@/lib/airtable/service';

export function AirtableSync() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [syncOptions, setSyncOptions] = useState<SyncOptions>({
    direction: 'export',
    tables: ['contentScripts', 'contentItems', 'journalEntries'],
  });
  const [results, setResults] = useState<Record<string, SyncResult>>({});
  const [status, setStatus] = useState(airtableSyncManager.getStatus());

  useEffect(() => {
    // Update status periodically
    const interval = setInterval(() => {
      setStatus(airtableSyncManager.getStatus());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const availableTables = airtableSyncManager.getAvailableTables();
  const tableDisplayNames = airtableSyncManager.getTableDisplayNames();

  const handleSync = async () => {
    if (!airtableSyncManager.isConfigured()) {
      alert('Please configure Airtable connection first');
      return;
    }

    setIsRunning(true);
    setResults({});

    try {
      const syncResults = await airtableSyncManager.syncAll(syncOptions);
      setResults(syncResults);
    } catch (error) {
      console.error('Sync failed:', error);
      alert(error instanceof Error ? error.message : 'Sync failed');
    } finally {
      setIsRunning(false);
    }
  };

  const handleTableToggle = (tableName: string) => {
    setSyncOptions(prev => ({
      ...prev,
      tables: prev.tables.includes(tableName)
        ? prev.tables.filter(t => t !== tableName)
        : [...prev.tables, tableName]
    }));
  };

  const getTotalRecords = (): number => {
    return Object.values(results).reduce((sum, result) => sum + result.recordsProcessed, 0);
  };

  const hasErrors = (): boolean => {
    return Object.values(results).some(result => !result.success || result.errors.length > 0);
  };

  const isConfigured = airtableSyncManager.isConfigured();

  return (
    <>
      <Card className="group hover:shadow-[0_8px_25px_rgba(59,130,246,0.15)] transition-all duration-300 bg-gradient-to-br from-blue-500/5 to-transparent border-blue-500/20">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <RefreshCw className="text-blue-400" size={20} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Data Sync</h3>
                <p className="text-[var(--color-text-secondary)] text-sm">
                  {isConfigured ? 'Sync your dashboard with Airtable' : 'Configure Airtable to enable sync'}
                </p>
              </div>
            </div>

            {status.lastSync && (
              <div className="text-right">
                <div className="text-xs text-[var(--color-text-muted)]">Last sync</div>
                <div className="text-sm text-[var(--color-text-secondary)]">
                  {new Date(status.lastSync).toLocaleString()}
                </div>
              </div>
            )}

            <Button
              onClick={() => setIsModalOpen(true)}
              variant="secondary"
              className="border-blue-500/30 hover:border-blue-400"
              disabled={!isConfigured}
            >
              <Database size={16} className="mr-2" />
              Sync Data
            </Button>
          </div>

          {status.isRunning && (
            <div className="flex items-center gap-2 text-blue-400 text-sm">
              <Clock size={16} className="animate-spin" />
              <span>Sync in progress...</span>
            </div>
          )}

          {!isConfigured && (
            <div className="text-sm text-[var(--color-text-muted)]">
              Configure your Airtable connection to enable data synchronization.
            </div>
          )}
        </div>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setResults({});
        }}
        title="Airtable Data Sync"
      >
        <div className="space-y-6">
          <div className="text-sm text-[var(--color-text-secondary)]">
            Choose which data to sync and the sync direction.
          </div>

          <div>
            <h4 className="text-sm font-medium text-[var(--color-text-primary)] mb-3">Sync Direction</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <button
                onClick={() => setSyncOptions({ ...syncOptions, direction: 'export' })}
                className={`p-4 rounded-lg border transition-all ${
                  syncOptions.direction === 'export'
                    ? 'border-[var(--color-accent-primary)] bg-[var(--color-accent-primary)]/10'
                    : 'border-[var(--color-border)] hover:border-[var(--color-border-hover)]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Upload className="text-[var(--color-accent-primary)]" size={20} />
                  <div className="text-left">
                    <div className="text-sm font-medium text-[var(--color-text-primary)]">Export to Airtable</div>
                    <div className="text-xs text-[var(--color-text-secondary)]">Send dashboard data to Airtable</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setSyncOptions({ ...syncOptions, direction: 'import' })}
                className={`p-4 rounded-lg border transition-all ${
                  syncOptions.direction === 'import'
                    ? 'border-[var(--color-accent-primary)] bg-[var(--color-accent-primary)]/10'
                    : 'border-[var(--color-border)] hover:border-[var(--color-border-hover)]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Download className="text-[var(--color-accent-primary)]" size={20} />
                  <div className="text-left">
                    <div className="text-sm font-medium text-[var(--color-text-primary)]">Import from Airtable</div>
                    <div className="text-xs text-[var(--color-text-secondary)]">Pull Airtable data to dashboard</div>
                  </div>
                </div>
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-[var(--color-text-primary)] mb-3">Select Tables</h4>
            <div className="grid grid-cols-1 gap-2">
              {availableTables.map(tableName => (
                <label key={tableName} className="flex items-center gap-3 p-3 rounded-lg hover:bg-[var(--color-surface-dark)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={syncOptions.tables.includes(tableName)}
                    onChange={() => handleTableToggle(tableName)}
                    className="w-4 h-4 text-[var(--color-accent-primary)] bg-[var(--color-surface)] border-[var(--color-border)] rounded focus:ring-[var(--color-accent-primary)] focus:ring-2"
                  />
                  <div>
                    <div className="text-sm font-medium text-[var(--color-text-primary)]">
                      {tableDisplayNames[tableName]}
                    </div>
                    <div className="text-xs text-[var(--color-text-secondary)]">
                      {tableName.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toLowerCase())}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {Object.keys(results).length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-[var(--color-text-primary)] mb-3">Sync Results</h4>
              <div className="space-y-3">
                {Object.entries(results).map(([tableName, result]) => (
                  <motion.div
                    key={tableName}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3 rounded-lg border ${
                      result.success
                        ? 'bg-green-500/10 border-green-500/20'
                        : 'bg-red-500/10 border-red-500/20'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {result.success ? (
                          <CheckCircle className="text-green-400" size={16} />
                        ) : (
                          <AlertTriangle className="text-red-400" size={16} />
                        )}
                        <span className="text-sm font-medium text-[var(--color-text-primary)]">
                          {tableDisplayNames[tableName]}
                        </span>
                      </div>
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        {result.recordsProcessed} records
                      </span>
                    </div>
                    <div className="text-xs text-[var(--color-text-secondary)]">
                      {result.message}
                    </div>
                    {result.errors.length > 0 && (
                      <div className="mt-2 text-xs text-red-400">
                        {result.errors.join(', ')}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 p-3 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)]">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[var(--color-text-primary)]">
                    Total Records Processed
                  </span>
                  <span className="text-lg font-bold text-[var(--color-text-primary)]">
                    {getTotalRecords()}
                  </span>
                </div>
                {hasErrors() && (
                  <div className="mt-2 text-xs text-red-400">
                    Some tables had errors during sync
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--color-border)]">
            <Button
              onClick={() => {
                setIsModalOpen(false);
                setResults({});
              }}
              variant="ghost"
            >
              Close
            </Button>
            <Button
              onClick={handleSync}
              variant="primary"
              disabled={isRunning || syncOptions.tables.length === 0}
              className="flex items-center gap-2"
            >
              {isRunning ? (
                <>
                  <Clock size={16} className="animate-spin" />
                  Syncing...
                </>
              ) : (
                <>
                  <RefreshCw size={16} />
                  Start Sync
                </>
              )}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
