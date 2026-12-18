export function SkeletonLine({ className = 'h-4 w-full' }) {
  return (
    <div
      className={`animate-pulse rounded bg-soft-sage/75 ${className}`}
      aria-hidden="true"
    />
  );
}

export function SkeletonCard({ lines = 3, className = '' }) {
  return (
    <div
      className={`bg-light-cream border border-earthy-brown/20 rounded-xl p-5 space-y-3 shadow-(--shadow-warm-sm) ${className}`}
      aria-hidden="true"
    >
      <SkeletonLine className="h-5 w-2/3" />
      {Array.from({ length: lines }).map((_, idx) => (
        <SkeletonLine
          key={idx}
          className={`h-3.5 ${idx === lines - 1 ? 'w-1/2' : 'w-full'}`}
        />
      ))}
    </div>
  );
}

export function FoodCardSkeleton() {
  return (
    <div
      className="bg-light-cream border border-earthy-brown/20 rounded-xl overflow-hidden shadow-(--shadow-warm-sm) flex flex-col"
      aria-hidden="true"
    >
      <div className="h-40 bg-soft-sage/60 animate-pulse" />
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-soft-sage animate-pulse" />
          <SkeletonLine className="h-5 w-3/5" />
        </div>
        <SkeletonLine className="h-3.5 w-full" />
        <SkeletonLine className="h-3.5 w-4/5" />
        <div className="pt-2 flex items-center justify-between gap-3">
          <SkeletonLine className="h-6 w-16" />
          <SkeletonLine className="h-11 w-28 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
