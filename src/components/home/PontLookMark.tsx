interface PontLookMarkProps {
  className?: string;
}

/**
 * Canonical 9-node connected diamond mark for PontLook (#FF5500).
 */
export default function PontLookMark({ className = 'w-5 h-5' }: PontLookMarkProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Diamond lattice edges */}
      <g stroke="#FF5500" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer diamond */}
        <path d="M100 22 L178 100 L100 178 L22 100 Z" />
        {/* Inner cross-bridges */}
        <line x1="61" y1="61" x2="139" y2="139" />
        <line x1="139" y1="61" x2="61" y2="139" />
        <line x1="61" y1="61" x2="139" y2="61" strokeOpacity="0.55" />
        <line x1="61" y1="139" x2="139" y2="139" strokeOpacity="0.55" />
      </g>

      {/* 9-Node Diamond Grid */}
      <g fill="#FF5500">
        {/* Top */}
        <circle cx="100" cy="22" r="14" />
        {/* Upper-left & Upper-right */}
        <circle cx="61" cy="61" r="13" />
        <circle cx="139" cy="61" r="13" />
        {/* Mid-left, Center, Mid-right */}
        <circle cx="22" cy="100" r="14" />
        <circle cx="100" cy="100" r="16" />
        <circle cx="178" cy="100" r="14" />
        {/* Lower-left & Lower-right */}
        <circle cx="61" cy="139" r="13" />
        <circle cx="139" cy="139" r="13" />
        {/* Bottom */}
        <circle cx="100" cy="178" r="14" />
      </g>
    </svg>
  );
}
