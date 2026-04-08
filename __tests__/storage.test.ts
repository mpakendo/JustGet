import { ShoppingItem } from '../lib/types';
import { loadItems, saveItems, STORAGE_KEY } from '../lib/storage';

// jsdom provides a real localStorage implementation.
// We reset it before each test to ensure isolation.
beforeEach(() => {
  localStorage.clear();
});

// ─── Fixtures ────────────────────────────────────────────────────────────────

const SAMPLE_ITEMS: ShoppingItem[] = [
  {
    id: '00000000-0000-0000-0000-000000000001',
    name: 'Milk',
    emoji: '🥛',
    active: true,
    createdAt: 1700000000001,
  },
  {
    id: '00000000-0000-0000-0000-000000000002',
    name: 'Bread',
    emoji: '🍞',
    active: false,
    createdAt: 1700000000002,
  },
];

// ─── loadItems ────────────────────────────────────────────────────────────────

describe('loadItems', () => {
  it('returns an empty array when localStorage has no entry for the key', () => {
    expect(loadItems()).toEqual([]);
  });

  it('correctly parses a valid stored array', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_ITEMS));
    const result = loadItems();
    expect(result).toEqual(SAMPLE_ITEMS);
  });

  it('returns an empty array when the stored value is corrupt JSON', () => {
    localStorage.setItem(STORAGE_KEY, 'not-valid-json{{{');
    expect(loadItems()).toEqual([]);
  });

  it('returns an empty array when localStorage.getItem throws (e.g. SecurityError)', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementationOnce(() => {
      throw new DOMException('Access denied', 'SecurityError');
    });
    expect(loadItems()).toEqual([]);
  });
});

// ─── saveItems ────────────────────────────────────────────────────────────────

describe('saveItems', () => {
  it('writes the items as serialised JSON to the correct key', () => {
    saveItems(SAMPLE_ITEMS);
    const stored = localStorage.getItem(STORAGE_KEY);
    expect(stored).toBe(JSON.stringify(SAMPLE_ITEMS));
  });

  it('can round-trip: saveItems then loadItems returns the same data', () => {
    saveItems(SAMPLE_ITEMS);
    expect(loadItems()).toEqual(SAMPLE_ITEMS);
  });

  it('silently handles a thrown error (e.g. quota exceeded)', () => {
    jest.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => {
      throw new DOMException('QuotaExceededError');
    });
    // Should not throw.
    expect(() => saveItems(SAMPLE_ITEMS)).not.toThrow();
  });
});
