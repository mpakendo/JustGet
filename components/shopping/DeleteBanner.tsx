export default function DeleteBanner() {
  return (
    <div
      role="alert"
      className="mx-auto mb-4 flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-2 text-sm text-red-700 w-fit"
    >
      <span aria-hidden="true">⚠️</span>
      <span>Tap the red badge on any item to remove it</span>
    </div>
  );
}
