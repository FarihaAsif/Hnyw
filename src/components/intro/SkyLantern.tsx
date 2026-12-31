import { useId } from 'react';

interface SkyLanternProps {
  width: number;
  className?: string;
}

/**
 * Pure SVG emerald paper sky lantern with internal warm flame core and soft mint glow.
 * Unique gradient IDs keep multiple depth planes sharp and conflict-free.
 */
export function SkyLantern({ width, className }: SkyLanternProps) {
  const uid = useId().replace(/:/g, '');
  const height = Math.round(width * 1.32);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 80 106"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="54%" r="50%">
          <stop offset="0%" stopColor="#E6F5CC" stopOpacity="0.45" />
          <stop offset="48%" stopColor="#9ED6A3" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#4F8249" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-body`} x1="50%" y1="10%" x2="50%" y2="95%">
          <stop offset="0%" stopColor="#5D9A6B" stopOpacity="0.88" />
          <stop offset="48%" stopColor="#9ED6A3" stopOpacity="0.92" />
          <stop offset="84%" stopColor="#D9E8C2" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#F5D77B" stopOpacity="0.95" />
        </linearGradient>

        <radialGradient id={`${uid}-flame`} cx="50%" cy="76%" r="36%">
          <stop offset="0%" stopColor="#FFF8DF" stopOpacity="0.98" />
          <stop offset="45%" stopColor="#E6F5CC" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#9ED6A3" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft atmospheric outer glow */}
      <circle cx="40" cy="54" r="38" fill={`url(#${uid}-halo)`} />

      {/* Paper lantern silhouette */}
      <path
        d="M23 22 C23 15, 57 15, 57 22 L62 46 C62 63, 53 81, 49 84 L31 84 C27 81, 18 63, 18 46 Z"
        fill={`url(#${uid}-body)`}
      />

      {/* Subtle vertical paper ribs */}
      <path
        d="M40 16.5 L40 84 M29 18.5 C27 42, 29 67, 33.5 84 M51 18.5 C53 42, 51 67, 46.5 84"
        stroke="#092E1B"
        strokeOpacity="0.22"
        strokeWidth="0.9"
      />

      {/* Soft inner glow overlay */}
      <path
        d="M23 22 C23 15, 57 15, 57 22 L62 46 C62 63, 53 81, 49 84 L31 84 C27 81, 18 63, 18 46 Z"
        fill={`url(#${uid}-flame)`}
      />

      {/* Base rim & inner flame */}
      <ellipse
        cx="40"
        cy="84"
        rx="9"
        ry="2.2"
        fill="#174D2B"
        fillOpacity="0.7"
      />
      <ellipse cx="40" cy="83.4" rx="4.2" ry="2.6" fill="#FFF8DF" />
    </svg>
  );
}
