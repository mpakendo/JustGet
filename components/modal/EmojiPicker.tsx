import { EMOJI_CATALOGUE } from '../../lib/emojiData';
import EmojiGrid from './EmojiGrid';

interface EmojiPickerProps {
  selectedEmoji: string;
  onSelect: (emoji: string) => void;
}

export default function EmojiPicker({ selectedEmoji, onSelect }: EmojiPickerProps) {
  return (
    <div
      className="overflow-y-auto"
      style={{ maxHeight: '240px' }}
    >
      {EMOJI_CATALOGUE.map((group) => (
        <EmojiGrid
          key={group.category}
          categoryLabel={group.label}
          emojis={group.items.map((item) => item.emoji)}
          selectedEmoji={selectedEmoji}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
