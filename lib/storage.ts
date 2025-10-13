// Local storage utility functions for Phase 1

export function getLocalStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error);
    return defaultValue;
  }
}

export function setLocalStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting localStorage key "${key}":`, error);
  }
}

export function removeLocalStorage(key: string): void {
  if (typeof window === 'undefined') return;
  
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing localStorage key "${key}":`, error);
  }
}

// Storage keys
export const STORAGE_KEYS = {
  JOURNAL_ENTRIES: 'journal_entries',
  CONTENT_ITEMS: 'content_items',
  REFERENCE_VIDEOS: 'reference_videos',
  ANALYTICS_DATA: 'analytics_data',
  EQUIPMENT_REQUESTS: 'equipment_requests',
  IDEA_CARDS: 'idea_cards',
  SPACE_ZONES: 'space_zones',
  YOUTUBE_VIDEOS: 'youtube_videos',
  TIKTOK_VIDEOS: 'tiktok_videos',
  X_POSTS: 'x_posts',
  INSTAGRAM_POSTS: 'instagram_posts',
  CONTENT_SCRIPTS: 'content_scripts',
} as const;

