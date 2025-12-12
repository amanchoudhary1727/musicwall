const SkeletonCard = () => {
  return (
    <div className="music-card">
      <div className="skeleton-shimmer w-full h-[180px]" />
      <div className="p-3 space-y-2">
        <div className="skeleton-shimmer h-3 w-20 rounded" />
        <div className="skeleton-shimmer h-4 w-3/4 rounded" />
      </div>
    </div>
  );
};

export default SkeletonCard;
