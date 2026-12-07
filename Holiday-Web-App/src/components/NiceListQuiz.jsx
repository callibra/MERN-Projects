import { useState } from 'react';
import { RotateCcw, Star } from 'lucide-react';

const QUESTIONS = [
  {
    q: 'Дали ги собираш играчките откако ќе си играш? 🧸',
    emoji: '🧹',
  },
  {
    q: 'Дали ги слушаш мама и тато и кажуваш „Благодарам“? 💖',
    emoji: '🙏',
  },
  {
    q: 'Дали делиш играчки или бонбончиња со другарчињата? 🍬',
    emoji: '🤝',
  },
  {
    q: 'Дали ги миеш запчињата пред спиење? 🪥',
    emoji: '😁',
  },
  {
    q: 'Дали ги сакаш животните и природата? 🐶🌲',
    emoji: '🐾',
  },
];

export default function NiceListQuiz({ t }) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = t.quizQuestions;

  const handleAnswer = (points) => {
    const nextScore = score + points;
    if (step + 1 < questions.length) {
      setScore(nextScore);
      setStep((s) => s + 1);
    } else {
      setScore(nextScore);
      setFinished(true);
    }
  };

  const restart = () => {
    setStep(0);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="rounded-3xl border-4 border-emerald-300/60 bg-gradient-to-br from-emerald-900/95 to-teal-950/95 p-6 text-white shadow-2xl sm:p-8">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-red-950 shadow">
          <Star className="h-6 w-6 fill-current" />
        </div>
        <div>
          <h2 className="font-display text-2xl font-extrabold text-amber-200 sm:text-3xl">
            {t.quizTitle}
          </h2>
          <p className="text-sm font-bold text-emerald-100">
            {t.quizSubtitle}
          </p>
        </div>
      </div>

      {finished ? (
        <div className="animate-pop-in mt-4 rounded-2xl bg-white/10 p-6 text-center ring-2 ring-amber-300/60">
          <div className="text-6xl">🏅</div>
          <h3 className="font-display mt-3 text-2xl font-extrabold text-amber-300 sm:text-3xl">
            {score >= 8 ? t.quizWinHigh : t.quizWinGood}
          </h3>
          <p className="mt-2 text-base font-bold text-emerald-50">
            {t.quizResult(score, questions.length * 2)}
          </p>
          <button
            type="button"
            onClick={restart}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3 text-base font-extrabold text-red-950 shadow-lg transition hover:scale-105 hover:bg-amber-300"
          >
            <RotateCcw className="h-5 w-5" />
            {t.quizPlayAgain}
          </button>
        </div>
      ) : (
        <div className="mt-4">
          <div className="mb-3 flex items-center justify-between text-xs font-extrabold text-emerald-200 sm:text-sm">
            <span>{t.quizProgress(step + 1, questions.length)}</span>
            <span>{t.quizStars} {score} ⭐</span>
          </div>
          <div className="mb-5 h-3 w-full overflow-hidden rounded-full bg-emerald-950">
            <div
              className="h-full rounded-full bg-amber-400 transition-all duration-300"
              style={{ width: `${((step + 1) / questions.length) * 100}%` }}
            />
          </div>

          <div className="rounded-2xl bg-white p-5 text-center text-slate-800 shadow-lg">
            <div className="text-4xl">{questions[step].emoji}</div>
            <p className="mt-2 text-lg font-extrabold sm:text-xl">{questions[step].q}</p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleAnswer(2)}
                className="cursor-pointer rounded-2xl bg-emerald-500 px-5 py-3.5 text-base font-extrabold text-white shadow transition hover:scale-105 hover:bg-emerald-400 active:scale-95"
              >
                {t.quizYes}
              </button>
              <button
                type="button"
                onClick={() => handleAnswer(1)}
                className="cursor-pointer rounded-2xl bg-amber-400 px-5 py-3.5 text-base font-extrabold text-red-950 shadow transition hover:scale-105 hover:bg-amber-300 active:scale-95"
              >
                {t.quizSometimes}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
