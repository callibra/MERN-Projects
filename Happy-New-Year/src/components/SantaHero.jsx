import { useEffect, useRef, useState } from 'react';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import SantaIllustration from './SantaIllustration';

const SANTA_MESSAGES = [
  'Хо, хо, хо! Здраво другарче! Подготвен ли си за Нова Година? 🎅',
  'Ирвасот Рудолф штотуку изеде три моркови и е спремен за лет! 🦌',
  'Моите џуџиња вредно ги пакуваат подароците на Северниот Пол! 🎁',
  'Секоја убава желба напишана од срце стигнува директно кај мене! ✨',
  'Не заборавај да се насмевнеш денес — насмевката е најубавиот подарок! 🌟',
  'Хо, хо, хо! Кога ќе завршиш со играта, прати ми писмо подолу! ✉️',
];

function playJingleChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [659.25, 659.25, 659.25, 783.99, 523.25, 587.33, 659.25];
    const times = [0, 0.16, 0.32, 0.52, 0.72, 0.88, 1.05];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + times[idx]);
      gain.gain.setValueAtTime(0.08, ctx.currentTime + times[idx]);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + times[idx] + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + times[idx]);
      osc.stop(ctx.currentTime + times[idx] + 0.24);
    });
  } catch {
    // Прелистувачот не поддржува Web Audio
  }
}

export default function SantaHero({
  t,
  soundOn,
  onSantaGreetingStart,
  onSantaGreetingEnd,
  onToggleSound,
  onGoToLetter,
}) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [bounce, setBounce] = useState(false);
  const santaAudioRef = useRef(null);

  useEffect(() => {
    if (!soundOn) {
      santaAudioRef.current?.pause();
      onSantaGreetingEnd();
    }
  }, [soundOn, onSantaGreetingEnd]);

  const handleNewMessage = () => {
    setMsgIndex((prev) => (prev + 1) % t.santaMessages.length);
    setBounce(true);
    setTimeout(() => setBounce(false), 450);
    if (soundOn) playJingleChime();
  };

  const handleSantaClick = () => {
    setMsgIndex(-1);
    setBounce(true);
    setTimeout(() => setBounce(false), 450);
    if (soundOn && santaAudioRef.current) {
      onSantaGreetingStart();
      santaAudioRef.current.pause();
      santaAudioRef.current.currentTime = 0;
      santaAudioRef.current
        .play()
        .catch((error) => {
          console.error('Could not play the Santa greeting:', error);
          onSantaGreetingEnd();
        });
    }
  };

  return (
    <section className="relative mx-auto max-w-5xl px-4 pt-6 pb-8 sm:pt-10">
      <div className="relative overflow-hidden rounded-[2rem] border-4 border-amber-300/60 bg-gradient-to-b from-red-700/90 via-red-800/90 to-rose-950/95 p-6 shadow-2xl sm:p-10">
        <audio
          ref={santaAudioRef}
          src="/ho-ho-ho.mp3"
          preload="auto"
          onEnded={onSantaGreetingEnd}
          onError={(event) => {
            console.error('Could not load the Santa greeting:', event.currentTarget.error);
            onSantaGreetingEnd();
          }}
        />
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/20 px-3.5 py-1.5 text-xs font-extrabold text-amber-200 ring-1 ring-amber-300/40 sm:text-sm">
            <Sparkles className="h-4 w-4 text-amber-300" />
            {t.badgeNorthPole}
          </span>
          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/25 sm:text-sm"
            aria-label={soundOn ? t.soundOn : t.soundOff}
          >
            {soundOn ? <Volume2 className="h-4 w-4 text-amber-300" /> : <VolumeX className="h-4 w-4 text-slate-300" />}
            <span className="hidden sm:inline">{soundOn ? t.soundOn : t.soundOff}</span>
          </button>
        </div>

        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="text-center md:col-span-7 md:text-left">
            <h1 className="font-display text-3xl leading-tight font-extrabold text-white drop-shadow sm:text-5xl">
              {t.heroTitle1} <span className="text-amber-300">{t.heroTitle2}</span> 🎄
            </h1>
            <p className="mt-3 text-base font-semibold text-red-100 sm:text-lg">
              {t.heroDesc}
            </p>

            <div className="mt-5 rounded-2xl border-2 border-amber-200 bg-white p-4 text-slate-800 shadow-lg">
              <p className="text-base font-extrabold text-red-700 sm:text-lg">
                „{msgIndex === -1 ? t.santaGreeting : t.santaMessages[msgIndex % t.santaMessages.length]}“
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <button
                type="button"
                onClick={handleNewMessage}
                className="cursor-pointer rounded-2xl bg-amber-400 px-6 py-3.5 text-base font-extrabold text-red-950 shadow-lg transition hover:scale-105 hover:bg-amber-300 active:scale-95 sm:text-lg"
              >
                {t.btnNewMsg}
              </button>
              <button
                type="button"
                onClick={onGoToLetter}
                className="cursor-pointer rounded-2xl bg-emerald-500 px-6 py-3.5 text-base font-extrabold text-white shadow-lg transition hover:scale-105 hover:bg-emerald-400 active:scale-95 sm:text-lg"
              >
                {t.btnWriteLetter}
              </button>
            </div>
          </div>

          <SantaIllustration bounce={bounce} onClick={handleSantaClick} tapLabel={t.tapSanta} />
        </div>
      </div>
    </section>
  );
}
