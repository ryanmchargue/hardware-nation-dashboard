// Audit logging system for security monitoring
interface AuditEvent {
  timestamp: string;
  userId?: string;
  action: string;
  resource: string;
  ipAddress?: string;
  userAgent?: string;
  success: boolean;
  details?: Record<string, unknown>;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

class AuditLogger {
  private static instance: AuditLogger;
  private logs: AuditEvent[] = [];

  private constructor() {}

  static getInstance(): AuditLogger {
    if (!AuditLogger.instance) {
      AuditLogger.instance = new AuditLogger();
    }
    return AuditLogger.instance;
  }

  log(event: Omit<AuditEvent, 'timestamp'>): void {
    // Skip logging during server-side rendering
    if (typeof window === 'undefined') {
      return;
    }

    const auditEvent: AuditEvent = {
      ...event,
      timestamp: new Date().toISOString(),
    };

    this.logs.push(auditEvent);
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('🔍 Audit Event:', auditEvent);
    }

    // Store in localStorage for persistence (in production, send to secure logging service)
    this.persistLogs();

    // Alert on critical events
    if (event.severity === 'critical') {
      this.handleCriticalEvent(auditEvent);
    }
  }

  private persistLogs(): void {
    if (typeof window === 'undefined') return;
    
    try {
      // Keep only last 100 logs to prevent storage bloat
      const recentLogs = this.logs.slice(-100);
      localStorage.setItem('hn_audit_logs', JSON.stringify(recentLogs));
    } catch (error) {
      console.error('Failed to persist audit logs:', error);
    }
  }

  private handleCriticalEvent(event: AuditEvent): void {
    // In production, this would send alerts to security team
    if (process.env.NODE_ENV === 'development') {
      console.warn('🚨 CRITICAL SECURITY EVENT (Dev Mode):', event);
    } else {
      console.error('🚨 CRITICAL SECURITY EVENT:', event);
    }
    
    // Could integrate with services like:
    // - Slack notifications
    // - Email alerts
    // - Security monitoring systems
  }

  getLogs(): AuditEvent[] {
    return [...this.logs];
  }

  clearLogs(): void {
    this.logs = [];
    if (typeof window !== 'undefined') {
      localStorage.removeItem('hn_audit_logs');
    }
  }

  // Load logs from storage
  loadPersistedLogs(): void {
    if (typeof window === 'undefined') return;
    
    try {
      const stored = localStorage.getItem('hn_audit_logs');
      if (stored) {
        this.logs = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load persisted audit logs:', error);
    }
  }
}

// Convenience functions
export const auditLogger = AuditLogger.getInstance();

export function logAuthAttempt(success: boolean, details?: Record<string, unknown>): void {
  auditLogger.log({
    action: 'login_attempt',
    resource: 'authentication',
    success,
    details,
    severity: success ? 'low' : 'high',
  });
}

export function logDataAccess(resource: string, action: string, success: boolean): void {
  auditLogger.log({
    action: `data_${action}`,
    resource,
    success,
    severity: success ? 'low' : 'medium',
  });
}

export function logSecurityEvent(event: string, details?: Record<string, unknown>): void {
  auditLogger.log({
    action: 'security_event',
    resource: 'system',
    success: false,
    details: { event, ...details },
    severity: 'critical',
  });
}

export function logSessionEvent(event: string, success: boolean): void {
  auditLogger.log({
    action: `session_${event}`,
    resource: 'session_management',
    success,
    severity: success ? 'low' : 'medium',
  });
}
