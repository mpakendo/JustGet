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

const GENERIC_ITEM_EMOJI = '🛍️';

export const EMOJI_CATALOGUE: EmojiGroup[] = [
  {
    category: 'FOOD',
    label: 'Food & Drink',
    items: [
      { emoji: GENERIC_ITEM_EMOJI, label: 'Generic item' },
      { emoji: '🛒', label: 'Shopping item' },
      // Unicode Emoji v17.0, Food & Drink (CLDR short names; 724–854).
      { emoji: '🍇', label: 'Grapes' }, 
      { emoji: '🍈', label: 'Melon' },
      { emoji: '🍉', label: 'Watermelon' }, 
      { emoji: '🍊', label: 'Tangerines' },
      { emoji: '🍋', label: 'Lemons' }, 
      { emoji: '🍋‍🟩', label: 'Limes' },
      { emoji: '🍌', label: 'Bananas' }, 
      { emoji: '🍍', label: 'Pineapple' },
      { emoji: '🥭', label: 'Mangos' }, 
      { emoji: '🍎', label: 'Apples' },
      { emoji: '🍐', label: 'Pears' },
      { emoji: '🍑', label: 'Peaches' }, 
      { emoji: '🍒', label: 'Cherries' },
      { emoji: '🍓', label: 'Strawberries' }, 
      { emoji: '🫐', label: 'Blueberries' },
      { emoji: '🥝', label: 'Kiwis' }, 
      { emoji: '🍅', label: 'Tomatoes' },
      { emoji: '🫒', label: 'Olives' }, 
      { emoji: '🥑', label: 'Avocados' }, 
      { emoji: '🍆', label: 'Eggplants' },
      { emoji: '🥔', label: 'Potatoes' }, 
      { emoji: '🥕', label: 'Carrots' },
      { emoji: '🌽', label: 'Corn' }, 
      { emoji: '🌶️', label: 'Chilis' },
      { emoji: '🫑', label: 'Bell pepper' }, 
      { emoji: '🥒', label: 'Cucumbers' },
      { emoji: '🥬', label: 'Salad' }, 
      { emoji: '🥦', label: 'Broccoli' },
      { emoji: '🧄', label: 'Garlic' }, 
      { emoji: '🧅', label: 'Onions' },
      { emoji: '🥜', label: 'Peanuts' }, 
      { emoji: '🫘', label: 'Beans' },
      { emoji: '🫚', label: 'Ginger' },
      { emoji: '🫛', label: 'Peas' }, 
      { emoji: '🍄‍🟫', label: 'Mushrooms' },
       { emoji: '🍞', label: 'Bread' },
      { emoji: '🥐', label: 'Croissant' }, 
      { emoji: '🥖', label: 'Baguette' },
      { emoji: '🥞', label: 'Cereal' },
      { emoji: '🧀', label: 'Cheese' },
      { emoji: '🍖', label: 'Pork' }, 
      { emoji: '🍗', label: 'Chicken' },
      { emoji: '🥩', label: 'Steak' }, 
      { emoji: '🥓', label: 'Bacon' },
      { emoji: '🐟', label: 'Fish' },
      { emoji: '🍔', label: 'Hamburger' }, 
      { emoji: '🍕', label: 'Pizza' }, 
      { emoji: '🌭', label: 'Sausages' },
      { emoji: '🥪', label: 'Toast' }, 
      { emoji: '🌮', label: 'Taco' },
      { emoji: '🌯', label: 'Burrito' }, 
      { emoji: '🥚', label: 'Eggs' }, 
      { emoji: '🥗', label: 'Green salad' }, 
      { emoji: '🍿', label: 'Popcorn' },
      { emoji: '🧈', label: 'Butter' }, 
      { emoji: '🧂', label: 'Salt' },
      { emoji: '🥫', label: 'Canned Tomatoes' }, 
      { emoji: '🍘', label: 'Crackers & Snacks' }, 
      { emoji: '🍚', label: 'Rice' },  
      { emoji: '🍝', label: 'Pasta' },
      { emoji: '🍣', label: 'Sushi' }, 
      { emoji: '🍤', label: 'Shrimps' },
      { emoji: '🍨', label: 'Ice cream' }, 
      { emoji: '🍩', label: 'Doughnut' },
      { emoji: '🍪', label: 'Cookies' }, 
      { emoji: '🍰', label: 'Cake' },
      { emoji: '🍫', label: 'Chocolates' },
      { emoji: '🍯', label: 'Honey' },
      { emoji: '🥛', label: 'Milk' },
      { emoji: '☕', label: 'Coffee' }, 
      { emoji: '🫖', label: 'Tea' },
      { emoji: '🍷', label: 'Wine' },
      { emoji: '🍺', label: 'Beer' }, 
      { emoji: '🥤', label: 'Soft drinks' },
      { emoji: '🧃', label: 'Juice' }
    ],
  },
  {
    category: 'HOUSEHOLD',
    label: 'Household',
    items: [
      // Curated from Unicode Emoji v17.0 Objects (home, personal care, and cleaning).
       { emoji: '💡', label: 'Light bulbs' },
      { emoji: '🔋', label: 'Batteries' },
      { emoji: '🚿', label: 'Shower gel' },
      { emoji: '🪒', label: 'Razors' },
      { emoji: '🧴', label: 'Lotion' }, 
      { emoji: '🧻', label: 'Toilet paper' },
      { emoji: '🪣', label: 'Cleaning liquid' }, { emoji: '🧼', label: 'Soap' },
      { emoji: '🫧', label: 'Shampoo' }, { emoji: '🪥', label: 'Toothbrush' }
    ],
  },
  {
    category: 'OTHER',
    label: 'Other',
    items: [
      // Curated from Unicode Emoji v17.0 Objects (shopping, stationery, hardware, and tools).
      { emoji: '🛍️', label: 'Shopping bags' }, { emoji: '📦', label: 'Package' },
      { emoji: '🎁', label: 'Gift' }, 
      { emoji: '🐾', label: 'Pet food' }, { emoji: '🪴', label: 'Flowers' },
      { emoji: '✏️', label: 'Pencil' }, { emoji: '🖌️', label: 'Paintbrush' },
      { emoji: '🔨', label: 'Tools' },  { emoji: '🪛', label: 'Screws' },
      { emoji: '🔩', label: 'Nuts, bolts, nails' }, 
      { emoji: '🪏', label: 'Gardening' },
    ],
  },
];

