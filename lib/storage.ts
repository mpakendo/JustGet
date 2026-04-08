import { ShoppingItem } from './types';

export const STORAGE_KEY = 'justget_items';

/**
 * Reads the item list from localStorage.
 * Returns an empty array on any error (missing key, corrupt JSON, SecurityError).
 * Never throws.
 */
export function loadItems(): ShoppingItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return [];
    return JSON.parse(raw) as ShoppingItem[];
  } catch {
    return [];
  }
}

/**
 * Writes the item list to localStorage as JSON.
 * Silently fails on quota errors or security restrictions.
 * Never throws.
 */
export function saveItems(items: ShoppingItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Silently ignore — in-memory state remains usable for the current session.
  }
}
