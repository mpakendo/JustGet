import { ShoppingItem } from './types';

/**
 * Hardcoded seed items shown on first load when localStorage is empty.
 * UUIDs and timestamps are stable so tests and snapshots are deterministic.
 */
export const SEED_ITEMS: ShoppingItem[] = [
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
  {
    id: '00000000-0000-0000-0000-000000000003',
    name: 'Eggs',
    emoji: '🥚',
    active: true,
    createdAt: 1700000000003,
  },
  {
    id: '00000000-0000-0000-0000-000000000004',
    name: 'Apples',
    emoji: '🍎',
    active: true,
    createdAt: 1700000000004,
  },
  {
    id: '00000000-0000-0000-0000-000000000005',
    name: 'Bananas',
    emoji: '🍌',
    active: true,
    createdAt: 1700000000005,
  },
  {
    id: '00000000-0000-0000-0000-000000000006',
    name: 'Cheese',
    emoji: '🧀',
    active: true,
    createdAt: 1700000000006,
  },
  {
    id: '00000000-0000-0000-0000-000000000007',
    name: 'Butter',
    emoji: '🧈',
    active: true,
    createdAt: 1700000000007,
  },
];
