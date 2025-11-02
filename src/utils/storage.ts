/**
 * Storage utility for persistent data
 * Uses in-memory storage for development, can be replaced with MMKV for production
 */

// Simple in-memory storage implementation for MVP
// Replace with actual MMKV when running on device
class SimpleStorage {
  private storage = new Map<string, string>();

  getString(key: string): string | undefined {
    return this.storage.get(key);
  }

  set(key: string, value: string): void {
    this.storage.set(key, value);
  }

  delete(key: string): void {
    this.storage.delete(key);
  }

  clearAll(): void {
    this.storage.clear();
  }

  contains(key: string): boolean {
    return this.storage.has(key);
  }
}

export const storage = new SimpleStorage();

/**
 * Get a value from storage
 */
export function getStorageItem<T>(key: string): T | null {
  const value = storage.getString(key);
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

/**
 * Set a value in storage
 */
export function setStorageItem<T>(key: string, value: T): void {
  storage.set(key, JSON.stringify(value));
}

/**
 * Remove a value from storage
 */
export function removeStorageItem(key: string): void {
  storage.delete(key);
}

/**
 * Clear all storage
 */
export function clearStorage(): void {
  storage.clearAll();
}

/**
 * Check if a key exists
 */
export function hasStorageItem(key: string): boolean {
  return storage.contains(key);
}
