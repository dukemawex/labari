export function LoadingGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Ana lodawa / Loading">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-36 animate-pulse rounded-xl border border-[#0A4A2E]/20 bg-[#F5F0E8]" />
      ))}
    </div>
  );
}
