export default function FilterBanner() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto mb-4 flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-600 w-fit"
    >
      <span aria-hidden="true">🔍</span>
      <span>Showing active items only</span>
    </div>
  );
}
