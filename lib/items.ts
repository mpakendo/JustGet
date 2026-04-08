import { ShoppingItem } from './types';

/**
 * Returns a new array with a new item appended.
 * The new item is always active and gets the current timestamp.
 */
export function addItem(
  items: ShoppingItem[],
  name: string,
  emoji: string,
): ShoppingItem[] {
  const newItem: ShoppingItem = {
    id: crypto.randomUUID(),
    name,
    emoji,
    active: true,
    createdAt: Date.now(),
  };
  return [...items, newItem];
}

/**
 * Returns a new array with the targeted item's `active` flag flipped.
 * If the id is not found, the original array is returned unchanged.
 */
export function toggleItem(items: ShoppingItem[], id: string): ShoppingItem[] {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return items;
  return items.map((item) =>
    item.id === id ? { ...item, active: !item.active } : item,
  );
}

/**
 * Returns a new array with the targeted item removed.
 * If the id is not found, the original array is returned unchanged.
 */
export function deleteItem(items: ShoppingItem[], id: string): ShoppingItem[] {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return items;
  return items.filter((item) => item.id !== id);
}

/**
 * Returns only the items where active === true.
 */
export function filterActive(items: ShoppingItem[]): ShoppingItem[] {
  return items.filter((item) => item.active);
}

/**
 * Returns items sorted ascending by createdAt (oldest first).
 * Does not mutate the original array.
 */
export function sortByCreatedAt(items: ShoppingItem[]): ShoppingItem[] {
  return [...items].sort((a, b) => a.createdAt - b.createdAt);
}
