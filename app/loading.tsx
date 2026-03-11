// app/loading.tsx
export default function Loading() {
  return (
    <div className="min-h-screen bg-white animate-pulse">
      {/* Hero skeleton */}
      <div className="h-64 bg-navy-900/10" />
      {/* Content skeleton */}
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-6">
        <div className="h-6 bg-slate-200 rounded-full w-32 mx-auto" />
        <div className="h-10 bg-slate-200 rounded-xl w-80 mx-auto" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-48 bg-slate-100 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
