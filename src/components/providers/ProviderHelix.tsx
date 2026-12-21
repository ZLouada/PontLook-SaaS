import styles from './ProvidersPage.module.css';

// Nested pointed arches echo the entryway in the hero. Each phase changes
// the vanishing point and the arc of the passage through it.
const views = [
  [135, -48, 24],
  [0, -95, -20],
  [-126, -18, 32],
  [0, 27, 0],
];
const ribs = Array.from({ length: 34 }, (_, i) => i / 33);
export default function ProviderHelix({ active }: { active: number }) {
  const [x, y, turn] = views[active];
  return (
    <svg className={styles.passage} viewBox="-320 -285 640 570" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="pl-copper" x1="0" x2="1" y1="0" y2="0.9">
          <stop stopColor="#ffac68" />
          <stop offset=".33" stopColor="#ff5c00" />
          <stop offset=".7" stopColor="#ff813d" />
          <stop offset="1" stopColor="#ffce99" />
        </linearGradient>
      </defs>
      {ribs.map((t, i) => {
        const depth = 1 - t;
        return (
          <g
            key={i}
            style={{
              transform: `translate(${x * depth}px,${y * depth}px) rotate(${turn * Math.sin(t * Math.PI)}deg) scale(${0.18 + 0.82 * t * t})`,
              transitionDelay: `${i * 11}ms`,
            }}
            opacity={0.23 + 0.74 * t}
          >
            <path
              d="M-181 204V-23 Q-181-130 0-235 Q181-130 181-23 V204Z"
              stroke="url(#pl-copper)"
              strokeWidth={i % 8 === 1 ? 2.6 : 1.15}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        );
      })}
      <g style={{ transform: `translate(${x}px,${y}px)` }}>
        <circle r="10" fill="#ff6a1a" />
        <circle key={active} r="19" stroke="#ff813d" className={styles.pulse} />
      </g>
    </svg>
  );
}
