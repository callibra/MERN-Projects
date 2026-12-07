import { useState } from 'react';
import { RotateCcw, Sparkles, TreePine } from 'lucide-react';

const ORNAMENT_SPOTS = [
  { id: 1, x: 110, y: 78, defaultColor: '#ef4444' },
  { id: 2, x: 90, y: 112, defaultColor: '#fbbf24' },
  { id: 3, x: 130, y: 118, defaultColor: '#38bdf8' },
  { id: 4, x: 76, y: 150, defaultColor: '#f472b6' },
  { id: 5, x: 112, y: 146, defaultColor: '#a855f7' },
  { id: 6, x: 144, y: 155, defaultColor: '#ef4444' },
  { id: 7, x: 64, y: 185, defaultColor: '#fbbf24' },
  { id: 8, x: 96, y: 188, defaultColor: '#38bdf8' },
  { id: 9, x: 128, y: 185, defaultColor: '#f472b6' },
  { id: 10, x: 156, y: 188, defaultColor: '#22c55e' },
];

export default function TreeDecorator({ t }) {
  const [placed, setPlaced] = useState([1, 2, 5]);
  const [starOn, setStarOn] = useState(true);
  const [lightsOn, setLightsOn] = useState(true);

  const toggleOrnament = (id) => {
    setPlaced((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addAll = () => {
    setPlaced(ORNAMENT_SPOTS.map((o) => o.id));
    setStarOn(true);
    setLightsOn(true);
  };

  const resetTree = () => {
    setPlaced([]);
    setStarOn(false);
    setLightsOn(false);
  };

  return (
    <div className="rounded-3xl border-4 border-sky-300/60 bg-gradient-to-br from-slate-900/95 to-indigo-950/95 p-6 text-white shadow-2xl sm:p-8">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow">
          <TreePine className="h-6 w-6" />
        </div>
        <div>
          <h2 className="font-display text-2xl font-extrabold text-sky-200 sm:text-3xl">
            {t.treeTitle}
          </h2>
          <p className="text-sm font-bold text-slate-300">
            {t.treeSubtitle}
          </p>
        </div>
      </div>

      <div className="grid items-center gap-6 md:grid-cols-12">
        <div className="flex justify-center md:col-span-7">
          <svg viewBox="0 0 220 245" className="h-72 w-72 drop-shadow-2xl sm:h-80 sm:w-80">
            {/* Стебло */}
            <rect x="96" y="198" width="28" height="32" rx="4" fill="#78350f" />
            {/* Гранки */}
            <polygon points="110,36 62,102 158,102" fill="#15803d" />
            <polygon points="110,68 46,146 174,146" fill="#16a34a" />
            <polygon points="110,104 32,202 188,202" fill="#15803d" />

            {/* Ѕвезда на врвот */}
            <g
              onClick={() => setStarOn((s) => !s)}
              className="cursor-pointer"
            >
              <polygon
                points="110,10 116,24 131,24 119,33 124,47 110,38 96,47 101,33 89,24 104,24"
                fill={starOn ? '#fbbf24' : '#475569'}
                className={starOn ? 'animate-twinkle origin-center' : ''}
              />
            </g>

            {/* Ламбички */}
            {lightsOn && (
              <g className="animate-twinkle">
                <circle cx="96" cy="90" r="3" fill="#fde047" />
                <circle cx="126" cy="94" r="3" fill="#f87171" />
                <circle cx="82" cy="130" r="3" fill="#60a5fa" />
                <circle cx="140" cy="132" r="3" fill="#fde047" />
                <circle cx="62" cy="170" r="3" fill="#f472b6" />
                <circle cx="110" cy="168" r="3" fill="#fde047" />
                <circle cx="160" cy="172" r="3" fill="#60a5fa" />
              </g>
            )}

            {/* Лампиони */}
            {ORNAMENT_SPOTS.map((spot) => {
              const isPlaced = placed.includes(spot.id);
              return (
                <g
                  key={spot.id}
                  onClick={() => toggleOrnament(spot.id)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={spot.x}
                    cy={spot.y}
                    r={isPlaced ? 9 : 7}
                    fill={isPlaced ? spot.defaultColor : 'rgba(255,255,255,0.22)'}
                    stroke={isPlaced ? '#ffffff' : 'rgba(255,255,255,0.5)'}
                    strokeWidth={isPlaced ? 2 : 1.5}
                    strokeDasharray={isPlaced ? 'none' : '3 2'}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="space-y-3 md:col-span-5">
          <div className="rounded-2xl bg-white/10 p-4 text-center">
            <p className="text-sm font-bold text-sky-200">{t.treeCountLabel}</p>
            <p className="font-display text-3xl font-extrabold text-amber-300">
              {placed.length} / {ORNAMENT_SPOTS.length}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setLightsOn((l) => !l)}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-base font-extrabold text-red-950 shadow transition hover:scale-105 hover:bg-amber-300"
          >
            <Sparkles className="h-5 w-5" />
            {lightsOn ? t.lightsOff : t.lightsOn}
          </button>

          <button
            type="button"
            onClick={addAll}
            className="w-full cursor-pointer rounded-2xl bg-emerald-500 px-5 py-3 text-base font-extrabold text-white shadow transition hover:scale-105 hover:bg-emerald-400"
          >
            {t.decorateAll}
          </button>

          <button
            type="button"
            onClick={resetTree}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white/15 px-5 py-3 text-base font-extrabold text-white transition hover:bg-white/25"
          >
            <RotateCcw className="h-5 w-5" />
            {t.startOver}
          </button>
        </div>
      </div>
    </div>
  );
}
