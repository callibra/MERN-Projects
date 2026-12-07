import { Award, CheckCircle2, RotateCcw } from 'lucide-react';

export default function LetterCertificate({ t, name, age, chosenGifts, wish, wasGood, onReset }) {
  return (
    <div className="animate-pop-in rounded-3xl border-4 border-amber-300 bg-gradient-to-br from-amber-50 to-rose-50 p-6 text-slate-800 shadow-2xl sm:p-8">
      <div className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg">
          <Award className="h-9 w-9" />
        </div>
        <span className="mt-3 rounded-full bg-red-600 px-4 py-1 text-xs font-extrabold tracking-wider text-white uppercase">
          {t.certBadge}
        </span>
        <h3 className="font-display mt-3 text-2xl font-extrabold text-red-700 sm:text-3xl">
          {t.certTitle}
        </h3>
        <p className="mt-2 max-w-lg text-base font-bold text-slate-700">
          {t.certBody1} <span className="text-red-600">{name}</span> ({age} {t.certAgeUnit})! {t.certBody2}
        </p>

        {chosenGifts.length > 0 && (
          <div className="mt-5 w-full max-w-md rounded-2xl border-2 border-amber-300 bg-white p-4 shadow-sm">
            <p className="text-sm font-extrabold text-slate-600">{t.certGiftsLabel}</p>
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              {chosenGifts.map((gift) => (
                <span
                  key={gift.id}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 px-3 py-1.5 text-sm font-extrabold text-amber-900"
                >
                  <span>{gift.emoji}</span>
                  {t.gifts[gift.id]}
                </span>
              ))}
            </div>
          </div>
        )}

        {wish.trim() && (
          <div className="mt-3 w-full max-w-md rounded-2xl bg-red-50 p-3 text-sm font-bold text-red-800">
            {t.certWishLabel} „{wish}“
          </div>
        )}

        <div className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-emerald-100 px-4 py-2 text-sm font-extrabold text-emerald-800">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          {wasGood ? t.certGoodTrue : t.certGoodFalse}
        </div>

        <button
          type="button"
          onClick={onReset}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-red-600 px-6 py-3 text-base font-extrabold text-white shadow-md transition hover:scale-105 hover:bg-red-500"
        >
          <RotateCcw className="h-5 w-5" />
          {t.certReset}
        </button>
      </div>
    </div>
  );
}
