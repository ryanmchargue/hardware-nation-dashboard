'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, Lock, Eye, Activity, Clock } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { auditLogger } from '@/lib/audit';
import { validateSession } from '@/lib/security';

interface SecurityStats {
  sessionActive: boolean;
  timeRemaining: number;
  lastActivity: string;
  securityLevel: 'low' | 'medium' | 'high' | 'critical';
  recentEvents: number;
}

export function SecurityMonitor() {
  const [stats, setStats] = useState<SecurityStats>({
    sessionActive: false,
    timeRemaining: 0,
    lastActivity: '',
    securityLevel: 'high',
    recentEvents: 0,
  });
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const updateStats = () => {
      const sessionActive = validateSession();
      const logs = auditLogger.getLogs();
      const recentEvents = logs.filter(log => 
        new Date(log.timestamp).getTime() > Date.now() - 3600000 // Last hour
      ).length;

      setStats({
        sessionActive,
        timeRemaining: sessionActive ? 30 * 60 * 1000 : 0, // 30 minutes
        lastActivity: new Date().toLocaleTimeString(),
        securityLevel: recentEvents > 10 ? 'critical' : recentEvents > 5 ? 'high' : 'medium',
        recentEvents,
      });
    };

    updateStats();
    const interval = setInterval(updateStats, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleSecurityTest = () => {
    // Log as a medium severity event instead of critical for testing
    auditLogger.log({
      action: 'security_test_performed',
      resource: 'security_monitor',
      success: true,
      details: { component: 'SecurityMonitor', type: 'test' },
      severity: 'medium',
    });
  };

  const securityLevelColors = {
    low: 'text-green-400 bg-green-500/10',
    medium: 'text-yellow-400 bg-yellow-500/10',
    high: 'text-orange-400 bg-orange-500/10',
    critical: 'text-red-400 bg-red-500/10',
  };

  return (
    <Card className="p-4 border-l-4 border-[var(--color-accent-primary)]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Shield className="text-[var(--color-accent-primary)]" size={20} />
          <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
            Security Monitor
          </h3>
        </div>
        <Button
          variant="ghost"
          onClick={() => setShowDetails(!showDetails)}
          className="text-xs px-2 py-1"
        >
          {showDetails ? <Eye size={14} /> : <Eye size={14} />}
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="flex items-center gap-2">
          <Lock className="text-green-400" size={16} />
          <span className="text-xs text-[var(--color-text-secondary)]">Session:</span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${
            stats.sessionActive ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
          }`}>
            {stats.sessionActive ? 'Active' : 'Expired'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Activity className="text-blue-400" size={16} />
          <span className="text-xs text-[var(--color-text-secondary)]">Level:</span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${securityLevelColors[stats.securityLevel]}`}>
            {stats.securityLevel.toUpperCase()}
          </span>
        </div>
      </div>

      {showDetails && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-2 pt-3 border-t border-[var(--color-border)]"
        >
          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--color-text-secondary)]">Recent Events:</span>
            <span className="text-[var(--color-text-primary)]">{stats.recentEvents}</span>
          </div>
          
          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--color-text-secondary)]">Last Activity:</span>
            <span className="text-[var(--color-text-primary)]">{stats.lastActivity}</span>
          </div>

          <Button
            variant="ghost"
            onClick={handleSecurityTest}
            className="w-full text-xs py-1"
          >
            Run Security Test
          </Button>
        </motion.div>
      )}
    </Card>
  );
}
