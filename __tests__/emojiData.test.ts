import { DEFAULT_EMOJI, findEmojiForItemName } from '../lib/emojiData';

describe('findEmojiForItemName', () => {
  it('matches a catalogue item regardless of casing', () => {
    expect(findEmojiForItemName('MILK')).toBe('🥛');
  });

  it('matches common plural forms', () => {
    expect(findEmojiForItemName('Apples')).toBe('🍎');
    expect(findEmojiForItemName('Batteries')).toBe('🔋');
  });

  it('matches supported aliases without extending the picker', () => {
    expect(findEmojiForItemName('Dog food')).toBe('🐾');
    expect(findEmojiForItemName('toilet roll')).toBe('🧻');
    expect(findEmojiForItemName('shampoo')).toBe('🫧');
    expect(findEmojiForItemName('tools')).toBe('🔨');
  });

  it('does not suggest an emoji for an unknown or empty name', () => {
    expect(findEmojiForItemName('Birthday card')).toBeUndefined();
    expect(findEmojiForItemName('   ')).toBeUndefined();
  });
});

describe('DEFAULT_EMOJI', () => {
  it('uses a generic shopping-bag emoji', () => {
    expect(DEFAULT_EMOJI).toBe('🛍️');
  });
});
