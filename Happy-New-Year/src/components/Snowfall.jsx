import { useMemo } from 'react';

export default function Snowfall() {
  const flakes = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: `${(i * 3.7 + (i % 5) * 2) % 100}%`,
      size: 10 + (i % 4) * 5,
      duration: 8 + (i % 7) * 2.2,
      delay: -(i % 8) * 1.5,
      opacity: 0.45 + (i % 4) * 0.14,
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="animate-snowfall absolute -top-8 select-none text-white"
          style={{
            left: flake.left,
            fontSize: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            opacity: flake.opacity,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
