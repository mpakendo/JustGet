import { EmojiEntry } from '../../lib/emojiData';

interface EmojiGridProps {
  categoryLabel: string;
  items: EmojiEntry[];
  selectedEmoji: string;
  onSelect: (item: EmojiEntry) => void;
}

export default function EmojiGrid({ categoryLabel, items, selectedEmoji, onSelect }: EmojiGridProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary)] mb-2 mt-4 first:mt-0">
        {categoryLabel}
      </p>
      <div className="flex flex-wrap gap-1">
        {items.map((item) => {
          const isSelected = item.emoji === selectedEmoji;
          return (
            <button
              key={item.emoji}
              type="button"
              onClick={() => onSelect(item)}
              aria-label={item.label}
              aria-pressed={isSelected}
              className={[
                'w-12 h-12 flex items-center justify-center rounded-full text-3xl transition-colors',
                isSelected
                  ? 'bg-[var(--color-primary)] ring-2 ring-[var(--color-primary)] ring-offset-1'
                  : 'hover:bg-gray-100',
              ].join(' ')}
            >
              {item.emoji}
            </button>
          );
        })}
      </div>
    </div>
  );
}
