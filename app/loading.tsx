// Global loading skeleton — shown by Next.js via React Suspense
// while the home page server component fetches data.

export default function Loading() {
  return (
    <div className="animate-pulse">
      {/* Hero skeleton */}
      <div className="h-[70vh] min-h-[480px] max-h-[800px] w-full bg-stone-200" />

      {/* Intro section skeleton */}
      <div className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="aspect-[4/3] w-full rounded-2xl bg-stone-200" />
          <div className="space-y-4">
            <div className="h-10 bg-stone-200 rounded w-3/4" />
            <div className="h-4 bg-stone-200 rounded w-full" />
            <div className="h-4 bg-stone-200 rounded w-5/6" />
            <div className="h-4 bg-stone-200 rounded w-4/6" />
            <div className="h-10 bg-stone-200 rounded w-36 mt-4" />
          </div>
        </div>
      </div>

      {/* Category grid skeleton */}
      <div className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="h-8 bg-stone-200 rounded w-48 mx-auto mb-10" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="aspect-square rounded-xl bg-stone-200" />
          ))}
        </div>
      </div>

      {/* Product strip skeleton */}
      <div className="py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto mb-8 flex items-center justify-between">
          <div className="h-8 bg-stone-200 rounded w-40" />
          <div className="flex gap-2">
            <div className="h-9 w-9 rounded-full bg-stone-200" />
            <div className="h-9 w-9 rounded-full bg-stone-200" />
          </div>
        </div>
        <div className="flex gap-4 pl-4 sm:pl-8 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex-none w-[260px] sm:w-[300px]">
              <div className="aspect-square rounded-lg bg-stone-200 mb-3" />
              <div className="h-4 bg-stone-200 rounded w-3/4 mb-2" />
              <div className="h-3 bg-stone-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