/** Used when an item's name has no matching emoji. */
export const DEFAULT_EMOJI = GENERIC_ITEM_EMOJI;

/**
 * Finds a catalogue emoji for an item name. The picker itself stays compact;
 * aliases live here so they can be expanded without adding more visible tiles.
 */
const EMOJI_ALIASES: Record<string, string> = {
  apple: '🍎',
  milk: '🥛',
  cheese: '🧀',
  meat: '🥩',
  chicken: '🍗',
  pasta: '🍝',
  rice: '🍚',
  coffee: '☕',
  tea: '🍵',
  juice: '🧃',
  chocolate: '🍫',
  nuts: '🥜',
  oil: '🫚',
  'ice cream': '🍦',
  'toilet roll': '🧻',
  'paper towels': '🧻',
  'dish soap': '🧼',
  'washing up liquid': '🧼',
  'washing-up liquid': '🧼',
  'cleaning spray': '🫧',
  'pet food': '🐾',
  'dog food': '🐾',
  'cat food': '🐾',
  'shopping bag': GENERIC_ITEM_EMOJI,
  shampoo: '🧴',
  conditioner: '🧴',
  'toilet paper': '🧻',
  'laundry basket': '🧺',
  cleaner: '🫧',
  'cleaning supplies': '🫧',
  medicine: '💊',
  batteries: '🔋',
  bulb: '💡',
  'light bulb': '💡',
  tools: '🧰',
  hardware: '🔩',
  saw: '🪚',
  screws: '🔩',
  nails: '🔩',
};

function normaliseItemName(name: string): string {
  return name
    .trim()
    .toLocaleLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function singularForms(word: string): string[] {
  if (word.endsWith('ies')) return [`${word.slice(0, -3)}y`];
  if (word.endsWith('es')) return [word.slice(0, -1), word.slice(0, -2)];
  if (word.endsWith('s')) return [word.slice(0, -1)];
  return [];
}

const CATALOGUE_EMOJIS = new Map(
  EMOJI_CATALOGUE.flatMap((group) => group.items).map(({ label, emoji }) => [
    normaliseItemName(label),
    emoji,
  ]),
);

/** Returns an emoji suggestion for a recognised item name, if one exists. */
export function findEmojiForItemName(name: string): string | undefined {
  const normalisedName = normaliseItemName(name);
  if (!normalisedName) return undefined;

  return [normalisedName, ...singularForms(normalisedName)].reduce<string | undefined>(
    (emoji, candidate) => emoji ?? CATALOGUE_EMOJIS.get(candidate) ?? EMOJI_ALIASES[candidate],
    undefined,
  );
}
