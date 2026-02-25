export default function SkeletonTable() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-10 animate-pulse rounded-xl bg-slate-200/60 dark:bg-slate-700/40" />
      ))}
    </div>
  );
}
