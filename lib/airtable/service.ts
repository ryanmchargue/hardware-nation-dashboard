import Airtable from 'airtable';
import { AirtableConfig, FIELD_MAPPINGS } from './config';
import { 
  ContentScript, 
  ContentItem, 
  JournalEntry, 
  EquipmentRequest, 
  IdeaCard, 
  SpaceZone 
} from '@/types';

export interface SyncResult {
  success: boolean;
  recordsProcessed: number;
  errors: string[];
  message: string;
}

export interface SyncOptions {
  direction: 'import' | 'export';
  tables: string[];
  forceOverwrite?: boolean;
}

export class AirtableService {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private airtable: any;
  private config: AirtableConfig;

  constructor(config: AirtableConfig) {
    this.config = config;
    this.airtable = new Airtable({ apiKey: config.apiKey }).base(config.baseId);
  }

  // Content Scripts
  async syncContentScripts(data: ContentScript[], direction: 'import' | 'export'): Promise<SyncResult> {
    const table = this.airtable(this.config.tables.contentScripts);
    const fieldMapping = FIELD_MAPPINGS.contentScripts;
    
    try {
      if (direction === 'export') {
        return await this.exportToAirtable(table, data as unknown as Record<string, unknown>[], fieldMapping, 'Content Scripts');
      } else {
        const importedData = await this.importFromAirtable(table, fieldMapping);
        return {
          success: true,
          recordsProcessed: importedData.length,
          errors: [],
          message: `Successfully imported ${importedData.length} content scripts from Airtable`
        };
      }
    } catch (error) {
      return {
        success: false,
        recordsProcessed: 0,
        errors: [error instanceof Error ? error.message : 'Unknown error'],
        message: 'Failed to sync content scripts'
      };
    }
  }

  // Content Items
  async syncContentItems(data: ContentItem[], direction: 'import' | 'export'): Promise<SyncResult> {
    const table = this.airtable(this.config.tables.contentItems);
    const fieldMapping = FIELD_MAPPINGS.contentItems;
    
    try {
      if (direction === 'export') {
        return await this.exportToAirtable(table, data as unknown as Record<string, unknown>[], fieldMapping, 'Content Items');
      } else {
        const importedData = await this.importFromAirtable(table, fieldMapping);
        return {
          success: true,
          recordsProcessed: importedData.length,
          errors: [],
          message: `Successfully imported ${importedData.length} content items from Airtable`
        };
      }
    } catch (error) {
      return {
        success: false,
        recordsProcessed: 0,
        errors: [error instanceof Error ? error.message : 'Unknown error'],
        message: 'Failed to sync content items'
      };
    }
  }

  // Journal Entries
  async syncJournalEntries(data: JournalEntry[], direction: 'import' | 'export'): Promise<SyncResult> {
    const table = this.airtable(this.config.tables.journalEntries);
    const fieldMapping = FIELD_MAPPINGS.journalEntries;
    
    try {
      if (direction === 'export') {
        return await this.exportToAirtable(table, data as unknown as Record<string, unknown>[], fieldMapping, 'Journal Entries');
      } else {
        const importedData = await this.importFromAirtable(table, fieldMapping);
        return {
          success: true,
          recordsProcessed: importedData.length,
          errors: [],
          message: `Successfully imported ${importedData.length} journal entries from Airtable`
        };
      }
    } catch (error) {
      return {
        success: false,
        recordsProcessed: 0,
        errors: [error instanceof Error ? error.message : 'Unknown error'],
        message: 'Failed to sync journal entries'
      };
    }
  }

  // Equipment Requests
  async syncEquipmentRequests(data: EquipmentRequest[], direction: 'import' | 'export'): Promise<SyncResult> {
    const table = this.airtable(this.config.tables.equipmentRequests);
    const fieldMapping = FIELD_MAPPINGS.equipmentRequests;
    
    try {
      if (direction === 'export') {
        return await this.exportToAirtable(table, data as unknown as Record<string, unknown>[], fieldMapping, 'Equipment Requests');
      } else {
        const importedData = await this.importFromAirtable(table, fieldMapping);
        return {
          success: true,
          recordsProcessed: importedData.length,
          errors: [],
          message: `Successfully imported ${importedData.length} equipment requests from Airtable`
        };
      }
    } catch (error) {
      return {
        success: false,
        recordsProcessed: 0,
        errors: [error instanceof Error ? error.message : 'Unknown error'],
        message: 'Failed to sync equipment requests'
      };
    }
  }

