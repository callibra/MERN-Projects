import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

function getTimeUntilNewYear() {
  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  const target = new Date(nextYear, 0, 1, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, nextYear };
}

export default function CountdownTimer({ t }) {
  const [timeLeft, setTimeLeft] = useState(getTimeUntilNewYear);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeUntilNewYear());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: t.days, value: timeLeft.days, color: 'from-red-500 to-rose-600' },
    { label: t.hours, value: timeLeft.hours, color: 'from-emerald-500 to-green-600' },
    { label: t.minutes, value: timeLeft.minutes, color: 'from-amber-400 to-orange-500' },
    { label: t.seconds, value: timeLeft.seconds, color: 'from-sky-400 to-blue-600' },
  ];

  return (
    <section className="mx-auto max-w-4xl px-4 py-4">
      <div className="rounded-3xl border-2 border-amber-300/40 bg-slate-900/75 p-5 shadow-2xl backdrop-blur-md sm:p-7">
        <div className="mb-4 flex items-center justify-center gap-2 text-center">
          <Clock className="h-6 w-6 text-amber-300" />
          <h2 className="font-display text-xl font-bold text-amber-200 sm:text-2xl">
            {t.countdownTitle(timeLeft.nextYear)}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {units.map((unit) => (
            <div
              key={unit.label}
              className={`flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br ${unit.color} p-4 shadow-lg ring-2 ring-white/25 transition-transform hover:scale-105`}
            >
              <span className="font-display text-3xl font-extrabold text-white drop-shadow sm:text-4xl md:text-5xl">
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="mt-1 text-sm font-bold tracking-wide text-white/95 sm:text-base">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
