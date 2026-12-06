import { GIFT_OPTIONS } from '../data/gifts';

export default function GiftPicker({ t, selectedGifts, onToggle }) {
  return (
    <div>
      <span className="block text-sm font-extrabold text-slate-700 sm:text-base">
        {t.qGifts}
      </span>
      <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {GIFT_OPTIONS.map((gift) => {
          const active = selectedGifts.includes(gift.id);
          return (
            <button
              key={gift.id}
              type="button"
              onClick={() => onToggle(gift.id)}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 p-3 text-center transition ${
                active
                  ? 'scale-[1.03] border-emerald-500 bg-emerald-50 text-emerald-900 shadow-md'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-300 hover:bg-amber-50'
              }`}
            >
              <span className="text-3xl">{gift.emoji}</span>
              <span className="mt-1 text-xs font-extrabold sm:text-sm">{t.gifts[gift.id]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