  // Idea Cards
  async syncIdeaCards(data: IdeaCard[], direction: 'import' | 'export'): Promise<SyncResult> {
    const table = this.airtable(this.config.tables.ideaCards);
    const fieldMapping = FIELD_MAPPINGS.ideaCards;
    
    try {
      if (direction === 'export') {
        return await this.exportToAirtable(table, data as unknown as Record<string, unknown>[], fieldMapping, 'Idea Cards');
      } else {
        const importedData = await this.importFromAirtable(table, fieldMapping);
        return {
          success: true,
          recordsProcessed: importedData.length,
          errors: [],
          message: `Successfully imported ${importedData.length} idea cards from Airtable`
        };
      }
    } catch (error) {
      return {
        success: false,
        recordsProcessed: 0,
        errors: [error instanceof Error ? error.message : 'Unknown error'],
        message: 'Failed to sync idea cards'
      };
    }
  }

  // Space Zones
  async syncSpaceZones(data: SpaceZone[], direction: 'import' | 'export'): Promise<SyncResult> {
    const table = this.airtable(this.config.tables.spaceZones);
    const fieldMapping = FIELD_MAPPINGS.spaceZones;
    
    try {
      if (direction === 'export') {
        return await this.exportToAirtable(table, data as unknown as Record<string, unknown>[], fieldMapping, 'Space Zones');
      } else {
        const importedData = await this.importFromAirtable(table, fieldMapping);
        return {
          success: true,
          recordsProcessed: importedData.length,
          errors: [],
          message: `Successfully imported ${importedData.length} space zones from Airtable`
        };
      }
    } catch (error) {
      return {
        success: false,
        recordsProcessed: 0,
        errors: [error instanceof Error ? error.message : 'Unknown error'],
        message: 'Failed to sync space zones'
      };
    }
  }

  // Generic export method
  private async exportToAirtable(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    table: any,
    data: Record<string, unknown>[],
    fieldMapping: Record<string, string>,
    dataType: string
  ): Promise<SyncResult> {
    if (data.length === 0) {
      return {
        success: true,
        recordsProcessed: 0,
        errors: [],
        message: `No ${dataType.toLowerCase()} to export`
      };
    }

    const records = data.map(item => {
      const record: Record<string, unknown> = {};
      
      Object.entries(fieldMapping).forEach(([localField, airtableField]) => {
        const value = item[localField as keyof typeof item];
        
        if (value !== undefined && value !== null) {
          // Handle special field types
          if (localField === 'keywords' && Array.isArray(value)) {
            record[airtableField] = value.join(', ');
          } else if (localField === 'tags' && Array.isArray(value)) {
            record[airtableField] = value.join(', ');
          } else if (localField.includes('date') || localField.includes('At')) {
            record[airtableField] = new Date(value as string).toISOString();
          } else {
            record[airtableField] = value;
          }
        }
      });
      
      return { fields: record };
    });

    const batchSize = 10; // Airtable API limit
    const batches = [];
    for (let i = 0; i < records.length; i += batchSize) {
      batches.push(records.slice(i, i + batchSize));
    }

    let totalProcessed = 0;
    const errors: string[] = [];

    for (const batch of batches) {
      try {
        await table.create(batch);
        totalProcessed += batch.length;
      } catch (error) {
        errors.push(error instanceof Error ? error.message : 'Unknown batch error');
      }
    }

    return {
      success: errors.length === 0,
      recordsProcessed: totalProcessed,
      errors,
      message: `Exported ${totalProcessed} ${dataType.toLowerCase()} to Airtable`
    };
  }

  // Generic import method
  private async importFromAirtable(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    table: any,
    fieldMapping: Record<string, string>
  ): Promise<Record<string, unknown>[]> {
    const records: Record<string, unknown>[] = [];
    const reverseMapping = Object.fromEntries(
      Object.entries(fieldMapping).map(([local, airtable]) => [airtable, local])
    );

    await table.select({
      maxRecords: 1000, // Adjust based on your needs
      view: 'Grid view'
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    }).eachPage((pageRecords: any, fetchNextPage: any) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      pageRecords.forEach((record: any) => {
        const item: Record<string, unknown> = { id: record.id };
        
        Object.entries(reverseMapping).forEach(([airtableField, localField]) => {
          const value = record.fields[airtableField];
          
          if (value !== undefined && value !== null) {
            // Handle special field types
            if (localField === 'keywords' || localField === 'tags') {
              item[localField] = typeof value === 'string' ? value.split(',').map(s => s.trim()) : value;
            } else if (localField.includes('date') || localField.includes('At')) {
              item[localField] = new Date(value).toISOString();
            } else {
              item[localField] = value;
            }
          }
        });
        
        records.push(item);
      });
      
      fetchNextPage();
    });

    return records;
  }

  // Test connection
  async testConnection(): Promise<{ success: boolean; message: string }> {
    try {
      const table = this.airtable(this.config.tables.contentScripts);
      await table.select({ maxRecords: 1 }).firstPage();
      return { success: true, message: 'Successfully connected to Airtable' };
    } catch (error) {
      return { 
        success: false, 
        message: error instanceof Error ? error.message : 'Failed to connect to Airtable' 
      };
    }
  }
}
