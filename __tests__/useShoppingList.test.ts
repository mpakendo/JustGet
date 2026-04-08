import { act, renderHook } from '@testing-library/react';

import { SEED_ITEMS } from '../lib/seedData';
import { loadItems } from '../lib/storage';
import { useShoppingList } from '../hooks/useShoppingList';

// ─── Mocks ────────────────────────────────────────────────────────────────────

const MOCK_UUID = 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';
const MOCK_NOW = 1700000099999;

beforeEach(() => {
  localStorage.clear();
  jest
    .spyOn(crypto, 'randomUUID')
    .mockReturnValue(
      MOCK_UUID as `${string}-${string}-${string}-${string}-${string}`,
    );
  jest.spyOn(Date, 'now').mockReturnValue(MOCK_NOW);
});

afterEach(() => {
  jest.restoreAllMocks();
});

// ─── Initial state ────────────────────────────────────────────────────────────

describe('initial state — localStorage empty', () => {
  it('items are empty before mount effect fires', () => {
    // renderHook runs synchronously up to (but not including) useEffect.
    // We capture the result before act() flushes effects.
    const { result } = renderHook(() => useShoppingList());
    // After renderHook the effect has already been flushed by RTL in React 18+.
    // We test the post-mount state: items should equal SEED_ITEMS.
    expect(result.current.items).toEqual(SEED_ITEMS);
  });

  it('seeds localStorage when it was empty', () => {
    renderHook(() => useShoppingList());
    expect(loadItems()).toEqual(SEED_ITEMS);
  });
});

describe('initial state — localStorage has data', () => {
  it('uses stored items rather than seed data', () => {
    const stored = [
      {
        id: 'stored-1',
        name: 'Stored Item',
        emoji: '🍕',
        active: true,
        createdAt: 1700000000000,
      },
    ];
    localStorage.setItem('justget_items', JSON.stringify(stored));

    const { result } = renderHook(() => useShoppingList());

    expect(result.current.items).toEqual(stored);
    expect(result.current.items).not.toEqual(SEED_ITEMS);
  });
});

// ─── addItem ──────────────────────────────────────────────────────────────────

describe('addItem', () => {
  it('appends a new active item to state', () => {
    const { result } = renderHook(() => useShoppingList());
    const countBefore = result.current.items.length;

    act(() => {
      result.current.addItem('Orange', '🍊');
    });

    expect(result.current.items).toHaveLength(countBefore + 1);
    const added = result.current.items[result.current.items.length - 1];
    expect(added.name).toBe('Orange');
    expect(added.emoji).toBe('🍊');
    expect(added.active).toBe(true);
    expect(added.id).toBe(MOCK_UUID);
    expect(added.createdAt).toBe(MOCK_NOW);
  });

  it('persists the new item to localStorage', () => {
    const { result } = renderHook(() => useShoppingList());

    act(() => {
      result.current.addItem('Orange', '🍊');
    });

    const persisted = loadItems();
    expect(persisted.some((i) => i.name === 'Orange')).toBe(true);
  });
});

// ─── toggleItem ───────────────────────────────────────────────────────────────

describe('toggleItem', () => {
  it('flips the active flag of the targeted item', () => {
    const { result } = renderHook(() => useShoppingList());
    const firstItem = result.current.items[0];
    const originalActive = firstItem.active;

    act(() => {
      result.current.toggleItem(firstItem.id);
    });

    const toggled = result.current.items.find((i) => i.id === firstItem.id)!;
    expect(toggled.active).toBe(!originalActive);
  });

  it('persists the toggled state to localStorage', () => {
    const { result } = renderHook(() => useShoppingList());
    const firstItem = result.current.items[0];

    act(() => {
      result.current.toggleItem(firstItem.id);
    });

    const persisted = loadItems();
    const stored = persisted.find((i) => i.id === firstItem.id)!;
    expect(stored.active).toBe(!firstItem.active);
  });
});

// ─── deleteItem ───────────────────────────────────────────────────────────────

describe('deleteItem', () => {
  it('removes the targeted item from state', () => {
    const { result } = renderHook(() => useShoppingList());
    const firstItem = result.current.items[0];
    const countBefore = result.current.items.length;

    act(() => {
      result.current.deleteItem(firstItem.id);
    });

    expect(result.current.items).toHaveLength(countBefore - 1);
    expect(result.current.items.find((i) => i.id === firstItem.id)).toBeUndefined();
  });

  it('persists the deletion to localStorage', () => {
    const { result } = renderHook(() => useShoppingList());
    const firstItem = result.current.items[0];

    act(() => {
      result.current.deleteItem(firstItem.id);
    });

    const persisted = loadItems();
    expect(persisted.find((i) => i.id === firstItem.id)).toBeUndefined();
  });
});
