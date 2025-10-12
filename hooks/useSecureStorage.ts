import { useState, useEffect } from 'react';
import { secureGetItem, secureSetItem, secureRemoveItem } from '@/lib/security';

export function useSecureStorage<T>(key: string, initialValue: T) {
  // Get value from secure storage or use initial value
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = secureGetItem(key);
      return item !== null ? (item as T) : initialValue;
    } catch (error) {
      console.error(`Error reading secure storage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value to secure storage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Save state
      setStoredValue(valueToStore);
      
      // Save to secure storage
      secureSetItem(key, valueToStore);
    } catch (error) {
      console.error(`Error setting secure storage key "${key}":`, error);
    }
  };

  // Remove value from secure storage
  const removeValue = () => {
    try {
      setStoredValue(initialValue);
      secureRemoveItem(key);
    } catch (error) {
      console.error(`Error removing secure storage key "${key}":`, error);
    }
  };

  return [storedValue, setValue, removeValue] as const;
}
