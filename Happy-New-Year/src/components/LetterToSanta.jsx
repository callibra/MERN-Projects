import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import LetterCertificate from './LetterCertificate';
import GiftPicker from './GiftPicker';
import { AGES, GIFT_OPTIONS } from '../data/gifts';

export default function LetterToSanta({ t }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState(6);
  const [selectedGifts, setSelectedGifts] = useState(['lego']);
  const [wish, setWish] = useState('');
  const [wasGood, setWasGood] = useState(true);
  const [sent, setSent] = useState(false);

  const toggleGift = (id) => {
    setSelectedGifts((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSent(true);
  };

  const resetLetter = () => {
    setSent(false);
    setName('');
    setWish('');
    setSelectedGifts(['lego']);
  };

  if (sent) {
    return (
      <LetterCertificate
        t={t}
        name={name}
        age={age}
        chosenGifts={GIFT_OPTIONS.filter((g) => selectedGifts.includes(g.id))}
        wish={wish}
        wasGood={wasGood}
        onReset={resetLetter}
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border-4 border-amber-300/60 bg-white/95 p-5 text-slate-800 shadow-2xl sm:p-8"
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-600 text-white shadow">
          <Mail className="h-6 w-6" />
        </div>
        <div>
          <h2 className="font-display text-2xl font-extrabold text-red-700 sm:text-3xl">
            {t.letterTitle}
          </h2>
          <p className="text-sm font-bold text-slate-500">
            {t.letterSubtitle}
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label htmlFor="kid-name" className="block text-sm font-extrabold text-slate-700 sm:text-base">
            {t.qName}
          </label>
          <input
            id="kid-name"
            type="text"
            required
            maxLength={30}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            className="mt-2 w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-3 text-base font-bold text-slate-800 focus:border-red-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <span className="block text-sm font-extrabold text-slate-700 sm:text-base">
            {t.qAge}
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {AGES.map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setAge(num)}
                className={`h-11 w-11 cursor-pointer rounded-2xl text-base font-extrabold transition ${
                  age === num
                    ? 'scale-110 bg-red-600 text-white shadow-md ring-2 ring-amber-300'
                    : 'bg-slate-100 text-slate-700 hover:bg-amber-100'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        <GiftPicker t={t} selectedGifts={selectedGifts} onToggle={toggleGift} />

        <div>
          <label htmlFor="kid-wish" className="block text-sm font-extrabold text-slate-700 sm:text-base">
            {t.qWish}
          </label>
          <textarea
            id="kid-wish"
            rows={2}
            maxLength={140}
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            placeholder={t.wishPlaceholder}
            className="mt-2 w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-3 text-base font-bold text-slate-800 focus:border-red-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-200">
          <span className="text-sm font-extrabold text-amber-950 sm:text-base">
            {t.qGood}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setWasGood(true)}
              className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-extrabold transition ${
                wasGood ? 'bg-emerald-500 text-white shadow' : 'bg-white text-slate-600'
              }`}
            >
              {t.yesBtn}
            </button>
            <button
              type="button"
              onClick={() => setWasGood(false)}
              className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-extrabold transition ${
                !wasGood ? 'bg-amber-500 text-white shadow' : 'bg-white text-slate-600'
              }`}
            >
              {t.triedBtn}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 px-6 py-4 text-lg font-extrabold text-white shadow-xl transition hover:scale-[1.02] active:scale-95"
        >
          <Send className="h-5 w-5" />
          {t.sendLetter}
        </button>
      </div>
    </form>
  );
}
