/** Six roles connected to a shared center. Pure SVG, no analytics data. */
export function ConnectedNodes({ className = "" }: { className?: string }) {
  const nodes = [[180, 42], [299, 111], [299, 249], [180, 318], [61, 249], [61, 111]];
  return (
    <svg viewBox="0 0 360 360" fill="none" aria-hidden="true" className={className}>
      {nodes.map(([x, y], index) => (
        <g key={index}>
          <path d={`M180 180L${x} ${y}`} pathLength="1" stroke="#283128" strokeWidth="6" strokeLinecap="round" className="draw-line" />
          <circle cx={x} cy={y} r="29" fill={index === 0 || index === 3 ? "currentColor" : "#283128"} />
        </g>
      ))}
      <circle cx="180" cy="180" r="54" fill="#1b211b" />
      <circle cx="180" cy="180" r="43" fill="currentColor" />
      <path d="M166 180H194M180 166V194" stroke="#080a08" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}
