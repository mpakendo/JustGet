import { EMOJI_CATALOGUE, EmojiEntry } from '../../lib/emojiData';
import EmojiGrid from './EmojiGrid';

interface EmojiPickerProps {
  selectedEmoji: string;
  onSelect: (item: EmojiEntry) => void;
}

export default function EmojiPicker({ selectedEmoji, onSelect }: EmojiPickerProps) {
  return (
    <div
      className="-mx-1 overflow-y-auto px-1 pb-1"
      style={{ maxHeight: '240px' }}
    >
      {EMOJI_CATALOGUE.map((group) => (
        <EmojiGrid
          key={group.category}
          categoryLabel={group.label}
          items={group.items}
          selectedEmoji={selectedEmoji}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
