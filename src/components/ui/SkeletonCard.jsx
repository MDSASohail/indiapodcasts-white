const SkeletonCard = () => (
  <div className="bg-card border border-border rounded-2xl overflow-hidden animate-pulse">
    <div className="bg-border w-full" style={{ aspectRatio: "16/9" }} />
    <div className="p-5">
      <div className="h-3 bg-border rounded-full w-1/3 mb-3" />
      <div className="h-4 bg-border rounded-full w-full mb-2" />
      <div className="h-4 bg-border rounded-full w-4/5 mb-4" />
      <div className="h-3 bg-border rounded-full w-2/3 mb-2" />
      <div className="h-3 bg-border rounded-full w-1/2 mb-4" />
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-border" />
          <div>
            <div className="h-3 bg-border rounded-full w-20 mb-1" />
            <div className="h-2 bg-border rounded-full w-16" />
          </div>
        </div>
        <div className="h-3 bg-border rounded-full w-16" />
      </div>
    </div>
  </div>
);

export const SkeletonGrid = ({ count = 6 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default SkeletonCard;