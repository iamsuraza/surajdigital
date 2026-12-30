export default function Loading() {
  return (
    <div
      className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-6"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="relative flex h-14 w-14 items-center justify-center">
        <span
          className="absolute inset-0 rounded-full border-2 border-surface-alt"
          aria-hidden="true"
        />
        <span
          className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-navy border-r-gold"
          aria-hidden="true"
        />
        <span
          className="h-3 w-3 rounded-full bg-gold"
          aria-hidden="true"
        />
      </div>
      <p className="mt-4 font-display text-sm font-semibold tracking-wide text-navy">
        Suraj Digital
      </p>
      <span className="sr-only">Loading content...</span>
    </div>
  );
}
