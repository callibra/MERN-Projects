import { useEffect, useRef, useState } from 'react';

const FIREWORK_COLORS = ['#facc15', '#fb7185', '#38bdf8'];
const FIREWORK_BURSTS = [
  { className: 'left-2 top-1', delay: '0ms' },
  { className: 'right-2 top-4', delay: '140ms' },
  { className: 'bottom-8 left-4', delay: '280ms' },
];

export default function SantaIllustration({ bounce, onClick, tapLabel }) {
  const [showFireworks, setShowFireworks] = useState(false);
  const [fireworkKey, setFireworkKey] = useState(0);
  const fireworkTimeout = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(fireworkTimeout.current);
    },
    [],
  );

  const handleClick = () => {
    onClick();
    setFireworkKey((key) => key + 1);
    setShowFireworks(true);
    window.clearTimeout(fireworkTimeout.current);
    fireworkTimeout.current = window.setTimeout(() => {
      setShowFireworks(false);
    }, 1400);
  };

  return (
    <div className="relative flex flex-col items-center justify-center md:col-span-5">
      {showFireworks &&
        FIREWORK_BURSTS.map((burst, burstIndex) => (
          <svg
            key={`${fireworkKey}-${burstIndex}`}
            viewBox="0 0 100 100"
            aria-hidden="true"
            className={`animate-firework pointer-events-none absolute z-10 h-14 w-14 drop-shadow-lg sm:h-16 sm:w-16 ${burst.className}`}
            style={{ animationDelay: burst.delay }}
          >
            <circle cx="50" cy="50" r="8" fill="#fff" />
            {Array.from({ length: 10 }, (_, rayIndex) => (
              <g
                key={rayIndex}
                transform={`rotate(${rayIndex * 36} 50 50)`}
              >
                <line
                  x1="50"
                  y1="36"
                  x2="50"
                  y2="15"
                  stroke={FIREWORK_COLORS[burstIndex]}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle cx="50" cy="8" r="3" fill={FIREWORK_COLORS[burstIndex]} />
              </g>
            ))}
          </svg>
        ))}
      <button
        type="button"
        onClick={handleClick}
        title="Ho, ho, ho!"
        className={`cursor-pointer rounded-full p-2 transition-transform focus:outline-none ${
          bounce ? 'scale-110' : 'animate-float-slow hover:scale-105'
        }`}
      >
        <svg viewBox="0 0 220 220" className="h-52 w-52 drop-shadow-2xl sm:h-64 sm:w-64" aria-label="Santa Claus">
          <circle cx="110" cy="110" r="100" fill="#bae6fd" opacity="0.22" />
          <circle cx="110" cy="118" r="46" fill="#fed7aa" />
          <path d="M55 85 C65 25, 155 25, 165 85 Z" fill="#dc2626" />
          <path d="M155 45 C180 50, 190 75, 180 90" stroke="#dc2626" strokeWidth="18" strokeLinecap="round" fill="none" />
          <circle cx="182" cy="92" r="14" fill="#ffffff" />
          <rect x="48" y="76" width="124" height="22" rx="11" fill="#ffffff" />
          <circle cx="84" cy="126" r="8" fill="#fb7185" opacity="0.55" />
          <circle cx="136" cy="126" r="8" fill="#fb7185" opacity="0.55" />
          <circle cx="93" cy="110" r="5.5" fill="#1e293b" />
          <circle cx="127" cy="110" r="5.5" fill="#1e293b" />
          <circle cx="95" cy="108" r="2" fill="#ffffff" />
          <circle cx="129" cy="108" r="2" fill="#ffffff" />
          <path d="M60 124 C58 175, 85 198, 110 198 C135 198, 162 175, 160 124 C145 135, 130 132, 110 132 C90 132, 75 135, 60 124 Z" fill="#ffffff" />
          <path d="M110 124 C95 118, 78 125, 76 135 C90 138, 102 134, 110 129 C118 134, 130 138, 144 135 C142 125, 125 118, 110 124 Z" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
          <circle cx="110" cy="120" r="9" fill="#ef4444" />
          <path d="M98 142 Q110 153 122 142" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      </button>
      <span className="mt-1 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-200">
        {tapLabel}
      </span>
    </div>
  );
}

