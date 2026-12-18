import { useState, useEffect } from 'react';

/**
 * React state hook synchronized with window.localStorage.
 * Gracefully handles malformed JSON or restricted storage environments.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        return JSON.parse(item);
      }
    } catch {
      // Fallback to initialValue when storage is unavailable or corrupted
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Ignore write errors (e.g. private mode quota exceeded)
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
