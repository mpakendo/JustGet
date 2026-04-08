interface ItemNameInputProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

export default function ItemNameInput({ value, onChange, onClear }: ItemNameInputProps) {
  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Item name"
        maxLength={30}
        autoFocus
        className="w-full px-4 py-3 pr-10 rounded-xl border border-gray-200 bg-gray-50 text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] text-base focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear input"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded-full bg-gray-300 text-gray-600 text-xs hover:bg-gray-400 transition-colors"
        >
          ✕
        </button>
      )}
    </div>
  );
}
