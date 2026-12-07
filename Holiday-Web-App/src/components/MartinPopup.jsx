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
        <linearGradient id="martin-card-moonlight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fffde7" />
          <stop offset="55%" stopColor="#ffe58a" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <linearGradient id="martin-card-santa-coat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f04452" />
          <stop offset="100%" stopColor="#a80f2b" />
        </linearGradient>
        <linearGradient id="martin-card-santa-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="100%" stopColor="#d9edf2" />
        </linearGradient>
        <filter id="martin-card-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#082f49" floodOpacity=".45" />
        </filter>
      </defs>

      <rect width="960" height="540" fill="url(#martin-card-sky)" />
      <circle cx="480" cy="260" r="220" fill="url(#martin-card-glow)" opacity=".55" />
      <g className="martin-card-moon">
        <g transform="translate(790 38)">
          <circle cx="10.5" cy="12" r="15" fill="url(#martin-card-glow)" opacity=".8" transform="scale(4)" />
          <path
            d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.463.402.807a6.5 6.5 0 0 0 8.268 8.268c.344-.215.829-.003.807.397z"
            fill="url(#martin-card-moonlight)"
            stroke="#fff4c2"
            strokeWidth=".45"
            transform="scale(4)"
          />
          <circle cx="7.5" cy="9" r=".8" fill="#f3bd4d" opacity=".65" transform="scale(4)" />
          <circle cx="10" cy="15.5" r=".55" fill="#f3bd4d" opacity=".55" transform="scale(4)" />
        </g>
        <path d="m883 57 3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fff6c9" className="martin-card-star" />
        <path d="m786 96 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffe58a" className="martin-card-star" />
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
        <ellipse cx="765" cy="475" rx="101" ry="13" fill="#82b8cd" opacity=".55" />
        <path d="M714 422h43v39h-43zM774 422h43v39h-43z" fill="#a91630" />
        <path d="M710 449h48v16c0 8-7 13-16 13h-33c-8 0-13-5-13-12s5-13 14-17z" fill="#26354a" />
        <path d="M773 449h48l14 17c5 7 0 12-9 12h-34c-9 0-16-5-16-13z" fill="#26354a" />
        <path d="M704 350c-25-10-42-30-56-61l-25 16c10 39 34 66 69 81z" fill="url(#martin-card-santa-coat)" />
        <path d="m649 286 18-11 18 23-19 15z" fill="url(#martin-card-santa-fur)" />
        <path d="M640 273c-9-5-20-1-24 8-4 8 1 17 10 20l15 5 13-13-4-15z" fill="#f6c39b" />
        <path d="M826 344c23-16 34-38 38-66l-29-8c-9 27-25 44-48 55z" fill="url(#martin-card-santa-coat)" />
        <path d="m828 271 24-9 15 25-24 10z" fill="url(#martin-card-santa-fur)" />
        <path d="M849 254c2-10 12-16 21-12 9 3 12 13 7 21l-8 14-18 2-8-15z" fill="#f6c39b" />
        <path d="M679 455c1-69 17-111 48-130 21-13 55-13 76 0 31 19 47 61 48 130-55 27-117 27-172 0z" fill="url(#martin-card-santa-coat)" />
        <path d="M752 328h26v128h-26z" fill="url(#martin-card-santa-fur)" />
        <path d="M681 435c53 20 115 20 168 0l2 21c-55 26-117 26-172 0z" fill="url(#martin-card-santa-fur)" />
        <path d="M687 391h156v23H687z" fill="#542633" />
        <rect x="751" y="386" width="28" height="33" rx="5" fill="#f6cf62" />
        <rect x="758" y="393" width="14" height="19" rx="2" fill="#8b5a27" />
        <circle cx="792" cy="365" r="4" fill="#ffe58a" />
        <circle cx="792" cy="381" r="4" fill="#ffe58a" />
        <ellipse cx="765" cy="258" rx="58" ry="59" fill="#f6c39b" />
        <ellipse cx="710" cy="263" rx="10" ry="15" fill="#edb18e" />
        <ellipse cx="820" cy="263" rx="10" ry="15" fill="#edb18e" />
        <path d="M711 255c-14 17-8 39 10 45l16-22zM819 255c14 17 8 39-10 45l-16-22z" fill="url(#martin-card-santa-fur)" />
        <path d="M719 278c-5 29 3 57 23 73 13 11 34 11 47 0 20-16 28-44 23-73-14 12-29 17-46 17s-33-5-47-17z" fill="url(#martin-card-santa-fur)" />
        <path d="M738 251q9-8 18 0M774 251q9-8 18 0" fill="none" stroke="#75443b" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="747" cy="264" rx="4" ry="6" fill="#26354a" />
        <ellipse cx="783" cy="264" rx="4" ry="6" fill="#26354a" />
        <circle cx="748" cy="262" r="1.5" fill="#fff" />
        <circle cx="784" cy="262" r="1.5" fill="#fff" />
        <ellipse cx="765" cy="281" rx="9" ry="7" fill="#e94a50" />
        <path d="M765 283c-13-15-29-10-31 2 7 9 19 12 31 5 12 7 24 4 31-5-2-12-18-17-31-2z" fill="#fff" stroke="#d9edf2" strokeWidth="2" />
        <path d="M754 299q11 8 22 0" fill="none" stroke="#a73b37" strokeWidth="3" strokeLinecap="round" />
        <path d="M708 226c3-39 24-68 57-78 27-8 56 6 65 34l9 40c-43-18-88-18-131 4z" fill="url(#martin-card-santa-coat)" />
        <path d="M706 221c39-16 84-17 135-1l-2 21c-49-15-92-14-131 4z" fill="url(#martin-card-santa-fur)" />
        <circle cx="831" cy="171" r="17" fill="url(#martin-card-santa-fur)" />
        <path d="M717 227c13 4 24 3 34-3" fill="none" stroke="#ff8990" strokeWidth="4" strokeLinecap="round" opacity=".8" />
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
