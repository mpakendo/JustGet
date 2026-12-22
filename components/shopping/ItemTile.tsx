import { ShoppingItem } from '../../lib/types';

interface ItemTileProps {
  item: ShoppingItem;
  deleteMode: boolean;
  onToggle: () => void;
  onDelete: () => void;
}

export default function ItemTile({ item, deleteMode, onToggle, onDelete }: ItemTileProps) {
  const isActive = item.active;

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!deleteMode) {
        onToggle();
      }
    }
  }

  function handleTileClick() {
    if (!deleteMode) {
      onToggle();
    }
  }

  function handleDeleteClick(e: React.MouseEvent) {
    e.stopPropagation();
    onDelete();
  }

  const tileStyle: React.CSSProperties = isActive
    ? {
        background: 'var(--color-primary)',
        borderRadius: 'var(--radius-tile)',
        boxShadow: '0 2px 8px rgba(59,130,246,0.25)',
        transition: 'opacity 150ms ease, transform 150ms ease',
      }
    : {
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-tile)',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        transition: 'opacity 150ms ease, transform 150ms ease',
      };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      aria-label={`${item.name}, ${isActive ? 'active' : 'inactive'}`}
      onClick={handleTileClick}
      onKeyDown={handleKeyDown}
      style={{ position: 'relative', ...tileStyle }}
      className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 p-2 select-none"
    >
      {/* Delete badge — only visible in delete mode */}
      {deleteMode && (
        <button
          aria-label={`Remove ${item.name}`}
          onClick={handleDeleteClick}
          style={{
            position: 'absolute',
            top: 2,
            left: 2,
            background: '#EF4444',
            color: '#fff',
            borderRadius: '50%',
            width: 28,
            height: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            lineHeight: 1,
            border: 'none',
            cursor: 'pointer',
            padding: 0,
          }}
        >
          ⊖
        </button>
      )}

      {/* Checkmark badge — only visible when inactive */}
      {!isActive && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            color: 'var(--color-text-secondary)',
            fontSize: 12,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          ✓
        </span>
      )}

      {/* Emoji */}
      <span
        className="text-5xl md:text-4xl leading-none"
        aria-hidden="true"
      >
        {item.emoji}
      </span>

      {/* Label */}
      <span
        className="text-center text-xs font-medium leading-tight"
        style={{ color: isActive ? '#fff' : 'var(--color-text-secondary)' }}
      >
        {item.name}
      </span>
    </div>
  );
}
