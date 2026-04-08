import { useEffect, useState } from 'react';

import {
  addItem as addItemPure,
  deleteItem as deleteItemPure,
  toggleItem as toggleItemPure,
} from '../lib/items';
import { SEED_ITEMS } from '../lib/seedData';
import { loadItems, saveItems } from '../lib/storage';
import { ShoppingItem } from '../lib/types';

/**
 * Central state hook for the shopping list.
 *
 * Starts with an empty array to avoid SSR/hydration mismatches, then
 * reads localStorage after mount. If localStorage is empty the seed
 * catalogue is used so first-time visitors see example data.
 *
 * Mutations delegate to the pure functions in lib/items.ts so all
 * business logic stays testable without React.
 */
export function useShoppingList(): {
  items: ShoppingItem[];
  addItem: (name: string, emoji: string) => void;
  toggleItem: (id: string) => void;
  deleteItem: (id: string) => void;
} {
  const [items, setItems] = useState<ShoppingItem[]>([]);

  // Hydrate from localStorage after the first client render.
  useEffect(() => {
    const stored = loadItems();
    if (stored.length === 0) {
      saveItems(SEED_ITEMS);
      setItems(SEED_ITEMS);
    } else {
      setItems(stored);
    }
  }, []);

  function addItem(name: string, emoji: string): void {
    setItems((prev) => {
      const next = addItemPure(prev, name, emoji);
      saveItems(next);
      return next;
    });
  }

  function toggleItem(id: string): void {
    setItems((prev) => {
      const next = toggleItemPure(prev, id);
      saveItems(next);
      return next;
    });
  }

  function deleteItem(id: string): void {
    setItems((prev) => {
      const next = deleteItemPure(prev, id);
      saveItems(next);
      return next;
    });
  }

  return { items, addItem, toggleItem, deleteItem };
}
