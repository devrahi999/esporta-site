/** Decorative rhythm, not measured platform activity. No values or axes. */
export function ActivityChart({ className = "" }: { className?: string }) {
  const heights = [32, 56, 43, 74, 61, 90, 70, 82];
  return (
    <div aria-hidden="true" className={`flex h-24 items-end gap-[3%] ${className}`}>
      {heights.map((height, index) => (
        <span key={index} className="activity-bar min-w-0 flex-1 rounded-t-md bg-surface-3" style={{ height: `${height}%`, background: [3, 5, 7].includes(index) ? "linear-gradient(0deg, #24d51a, #a5f45a)" : undefined, animationDelay: `${index * 45}ms` }} />
      ))}
    </div>
  );
}
