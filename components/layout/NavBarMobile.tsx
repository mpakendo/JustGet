interface NavBarMobileProps {
  filterActive: boolean;
  deleteMode: boolean;
  onFilterToggle: () => void;
  onDeleteToggle: () => void;
  onAddItem: () => void;
}

// Simple funnel SVG icon (no icon library)
function FunnelIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 3h12l-4.5 5.5V13l-3-1.5V8.5L2 3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

// Simple trash SVG icon (no icon library)
function TrashIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="5" y="6" width="1.5" height="5" rx="0.5" fill="currentColor" />
      <rect x="9.5" y="6" width="1.5" height="5" rx="0.5" fill="currentColor" />
      <path
        d="M2.5 4h11M6 4V2.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5V4M3.5 4l.75 9.5h7.5L12.5 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function NavBarMobile({
  filterActive,
  deleteMode,
  onFilterToggle,
  onDeleteToggle,
  onAddItem,
}: NavBarMobileProps) {
  return (
    <nav
      className="flex md:hidden fixed bottom-0 left-0 right-0 z-50 w-full bg-white border-t border-gray-200 justify-around items-center px-4 pt-2"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 8px)' }}
    >
      {/* Filter button */}
      <button
        type="button"
        onClick={onFilterToggle}
        aria-pressed={filterActive}
        className={`flex flex-col items-center gap-0.5 min-w-[56px] py-1 rounded-lg transition-colors ${
          filterActive ? 'text-blue-600' : 'text-gray-500'
        }`}
      >
        <FunnelIcon />
        <span className="text-xs font-medium">Active only</span>
      </button>

      {/* Add button — prominent central circle */}
      <button
        type="button"
        onClick={onAddItem}
        aria-label="Add item"
        className="flex items-center justify-center w-14 h-14 rounded-full text-white text-3xl font-light shadow-md transition-colors -mt-6"
        style={{ background: 'var(--color-primary)' }}
      >
        +
      </button>

      {/* Delete button */}
      <button
        type="button"
        onClick={onDeleteToggle}
        aria-pressed={deleteMode}
        className={`flex flex-col items-center gap-0.5 min-w-[56px] py-1 rounded-lg transition-colors ${
          deleteMode ? 'text-red-500' : 'text-gray-500'
        }`}
      >
        <TrashIcon />
        <span className="text-xs font-medium">{deleteMode ? 'Done' : 'Delete'}</span>
      </button>
    </nav>
  );
}
