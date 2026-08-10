import BrandLogo from '../layout/BrandLogo';


interface NavBarDesktopProps {
  activeCount: number;
  totalCount: number;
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
      width="16"
      height="16"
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
      width="16"
      height="16"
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

export default function NavBarDesktop({
  activeCount,
  totalCount,
  filterActive,
  deleteMode,
  onFilterToggle,
  onDeleteToggle,
  onAddItem,
}: NavBarDesktopProps) {
  return (
    <header
      className="hidden md:flex sticky top-0 z-50 w-full bg-white border-b border-gray-200 items-center justify-between px-[12.5%] py-3"
    >
      {/* Left: wordmark + badge */}
      <div className="flex items-center gap-3">
        {/* 
        <span className="text-2xl" aria-hidden="true">🛒</span> 
        <span className="text-xl font-semibold text-gray-900 tracking-tight">Just Get</span>

        
        */}

              <BrandLogo size={44} priority />
              <span className="text-3xl font-semibold leading-none text-gray-900">Just Get</span>
          

        <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold text-white" style={{ background: 'var(--color-primary)' }}>
          {activeCount}/{totalCount}
        </span>
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-2">
        {/* Filter button */}
        <button
          type="button"
          onClick={onFilterToggle}
          aria-pressed={filterActive}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
            filterActive
              ? 'bg-blue-50 border-blue-300 text-blue-700'
              : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
        >
          <FunnelIcon />
          {filterActive ? 'Show All' : 'Active Only'}
        </button>

        {/* Delete button */}
        <button
          type="button"
          onClick={onDeleteToggle}
          aria-pressed={deleteMode}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
            deleteMode
              ? 'bg-red-50 border-red-300 text-red-600'
              : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
        >
          <TrashIcon />
          {deleteMode ? '✕ Done' : 'Delete'}
        </button>

        {/* Add Item button */}
        <button
          type="button"
          onClick={onAddItem}
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white transition-colors"
          style={{ background: 'var(--color-primary)' }}
        >
          + Add Item
        </button>
      </div>
    </header>
  );
}
