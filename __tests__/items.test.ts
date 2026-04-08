import { ShoppingItem } from '../lib/types';
import { addItem, toggleItem, deleteItem, filterActive, sortByCreatedAt } from '../lib/items';

// Stable UUID returned by the mock so tests are deterministic.
const MOCK_UUID = 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';
const MOCK_NOW = 1700000099999;

beforeEach(() => {
  jest.spyOn(crypto, 'randomUUID').mockReturnValue(MOCK_UUID as `${string}-${string}-${string}-${string}-${string}`);
  jest.spyOn(Date, 'now').mockReturnValue(MOCK_NOW);
});

afterEach(() => {
  jest.restoreAllMocks();
});

// ─── Fixtures ────────────────────────────────────────────────────────────────

function makeItem(overrides: Partial<ShoppingItem> = {}): ShoppingItem {
  return {
    id: 'item-1',
    name: 'Milk',
    emoji: '🥛',
    active: true,
    createdAt: 1700000000001,
    ...overrides,
  };
}

// ─── toggleItem ──────────────────────────────────────────────────────────────

describe('toggleItem', () => {
  it('flips an active item to inactive', () => {
    const items = [makeItem({ id: 'a', active: true })];
    const result = toggleItem(items, 'a');
    expect(result[0].active).toBe(false);
  });

  it('flips an inactive item to active', () => {
    const items = [makeItem({ id: 'a', active: false })];
    const result = toggleItem(items, 'a');
    expect(result[0].active).toBe(true);
  });

  it('returns the original array reference when the id is unknown', () => {
    const items = [makeItem({ id: 'a' })];
    const result = toggleItem(items, 'unknown-id');
    expect(result).toBe(items);
  });

  it('does not mutate other items in the array', () => {
    const items = [makeItem({ id: 'a', active: true }), makeItem({ id: 'b', active: true })];
    const result = toggleItem(items, 'a');
    expect(result[1].active).toBe(true);
  });
});

// ─── addItem ─────────────────────────────────────────────────────────────────

describe('addItem', () => {
  it('appends a new item to the array', () => {
    const items = [makeItem({ id: 'a' })];
    const result = addItem(items, 'Bread', '🍞');
    expect(result).toHaveLength(2);
    expect(result[1].name).toBe('Bread');
    expect(result[1].emoji).toBe('🍞');
  });

  it('sets active to true on the new item', () => {
    const result = addItem([], 'Bread', '🍞');
    expect(result[0].active).toBe(true);
  });

  it('populates createdAt using Date.now()', () => {
    const result = addItem([], 'Bread', '🍞');
    expect(result[0].createdAt).toBe(MOCK_NOW);
  });

  it('assigns a UUID from crypto.randomUUID()', () => {
    const result = addItem([], 'Bread', '🍞');
    expect(result[0].id).toBe(MOCK_UUID);
  });

  it('does not mutate the original array', () => {
    const items: ShoppingItem[] = [];
    addItem(items, 'Bread', '🍞');
    expect(items).toHaveLength(0);
  });
});

// ─── deleteItem ───────────────────────────────────────────────────────────────

describe('deleteItem', () => {
  it('removes the item with the matching id', () => {
    const items = [makeItem({ id: 'a' }), makeItem({ id: 'b' })];
    const result = deleteItem(items, 'a');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('b');
  });

  it('returns the original array reference when the id is unknown', () => {
    const items = [makeItem({ id: 'a' })];
    const result = deleteItem(items, 'unknown-id');
    expect(result).toBe(items);
  });

  it('returns an empty array when the only item is deleted', () => {
    const items = [makeItem({ id: 'a' })];
    const result = deleteItem(items, 'a');
    expect(result).toHaveLength(0);
  });
});

// ─── filterActive ─────────────────────────────────────────────────────────────

describe('filterActive', () => {
  it('returns an empty array for an empty list', () => {
    expect(filterActive([])).toHaveLength(0);
  });

  it('returns all items when all are active', () => {
    const items = [makeItem({ id: 'a', active: true }), makeItem({ id: 'b', active: true })];
    expect(filterActive(items)).toHaveLength(2);
  });

  it('returns an empty array when all items are inactive', () => {
    const items = [makeItem({ id: 'a', active: false }), makeItem({ id: 'b', active: false })];
    expect(filterActive(items)).toHaveLength(0);
  });

  it('returns only active items from a mixed list', () => {
    const items = [
      makeItem({ id: 'a', active: true }),
      makeItem({ id: 'b', active: false }),
      makeItem({ id: 'c', active: true }),
    ];
    const result = filterActive(items);
    expect(result).toHaveLength(2);
    expect(result.map((i) => i.id)).toEqual(['a', 'c']);
  });
});

// ─── sortByCreatedAt ──────────────────────────────────────────────────────────

describe('sortByCreatedAt', () => {
  it('returns items in ascending order when already sorted', () => {
    const items = [
      makeItem({ id: 'a', createdAt: 1 }),
      makeItem({ id: 'b', createdAt: 2 }),
      makeItem({ id: 'c', createdAt: 3 }),
    ];
    const result = sortByCreatedAt(items);
    expect(result.map((i) => i.id)).toEqual(['a', 'b', 'c']);
  });

  it('sorts items in reverse order into ascending order', () => {
    const items = [
      makeItem({ id: 'c', createdAt: 3 }),
      makeItem({ id: 'b', createdAt: 2 }),
      makeItem({ id: 'a', createdAt: 1 }),
    ];
    const result = sortByCreatedAt(items);
    expect(result.map((i) => i.id)).toEqual(['a', 'b', 'c']);
  });

  it('returns a single-item array unchanged', () => {
    const items = [makeItem({ id: 'a', createdAt: 5 })];
    const result = sortByCreatedAt(items);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('a');
  });

  it('does not mutate the original array', () => {
    const items = [makeItem({ id: 'b', createdAt: 2 }), makeItem({ id: 'a', createdAt: 1 })];
    sortByCreatedAt(items);
    expect(items[0].id).toBe('b');
  });
});
