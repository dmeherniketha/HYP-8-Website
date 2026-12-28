/**
 * Angular section transition strip.
 * Keeps dividers razor-clean and subtle — no oversized decorative SVGs.
 */
export function HudDivider({ from = '#090A10', to = '#111323', flip = false }) {
  return (
    <div
      className="relative w-full h-10 sm:h-12 overflow-hidden leading-none pointer-events-none select-none"
      style={{ backgroundColor: from }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className={`w-full h-full block ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <polygon points="0,48 0,34 112,34 136,12 1440,12 1440,48" fill={to} />
        <polyline
          points="0,34 112,34 136,12 1440,12"
          fill="none"
          stroke="rgba(243,241,245,0.1)"
          strokeWidth="1"
        />
        <line
          x1="112"
          y1="34"
          x2="136"
          y2="12"
          stroke="#FF854A"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
