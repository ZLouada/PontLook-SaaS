export default function Motif({ radial }: { radial: boolean }) {
  return (
    <svg
      width="50"
      height="44"
      viewBox="0 0 56 48"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {radial
        ? Array.from({ length: 18 }, (_, i) => (
            <path
              key={i}
              d="M28 1V17"
              strokeWidth="2.5"
              transform={`rotate(${i * 20} 28 24)`}
            />
          ))
        : Array.from({ length: 7 }, (_, i) => (
            <path
              key={i}
              d={`M${3 + i * 3.4} 45V27a${25 - i * 3.4} ${25 - i * 3.4} 0 0 1 ${50 - i * 6.8} 0V45`}
              strokeWidth="1.7"
            />
          ))}
    </svg>
  );
}
