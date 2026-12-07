import { useEffect, useRef, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { YOUTUBE_SONGS } from '../data/youtubeSongs';

const CARD_SNOW = [
  { x: 54, y: 120, size: 3, delay: 0 },
  { x: 122, y: 54, size: 2, delay: 1.2 },
  { x: 232, y: 145, size: 3, delay: 0.6 },
  { x: 326, y: 93, size: 2, delay: 1.8 },
  { x: 421, y: 155, size: 3, delay: 0.3 },
  { x: 532, y: 102, size: 2, delay: 1.5 },
  { x: 635, y: 142, size: 3, delay: 0.9 },
  { x: 728, y: 80, size: 2, delay: 2.1 },
  { x: 832, y: 132, size: 3, delay: 0.4 },
  { x: 914, y: 58, size: 2, delay: 1.1 },
  { x: 82, y: 257, size: 2, delay: 1.7 },
  { x: 287, y: 232, size: 2, delay: 0.8 },
  { x: 475, y: 267, size: 3, delay: 2 },
  { x: 658, y: 226, size: 2, delay: 0.2 },
  { x: 874, y: 258, size: 3, delay: 1.4 },
];

const TREE_LIGHTS = [
  { x: 170, y: 242, color: '#fef08a', delay: 0 },
  { x: 133, y: 286, color: '#fb7185', delay: 0.5 },
  { x: 204, y: 300, color: '#7dd3fc', delay: 0.9 },
  { x: 157, y: 341, color: '#fef08a', delay: 1.2 },
  { x: 224, y: 360, color: '#fb7185', delay: 0.3 },
  { x: 116, y: 370, color: '#7dd3fc', delay: 0.8 },
];

function MartinGreetingCard({ lang }) {
  const greeting =
    lang === 'mk' ? 'Среќна Нова Година, Мартин!' : 'Happy New Year, Martin!';
  const wish =
    lang === 'mk'
      ? 'Многу радост, љубов и снежни желби!'
      : 'Wishing you joy, love and a little Christmas magic!';

  return (
    <svg
      viewBox="0 0 960 540"
      role="img"
      aria-label={greeting}
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="martin-card-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10275e" />
          <stop offset="58%" stopColor="#3678ad" />
          <stop offset="100%" stopColor="#c5e8f4" />
        </linearGradient>
        <linearGradient id="martin-card-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="100%" stopColor="#bfe7f3" />
        </linearGradient>
        <radialGradient id="martin-card-glow">
          <stop offset="0%" stopColor="#fff3bd" stopOpacity=".9" />
          <stop offset="100%" stopColor="#fff3bd" stopOpacity="0" />
        </radialGradient>
        <filter id="martin-card-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#082f49" floodOpacity=".45" />
        </filter>
      </defs>

      <rect width="960" height="540" fill="url(#martin-card-sky)" />
      <circle cx="480" cy="260" r="220" fill="url(#martin-card-glow)" opacity=".55" />
      <g transform="translate(40 -40)">
        <circle cx="816" cy="116" r="37" fill="#fff5c2" opacity=".92" />
        <circle cx="832" cy="104" r="36" fill="#275b91" />
      </g>

      <g fill="#fff" opacity=".9">
        <circle cx="75" cy="70" r="2" />
        <circle cx="208" cy="105" r="2" />
        <circle cx="338" cy="43" r="2" />
        <circle cx="609" cy="74" r="2" />
        <circle cx="722" cy="150" r="2" />
        <circle cx="903" cy="195" r="2" />
      </g>
      <path
        d="m470 26 4 11 11 1-9 7 3 11-9-6-9 6 3-11-9-7 11-1z"
        fill="#ffe58a"
        className="martin-card-star"
      />

      <text x="480" y="77" textAnchor="middle" className="martin-card-title">
        {greeting}
      </text>
      <text x="480" y="111" textAnchor="middle" className="martin-card-wish">
        {wish}
      </text>

      <path d="M0 370q115-105 244 0 115-115 251-4 125-108 245 3 106-87 220-4v175H0z" fill="#d9f1f7" />
      <path d="M0 433q168-78 318 3 155-87 325-1 159-76 317 0v105H0z" fill="url(#martin-card-snow)" />

      <g filter="url(#martin-card-shadow)">
        <path d="M165 430V341h29v89" fill="#80512f" />
        <path d="m180 176-73 115h45l-65 93h57l-47 60h166l-47-60h57l-65-93h45z" fill="#087a58" />
        <path d="m180 176-73 115h45l-65 93h57l-47 60h166l-47-60h57l-65-93h45z" fill="#0c8b61" opacity=".75" />
        <path d="m180 157 7 16 17 2-13 11 4 17-15-9-15 9 4-17-13-11 17-2z" fill="#ffdf70" className="martin-card-star" />
        {TREE_LIGHTS.map((light, index) => (
          <circle
            key={index}
            cx={light.x}
            cy={light.y}
            r="7"
            fill={light.color}
            className="martin-card-light"
            style={{ animationDelay: `${light.delay}s` }}
          />
        ))}
      </g>

      <g filter="url(#martin-card-shadow)">
        <rect x="234" y="407" width="46" height="34" rx="4" fill="#d93745" />
        <path d="M257 407v34m-23-23h46" stroke="#ffe58a" strokeWidth="5" />
        <path d="M252 407c-18-15-4-25 5-10 9-15 23-5 5 10" fill="none" stroke="#ffe58a" strokeWidth="5" />
        <rect x="96" y="418" width="42" height="29" rx="4" fill="#347bb2" />
        <path d="M117 418v29m-21-19h42" stroke="#fff" strokeWidth="4" />
      </g>

      <g className="martin-card-santa" filter="url(#martin-card-shadow)">
        <ellipse cx="756" cy="450" rx="88" ry="15" fill="#82b8cd" opacity=".55" />
        <path d="M675 443c4-82 31-126 81-126s77 44 81 126z" fill="#c91f36" />
        <rect x="679" y="419" width="154" height="25" rx="12" fill="#fff" />
        <rect x="710" y="387" width="92" height="17" rx="8" fill="#651b2b" />
        <rect x="747" y="383" width="22" height="24" rx="4" fill="#f7cf62" />
        <ellipse cx="756" cy="292" rx="56" ry="50" fill="#f6c39b" />
        <g transform="translate(-8 -14)">
          <path d="M711 281c6-49 57-68 94-35l7 30c-31-16-67-18-101 5z" fill="#ce2439" />
          <path d="M716 274c29-12 62-11 98 0l-2 15c-35-9-66-9-94 1z" fill="#fff" />
          <circle cx="811" cy="245" r="13" fill="#fff" />
        </g>
        <circle cx="738" cy="293" r="5" fill="#26354a" />
        <circle cx="775" cy="293" r="5" fill="#26354a" />
        <path d="M726 313c8 35 23 54 48 54s40-19 48-54c-15 15-32 19-48 18s-33-3-48-18z" fill="#fff" transform="translate(-8 0)" />
        <ellipse cx="756" cy="311" rx="10" ry="8" fill="#e94a50" />
        <path d="M742 337q14 11 28 0" fill="none" stroke="#a73b37" strokeWidth="4" strokeLinecap="round" />
        <path d="M680 339q-36 7-43 38l18 13q18-20 40-24" fill="#c91f36" />
        <circle cx="652" cy="389" r="15" fill="#fff" />
      </g>

      {CARD_SNOW.map((flake, index) => (
        <circle
          key={index}
          cx={flake.x}
          cy={flake.y}
          r={flake.size}
          fill="#fff"
          className="martin-card-snow"
          style={{ animationDelay: `${flake.delay}s` }}
        />
      ))}
    </svg>
  );
}

export default function MartinPopup({ t, lang, autoPlay, onClose }) {
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [videoStarted, setVideoStarted] = useState(!autoPlay);
  const santaAudioRef = useRef(null);
  const audioStartedRef = useRef(false);

  useEffect(() => {
    if (!autoPlay || audioStartedRef.current) return;
    const audio = santaAudioRef.current;
    if (!audio) return;

    audioStartedRef.current = true;
    audio.play().catch((error) => {
      console.error('Could not play the Santa greeting in Martin’s popup:', error);
      setVideoStarted(true);
    });
  }, [autoPlay]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onClose();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [onClose]);

  const newYearSong = YOUTUBE_SONGS[0];
  const nextYear = new Date().getFullYear() + 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-md sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={t.martinSubtitle}
    >
      <div className="animate-pop-in relative max-h-[94vh] w-full max-w-xl overflow-y-auto rounded-[2rem] border border-amber-200/80 bg-gradient-to-br from-rose-950 via-red-800 to-indigo-950 p-5 text-center text-white shadow-[0_0_70px_rgba(251,191,36,0.3)] sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute top-8 left-8 text-2xl text-amber-200/70">✦</span>
          <span className="absolute top-24 right-10 text-xl text-rose-200/70">✧</span>
          <span className="absolute bottom-28 left-10 text-xl text-amber-200/60">❄</span>
          <span className="absolute right-8 bottom-16 text-2xl text-rose-200/60">✦</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t.martinClose}
          className="absolute top-3 right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:rotate-90 hover:bg-white/20"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="relative">
          <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full border border-amber-200/40 bg-amber-300/10 px-4 py-1.5 text-xs font-extrabold tracking-widest text-amber-100 uppercase">
            <Sparkles className="h-4 w-4" />
            {t.martinCardKicker}
            <Sparkles className="h-4 w-4" />
          </div>
          <p className="mt-2 font-display text-xl font-extrabold text-amber-100 drop-shadow sm:text-2xl">
            {t.martinSubtitle}
          </p>

          {autoPlay && !videoStarted && (
            <audio
              ref={santaAudioRef}
              src="/ho-ho-ho.mp3"
              preload="auto"
              onEnded={() => setVideoStarted(true)}
            />
          )}

          <div className="my-5 overflow-hidden rounded-2xl border border-amber-200/50 bg-black shadow-xl ring-4 ring-white/5">
            <div className="aspect-video w-full">
              {videoStarted ? (
                <iframe
                  src={`https://www.youtube.com/embed/${newYearSong.videoId}?rel=0&autoplay=${autoPlay ? 1 : 0}&playsinline=1`}
                  title={lang === 'mk' ? newYearSong.titleMk : newYearSong.titleEn}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full"
                />
              ) : (
                <MartinGreetingCard lang={lang} />
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200/30 bg-gradient-to-r from-amber-300/15 via-white/10 to-rose-300/15 px-4 py-3">
            <p className="font-display text-xl font-extrabold text-amber-200 sm:text-2xl">
              🎅 {t.martinYearGreeting(nextYear)} 🎉
            </p>
            <p className="mt-1 text-sm font-bold text-rose-100">
              🎁 🎄 ✨
            </p>
          </div>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/30 px-4 py-1.5 text-xs font-extrabold text-amber-100 sm:text-sm">
            <span>{t.martinTimer}</span>
            <span className="font-display text-base text-amber-300">
              00:{String(secondsLeft).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
