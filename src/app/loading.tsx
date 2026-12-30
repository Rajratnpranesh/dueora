export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-forest/20 border-t-forest" aria-hidden />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
