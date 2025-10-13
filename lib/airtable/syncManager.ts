import { AirtableService, SyncResult } from './service';

export interface SyncOptions {
  direction: 'import' | 'export';
  tables: string[];
  forceOverwrite?: boolean;
}
import { AirtableConfig, getAirtableConfig } from './config';
import { 
  ContentScript, 
  ContentItem, 
  JournalEntry, 
  EquipmentRequest, 
  IdeaCard, 
  SpaceZone 
} from '@/types';
import { STORAGE_KEYS } from '@/lib/storage';

export interface SyncStatus {
  isRunning: boolean;
  lastSync: string | null;
  results: Record<string, SyncResult>;
}

export class AirtableSyncManager {
  private service: AirtableService | null = null;
  private status: SyncStatus = {
    isRunning: false,
    lastSync: null,
    results: {},
  };

  constructor() {
    this.initializeService();
  }

  private initializeService(): void {
    const config = getAirtableConfig();
    if (config) {
      this.service = new AirtableService(config);
    }
  }

  public isConfigured(): boolean {
    return this.service !== null;
  }

  public getStatus(): SyncStatus {
    return { ...this.status };
  }

  // Test the Airtable connection
  async testConnection(): Promise<{ success: boolean; message: string }> {
    if (!this.service) {
      return { success: false, message: 'Airtable not configured' };
    }

    try {
      return await this.service.testConnection();
    } catch (error) {
      return { 
        success: false, 
        message: error instanceof Error ? error.message : 'Connection test failed' 
      };
    }
  }

  // Sync all data based on options
  async syncAll(options: SyncOptions): Promise<Record<string, SyncResult>> {
    if (!this.service) {
      throw new Error('Airtable not configured');
    }

    if (this.status.isRunning) {
      throw new Error('Sync already in progress');
    }

    this.status.isRunning = true;
    this.status.results = {};

    try {
      const results: Record<string, SyncResult> = {};

      for (const tableName of options.tables) {
        try {
          const result = await this.syncTable(tableName, options.direction);
          results[tableName] = result;
        } catch (error) {
          results[tableName] = {
            success: false,
            recordsProcessed: 0,
            errors: [error instanceof Error ? error.message : 'Unknown error'],
            message: `Failed to sync ${tableName}`
          };
        }
      }

      this.status.results = results;
      this.status.lastSync = new Date().toISOString();
      this.status.isRunning = false;

      return results;
    } catch (error) {
      this.status.isRunning = false;
      throw error;
    }
  }

  // Sync individual table
  private async syncTable(tableName: string, direction: 'import' | 'export'): Promise<SyncResult> {
    if (!this.service) {
      throw new Error('Airtable service not available');
    }

    const localData = this.getLocalData(tableName);
    
    switch (tableName) {
      case 'contentScripts':
        return await this.service.syncContentScripts(localData as unknown as ContentScript[], direction);
      
      case 'contentItems':
        return await this.service.syncContentItems(localData as unknown as ContentItem[], direction);
      
      case 'journalEntries':
        return await this.service.syncJournalEntries(localData as unknown as JournalEntry[], direction);
      
      case 'equipmentRequests':
        return await this.service.syncEquipmentRequests(localData as unknown as EquipmentRequest[], direction);
      
      case 'ideaCards':
        return await this.service.syncIdeaCards(localData as unknown as IdeaCard[], direction);
      
      case 'spaceZones':
        return await this.service.syncSpaceZones(localData as unknown as SpaceZone[], direction);
      
      default:
        throw new Error(`Unknown table: ${tableName}`);
    }
  }

  // Get local data from localStorage
  private getLocalData(tableName: string): Record<string, unknown>[] {
    if (typeof window === 'undefined') return [];

    try {
      const storageKey = this.getStorageKey(tableName);
      const stored = localStorage.getItem(storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error(`Failed to get local data for ${tableName}:`, error);
      return [];
    }
  }

  // Map table names to storage keys
  private getStorageKey(tableName: string): string {
    const keyMap: Record<string, string> = {
      contentScripts: STORAGE_KEYS.CONTENT_SCRIPTS,
      contentItems: STORAGE_KEYS.CONTENT_ITEMS,
      journalEntries: STORAGE_KEYS.JOURNAL_ENTRIES,
      equipmentRequests: STORAGE_KEYS.EQUIPMENT_REQUESTS,
      ideaCards: STORAGE_KEYS.IDEA_CARDS,
      spaceZones: STORAGE_KEYS.SPACE_ZONES,
    };

    return keyMap[tableName] || tableName;
  }

  // Update local data with imported results
  public updateLocalData(tableName: string, data: Record<string, unknown>[]): void {
    if (typeof window === 'undefined') return;

    try {
      const storageKey = this.getStorageKey(tableName);
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch (error) {
      console.error(`Failed to update local data for ${tableName}:`, error);
    }
  }

  // Get available tables
  public getAvailableTables(): string[] {
    return [
      'contentScripts',
      'contentItems', 
      'journalEntries',
      'equipmentRequests',
      'ideaCards',
      'spaceZones',
    ];
  }

  // Get table display names
  public getTableDisplayNames(): Record<string, string> {
    return {
      contentScripts: 'Content Scripts',
      contentItems: 'Content Pipeline',
      journalEntries: 'Daily Journal',
      equipmentRequests: 'Equipment Requests',
      ideaCards: 'Ideation Board',
      spaceZones: 'Space Planning',
    };
  }

  // Reconfigure service with new config
  public reconfigure(config: AirtableConfig): void {
    this.service = new AirtableService(config);
    this.status = {
      isRunning: false,
      lastSync: null,
      results: {},
    };
  }
}

// Singleton instance
export const airtableSyncManager = new AirtableSyncManager();
