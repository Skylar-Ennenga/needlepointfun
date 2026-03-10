// Collection page loading skeleton

export default function CollectionLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 animate-pulse">
      <div className="mb-10 space-y-3">
        <div className="h-8 bg-stone-200 rounded w-56" />
        <div className="h-4 bg-stone-200 rounded w-80" />
        <div className="h-3 bg-stone-200 rounded w-20" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="rounded-lg border border-stone-100 overflow-hidden">
            <div className="aspect-square bg-stone-200" />
            <div className="p-4 space-y-2">
              <div className="h-4 bg-stone-200 rounded w-3/4" />
              <div className="h-3 bg-stone-200 rounded w-full" />
              <div className="h-4 bg-stone-200 rounded w-1/3 mt-2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
