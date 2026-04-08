export type EmojiCategory = 'FOOD' | 'HOUSEHOLD' | 'OTHER';

export interface EmojiEntry {
  emoji: string;
  label: string;
}

export interface EmojiGroup {
  category: EmojiCategory;
  label: string;
  items: EmojiEntry[];
}

export const EMOJI_CATALOGUE: EmojiGroup[] = [
  {
    category: 'FOOD',
    label: 'Food & Drink',
    items: [
      { emoji: '🥛', label: 'Milk' },
      { emoji: '🍞', label: 'Bread' },
      { emoji: '🥚', label: 'Egg' },
      { emoji: '🧀', label: 'Cheese' },
      { emoji: '🧈', label: 'Butter' },
      { emoji: '🍎', label: 'Apple' },
      { emoji: '🍌', label: 'Banana' },
      { emoji: '🍊', label: 'Orange' },
      { emoji: '🍋', label: 'Lemon' },
      { emoji: '🍇', label: 'Grapes' },
      { emoji: '🍓', label: 'Strawberry' },
      { emoji: '🫐', label: 'Blueberry' },
      { emoji: '🥕', label: 'Carrot' },
      { emoji: '🥦', label: 'Broccoli' },
      { emoji: '🥑', label: 'Avocado' },
      { emoji: '🍅', label: 'Tomato' },
      { emoji: '🥔', label: 'Potato' },
      { emoji: '🧅', label: 'Onion' },
      { emoji: '🫚', label: 'Oil' },
      { emoji: '🍗', label: 'Chicken' },
      { emoji: '🥩', label: 'Meat' },
      { emoji: '🐟', label: 'Fish' },
      { emoji: '🍝', label: 'Pasta' },
      { emoji: '🍚', label: 'Rice' },
      { emoji: '☕', label: 'Coffee' },
      { emoji: '🍵', label: 'Tea' },
      { emoji: '🧃', label: 'Juice' },
      { emoji: '🍫', label: 'Chocolate' },
      { emoji: '🍦', label: 'Ice Cream' },
      { emoji: '🥜', label: 'Nuts' },
    ],
  },
  {
    category: 'HOUSEHOLD',
    label: 'Household',
    items: [
      { emoji: '🧻', label: 'Toilet Paper' },
      { emoji: '🧼', label: 'Soap' },
      { emoji: '🧽', label: 'Sponge' },
      { emoji: '🧹', label: 'Broom' },
      { emoji: '🧺', label: 'Laundry Basket' },
      { emoji: '🫧', label: 'Bubbles / Cleaner' },
      { emoji: '🪥', label: 'Toothbrush' },
      { emoji: '🪒', label: 'Razor' },
      { emoji: '💊', label: 'Medicine' },
      { emoji: '🕯️', label: 'Candle' },
      { emoji: '🔋', label: 'Battery' },
      { emoji: '💡', label: 'Light Bulb' },
    ],
  },
  {
    category: 'OTHER',
    label: 'Other',
    items: [
      { emoji: '📦', label: 'Package' },
      { emoji: '📰', label: 'Newspaper' },
      { emoji: '📮', label: 'Post' },
      { emoji: '🎁', label: 'Gift' },
      { emoji: '🛒', label: 'Shopping Cart' },
      { emoji: '🐾', label: 'Pet Food' },
      { emoji: '🪴', label: 'Plant' },
      { emoji: '✏️', label: 'Pencil' },
      { emoji: '📎', label: 'Paperclip' },
      { emoji: '🔑', label: 'Key' },
    ],
  },
];

/** Returns the first emoji in the catalogue — used as the default selection in the Add Item modal. */
export const DEFAULT_EMOJI = EMOJI_CATALOGUE[0].items[0].emoji;
