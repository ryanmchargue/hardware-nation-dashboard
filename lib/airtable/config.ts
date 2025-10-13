// Airtable Configuration
export interface AirtableConfig {
  apiKey: string;
  baseId: string;
  tables: {
    contentScripts: string;
    contentItems: string;
    journalEntries: string;
    equipmentRequests: string;
    ideaCards: string;
    spaceZones: string;
  };
}

// Default table configurations
export const DEFAULT_TABLE_CONFIG = {
  contentScripts: 'Content Scripts',
  contentItems: 'Content Pipeline', 
  journalEntries: 'Daily Journal',
  equipmentRequests: 'Equipment Requests',
  ideaCards: 'Ideation Board',
  spaceZones: 'Space Planning',
};

// Field mappings for each table type
export const FIELD_MAPPINGS = {
  contentScripts: {
    id: 'ID',
    title: 'Title',
    type: 'Type',
    platform: 'Platform',
    status: 'Status',
    content: 'Script Content',
    duration: 'Duration (seconds)',
    keywords: 'Keywords',
    notes: 'Notes',
    assignedTo: 'Assigned To',
    createdAt: 'Created At',
    updatedAt: 'Updated At',
  },
  contentItems: {
    id: 'ID',
    productName: 'Product Name',
    platform: 'Platform',
    status: 'Status',
    progressNote: 'Progress Note',
    createdAt: 'Created At',
    updatedAt: 'Updated At',
  },
  journalEntries: {
    id: 'ID',
    date: 'Date',
    output: 'Creative Output',
    teamThoughts: 'Team Thoughts',
    createdAt: 'Created At',
  },
  equipmentRequests: {
    id: 'ID',
    item: 'Item',
    purpose: 'Purpose',
    cost: 'Cost',
    priority: 'Priority',
    status: 'Status',
    notes: 'Notes',
    createdAt: 'Created At',
  },
  ideaCards: {
    id: 'ID',
    title: 'Title',
    type: 'Type',
    hook: 'Quick Hook',
    tags: 'Tags',
    createdAt: 'Created At',
  },
  spaceZones: {
    id: 'ID',
    zone: 'Zone',
    description: 'Description',
    status: 'Status',
    photoUrl: 'Photo URL',
    createdAt: 'Created At',
  },
};

// Validation helpers
export function validateAirtableConfig(config: Partial<AirtableConfig>): string[] {
  const errors: string[] = [];
  
  if (!config.apiKey) {
    errors.push('Airtable API key is required');
  }
  
  if (!config.baseId) {
    errors.push('Airtable Base ID is required');
  }
  
  if (!config.tables) {
    errors.push('Table configuration is required');
  } else {
    Object.values(config.tables).forEach((tableName, index) => {
      if (!tableName || tableName.trim() === '') {
        const tableKeys = Object.keys(config.tables!);
        errors.push(`Table name for ${tableKeys[index]} cannot be empty`);
      }
    });
  }
  
  return errors;
}

// Helper to get environment config or localStorage config
export function getAirtableConfig(): AirtableConfig | null {
  // First try environment variables (for server-side)
  if (typeof window === 'undefined') {
    const envConfig = {
      apiKey: process.env.AIRTABLE_API_KEY,
      baseId: process.env.AIRTABLE_BASE_ID,
      tables: {
        contentScripts: process.env.AIRTABLE_TABLE_CONTENT_SCRIPTS || DEFAULT_TABLE_CONFIG.contentScripts,
        contentItems: process.env.AIRTABLE_TABLE_CONTENT_ITEMS || DEFAULT_TABLE_CONFIG.contentItems,
        journalEntries: process.env.AIRTABLE_TABLE_JOURNAL_ENTRIES || DEFAULT_TABLE_CONFIG.journalEntries,
        equipmentRequests: process.env.AIRTABLE_TABLE_EQUIPMENT_REQUESTS || DEFAULT_TABLE_CONFIG.equipmentRequests,
        ideaCards: process.env.AIRTABLE_TABLE_IDEA_CARDS || DEFAULT_TABLE_CONFIG.ideaCards,
        spaceZones: process.env.AIRTABLE_TABLE_SPACE_ZONES || DEFAULT_TABLE_CONFIG.spaceZones,
      },
    };
    
    if (envConfig.apiKey && envConfig.baseId) {
      return envConfig as AirtableConfig;
    }
  }
  
  // Fall back to localStorage (for client-side)
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('hn_airtable_config');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load Airtable config from localStorage:', error);
    }
  }
  
  return null;
}

// Save config to localStorage
export function saveAirtableConfig(config: AirtableConfig): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('hn_airtable_config', JSON.stringify(config));
    } catch (error) {
      console.error('Failed to save Airtable config to localStorage:', error);
    }
  }
}
