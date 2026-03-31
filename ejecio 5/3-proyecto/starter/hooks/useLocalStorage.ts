// ============================================
// PROYECTO FINANCIERO: useLocalStorage Hook
// Archivo: hooks/useLocalStorage.ts
// ============================================

import { useState, useEffect } from 'react';

// ============================================
// HOOK useLocalStorage
// ============================================

export const useLocalStorage = <T,>(key: string, initialValue: T) => {
  // ============================================
  // INIT STATE
  // ============================================

  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      if (typeof window === 'undefined') return initialValue;

      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // ============================================
  // SYNC WITH LOCALSTORAGE
  // ============================================

  useEffect(() => {
    try {
      if (typeof window === 'undefined') return;

      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error writing localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  // ============================================
  // SETTER
  // ============================================

  const setValue = (value: T | ((val: T) => T)) => {
    setStoredValue((prev) => {
      try {
        const valueToStore =
          value instanceof Function ? value(prev) : value;
        return valueToStore;
      } catch (error) {
        console.error('Error setting value:', error);
        return prev;
      }
    });
  };

  // ============================================
  // RETURN
  // ============================================

  return [storedValue, setValue] as const;
};
