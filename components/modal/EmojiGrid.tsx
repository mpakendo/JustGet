interface EmojiGridProps {
  categoryLabel: string;
  emojis: string[];
  selectedEmoji: string;
  onSelect: (emoji: string) => void;
}

export default function EmojiGrid({ categoryLabel, emojis, selectedEmoji, onSelect }: EmojiGridProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary)] mb-2 mt-4 first:mt-0">
        {categoryLabel}
      </p>
      <div className="flex flex-wrap gap-1">
        {emojis.map((emoji) => {
          const isSelected = emoji === selectedEmoji;
          return (
            <button
              key={emoji}
              type="button"
              onClick={() => onSelect(emoji)}
              aria-label={emoji}
              aria-pressed={isSelected}
              className={[
                'w-10 h-10 flex items-center justify-center rounded-full text-xl transition-colors',
                isSelected
                  ? 'bg-[var(--color-primary)] ring-2 ring-[var(--color-primary)] ring-offset-1'
                  : 'hover:bg-gray-100',
              ].join(' ')}
            >
              {emoji}
            </button>
          );
        })}
      </div>
    </div>
  );
}
