/** An abstract identity motif, never a metric or percentage. */
export function ProgressRing({ className = "", segmented = false }: {
  className?: string;
  segmented?: boolean;
}) {
  const gradient = useId();
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={gradient} x1="30" y1="170" x2="165" y2="25" gradientUnits="userSpaceOnUse">
          <stop stopColor="#24d51a" /><stop offset="1" stopColor="#a5f45a" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="72" stroke="#252d25" strokeWidth="24" />
      <circle cx="100" cy="100" r="49" fill="#1b211b" />
      <g className="ring-segments">
        <circle cx="100" cy="100" r="72" pathLength="100" stroke={`url(#${gradient})`} strokeWidth="24" strokeLinecap="round" strokeDasharray={segmented ? "24 9.333" : "72 28"} transform="rotate(-90 100 100)" />
      </g>
    </svg>
  );
}
import { useId } from "react";
