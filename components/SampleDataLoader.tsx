'use client';

import { useEffect, useState } from 'react';
import { Button } from './ui/Button';
import { loadSampleData } from '@/lib/sampleData';
import { Database } from 'lucide-react';

export function SampleDataLoader() {
  const [hasData, setHasData] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem('hn_journal_entries');
      setHasData(!!data);
    }
  }, []);

  const handleLoadSampleData = () => {
    loadSampleData();
    setHasData(true);
    window.location.reload();
  };

  if (hasData) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-[#121212] border border-[#00B4FF]/30 rounded-2xl p-6 shadow-[0_0_40px_rgba(0,180,255,0.3)] max-w-sm">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-[#00B4FF]/10 rounded-xl">
            <Database className="text-[#00B4FF]" size={24} />
          </div>
          <div className="flex-1">
            <h3 className="text-white font-semibold mb-2">
              Load Sample Data?
            </h3>
            <p className="text-white/60 text-sm mb-4">
              Start with example journal entries, content items, and reference videos to explore the dashboard.
            </p>
            <div className="flex gap-2">
              <Button onClick={handleLoadSampleData} className="text-sm">
                Load Data
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setHasData(true)}
                className="text-sm"
              >
                Skip
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

