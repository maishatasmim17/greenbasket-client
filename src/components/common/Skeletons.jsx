export const ProductGridSkeleton = ({ count = 8 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="gb-card overflow-hidden animate-pulse">
        <div className="aspect-[4/3] bg-slate-200/80" />
        <div className="p-4 space-y-3">
          <div className="flex justify-between">
            <div className="h-3.5 w-20 bg-slate-200 rounded-full" />
            <div className="h-3.5 w-14 bg-slate-200 rounded-full" />
          </div>
          <div className="h-5 w-4/5 bg-slate-200 rounded" />
          <div className="h-3.5 w-1/2 bg-slate-100 rounded" />
          <div className="pt-2 flex items-center justify-between">
            <div className="h-6 w-20 bg-slate-200 rounded" />
            <div className="h-9 w-24 bg-slate-200 rounded-xl" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const DashboardSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="gb-card p-5 h-28 bg-white">
          <div className="h-4 w-24 bg-slate-200 rounded mb-3" />
          <div className="h-8 w-28 bg-slate-200 rounded" />
        </div>
      ))}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <div className="lg:col-span-2 gb-card h-72 bg-white" />
      <div className="gb-card h-72 bg-white" />
    </div>
    <div className="gb-card h-64 bg-white" />
  </div>
);
