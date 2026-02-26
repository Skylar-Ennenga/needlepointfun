// Product detail loading skeleton

export default function ProductLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
        {/* Gallery skeleton */}
        <div className="flex flex-col gap-4">
          <div className="aspect-square w-full rounded-xl bg-stone-200" />
          <div className="flex gap-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-20 w-20 flex-none rounded-lg bg-stone-200" />
            ))}
          </div>
        </div>

        {/* Info skeleton */}
        <div className="flex flex-col gap-6">
          <div className="h-3 bg-stone-200 rounded w-24" />
          <div className="space-y-3">
            <div className="h-8 bg-stone-200 rounded w-3/4" />
            <div className="h-8 bg-stone-200 rounded w-1/2" />
          </div>
          <div className="h-8 bg-stone-200 rounded w-32" />
          <div className="space-y-3">
            <div className="h-4 bg-stone-200 rounded w-20" />
            <div className="flex gap-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-10 w-20 rounded-md bg-stone-200" />
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <div className="h-12 w-36 rounded-md bg-stone-200" />
            <div className="h-12 flex-1 rounded-md bg-stone-200" />
          </div>
        </div>
      </div>
    </div>
  );
}
