'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Database, Settings, CheckCircle, AlertTriangle, Link, Key, Hash } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { AirtableConfig as AirtableConfigType, validateAirtableConfig, saveAirtableConfig, DEFAULT_TABLE_CONFIG } from '@/lib/airtable/config';
import { airtableSyncManager } from '@/lib/airtable/syncManager';

export function AirtableConfig() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [config, setConfig] = useState<Partial<AirtableConfigType>>({
    apiKey: '',
    baseId: '',
    tables: DEFAULT_TABLE_CONFIG,
  });

  useEffect(() => {
    // Load existing config from localStorage
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('hn_airtable_config');
        if (stored) {
          const parsedConfig = JSON.parse(stored);
          setConfig(parsedConfig);
        }
      } catch (error) {
        console.error('Failed to load Airtable config:', error);
      }
    }
  }, []);

  const handleSave = () => {
    const errors = validateAirtableConfig(config);
    if (errors.length > 0) {
      alert('Please fix the following errors:\n' + errors.join('\n'));
      return;
    }

    const fullConfig = config as AirtableConfigType;
    saveAirtableConfig(fullConfig);
    airtableSyncManager.reconfigure(fullConfig);
    
    setIsModalOpen(false);
    setTestResult(null);
  };

  const handleTest = async () => {
    if (!config.apiKey || !config.baseId) {
      alert('Please enter both API Key and Base ID before testing');
      return;
    }

    setIsTesting(true);
    setTestResult(null);

    try {
      const fullConfig = config as AirtableConfigType;
      const tempService = new (await import('@/lib/airtable/service')).AirtableService(fullConfig);
      const result = await tempService.testConnection();
      setTestResult(result);
    } catch (error) {
      setTestResult({
        success: false,
        message: error instanceof Error ? error.message : 'Test failed'
      });
    } finally {
      setIsTesting(false);
    }
  };

  const isConfigured = airtableSyncManager.isConfigured();

  return (
    <>
      <Card className="group hover:shadow-[0_8px_25px_rgba(59,130,246,0.15)] transition-all duration-300 bg-gradient-to-br from-blue-500/5 to-transparent border-blue-500/20">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Database className="text-blue-400" size={20} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Airtable Integration</h3>
                <p className="text-[var(--color-text-secondary)] text-sm">
                  {isConfigured ? 'Connected and ready to sync' : 'Connect your Airtable base'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {isConfigured && (
                <div className="flex items-center gap-1 text-green-400 text-sm">
                  <CheckCircle size={16} />
                  <span>Connected</span>
                </div>
              )}
              <Button
                onClick={() => setIsModalOpen(true)}
                variant="secondary"
                className="border-blue-500/30 hover:border-blue-400"
              >
                <Settings size={16} className="mr-2" />
                {isConfigured ? 'Configure' : 'Setup'}
              </Button>
            </div>
          </div>

          {isConfigured && (
            <div className="text-sm text-[var(--color-text-secondary)]">
              Your dashboard data can now be synced with Airtable for advanced workflow management.
            </div>
          )}
        </div>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setTestResult(null);
        }}
        title="Airtable Configuration"
      >
        <div className="space-y-6">
          <div className="text-sm text-[var(--color-text-secondary)] mb-6">
            Connect your Hardware Nation dashboard to Airtable for powerful data management and collaboration.
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-[var(--color-text-secondary)] font-medium mb-2">
                <Key className="inline mr-2" size={16} />
                Airtable API Key
              </label>
              <Input
                type="password"
                value={config.apiKey || ''}
                onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                placeholder="keyXXXXXXXXXXXXXX"
                className="font-mono"
              />
              <p className="text-xs text-[var(--color-text-muted)] mt-1">
                Get your API key from{' '}
                <a 
                  href="https://airtable.com/account" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[var(--color-accent-primary)] hover:underline"
                >
                  Airtable Account Settings
                </a>
              </p>
            </div>

            <div>
              <label className="block text-sm text-[var(--color-text-secondary)] font-medium mb-2">
                <Hash className="inline mr-2" size={16} />
                Airtable Base ID
              </label>
              <Input
                type="text"
                value={config.baseId || ''}
                onChange={(e) => setConfig({ ...config, baseId: e.target.value })}
                placeholder="appXXXXXXXXXXXXXX"
                className="font-mono"
              />
              <p className="text-xs text-[var(--color-text-muted)] mt-1">
                Find your Base ID in your Airtable base URL: airtable.com/app[BaseID]/...
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-[var(--color-text-primary)] mb-3">Table Names</h4>
            <div className="grid grid-cols-1 gap-3">
              {Object.entries(config.tables || DEFAULT_TABLE_CONFIG).map(([key, value]) => (
                <div key={key}>
                  <label className="block text-xs text-[var(--color-text-secondary)] mb-1">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </label>
                  <Input
                    type="text"
                    value={value}
                    onChange={(e) => setConfig({
                      ...config,
                      tables: {
                        ...config.tables,
                        [key]: e.target.value
                      } as AirtableConfigType['tables']
                    })}
                    placeholder={`${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} Table`}
                  />
                </div>
              ))}
            </div>
          </div>

          {testResult && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-3 rounded-lg border ${
                testResult.success 
                  ? 'bg-green-500/10 border-green-500/20 text-green-400' 
                  : 'bg-red-500/10 border-red-500/20 text-red-400'
              }`}
            >
              <div className="flex items-center gap-2">
                {testResult.success ? (
                  <CheckCircle size={16} />
                ) : (
                  <AlertTriangle size={16} />
                )}
                <span className="text-sm">{testResult.message}</span>
              </div>
            </motion.div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border)]">
            <Button
              onClick={handleTest}
              variant="ghost"
              disabled={isTesting || !config.apiKey || !config.baseId}
              className="flex items-center gap-2"
            >
              <Link size={16} />
              {isTesting ? 'Testing...' : 'Test Connection'}
            </Button>

            <div className="flex items-center gap-3">
              <Button
                onClick={() => {
                  setIsModalOpen(false);
                  setTestResult(null);
                }}
                variant="ghost"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                variant="primary"
                disabled={!config.apiKey || !config.baseId}
              >
                Save Configuration
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
