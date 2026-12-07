import { useCallback, useEffect, useRef, useState } from 'react';
import Snowfall from './components/Snowfall';
import SantaHero from './components/SantaHero';
import CountdownTimer from './components/CountdownTimer';
import LetterToSanta from './components/LetterToSanta';
import NiceListQuiz from './components/NiceListQuiz';
import TreeDecorator from './components/TreeDecorator';
import YouTubeMusicSection from './components/YouTubeMusicSection';
import MartinPopup from './components/MartinPopup';
import { TRANSLATIONS } from './data/translations';

export default function App() {
  const [lang, setLang] = useState('mk');
  const [soundOn, setSoundOn] = useState(true);
  const [santaGreetingPlaying, setSantaGreetingPlaying] = useState(false);
  const [youtubePlaying, setYoutubePlaying] = useState(false);
  const [showMartinPopup, setShowMartinPopup] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const backgroundSoundBeforePopup = useRef(true);

  const letterRef = useRef(null);
  const quizRef = useRef(null);
  const treeRef = useRef(null);
  const videosRef = useRef(null);

  const t = TRANSLATIONS[lang];
  const handleSantaGreetingStart = useCallback(
    () => {
      if (!youtubePlaying) setSantaGreetingPlaying(true);
    },
    [youtubePlaying],
  );
  const handleSantaGreetingEnd = useCallback(
    () => setSantaGreetingPlaying(false),
    [],
  );
  const handleYoutubePlaybackChange = useCallback(
    (playing) => setYoutubePlaying(playing),
    [],
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openMartinPopup = () => {
    backgroundSoundBeforePopup.current = soundOn;
    setSoundOn(false);
    setShowMartinPopup(true);
  };

  const closeMartinPopup = useCallback(() => {
    setShowMartinPopup(false);
    if (backgroundSoundBeforePopup.current) setSoundOn(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-950 text-white">
      <Snowfall />

      {/* Брза респонзивна навигација + јазик */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
        <nav className="mx-auto max-w-5xl space-y-3 px-3 py-3 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-2 sm:space-y-0 sm:px-4">
          <div className="flex items-center justify-between">
            <span className="font-display text-2xl font-extrabold text-amber-300 sm:text-3xl">
              {t.navTitle}
            </span>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={
                isMenuOpen
                  ? lang === 'mk'
                    ? 'Затвори мени'
                    : 'Close menu'
                  : lang === 'mk'
                    ? 'Отвори мени'
                    : 'Open menu'
              }
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className="rounded-lg p-2 text-white transition hover:bg-white/10 sm:hidden"
            >
              {isMenuOpen ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          <div
            id="mobile-navigation"
            className={`${isMenuOpen ? 'grid' : 'hidden'} grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-1.5`}
          >
            <button
              type="button"
              onClick={() => {
                scrollTo(letterRef);
                setIsMenuOpen(false);
              }}
              className="cursor-pointer rounded-xl bg-red-600/90 px-2 py-2 text-xs font-extrabold text-white transition hover:bg-red-500 sm:px-3.5 sm:py-2 sm:text-sm"
            >
              {t.navLetter}
            </button>
            <button
              type="button"
              onClick={() => {
                scrollTo(quizRef);
                setIsMenuOpen(false);
              }}
              className="cursor-pointer rounded-xl bg-emerald-600/90 px-2 py-2 text-xs font-extrabold text-white transition hover:bg-emerald-500 sm:px-3.5 sm:py-2 sm:text-sm"
            >
              {t.navQuiz}
            </button>
            <button
              type="button"
              onClick={() => {
                scrollTo(treeRef);
                setIsMenuOpen(false);
              }}
              className="cursor-pointer rounded-xl bg-sky-600/90 px-2 py-2 text-xs font-extrabold text-white transition hover:bg-sky-500 sm:px-3.5 sm:py-2 sm:text-sm"
            >
              {t.navTree}
            </button>
            <button
              type="button"
              onClick={() => {
                scrollTo(videosRef);
                setIsMenuOpen(false);
              }}
              className="cursor-pointer rounded-xl bg-rose-600/90 px-2 py-2 text-xs font-extrabold text-white transition hover:bg-rose-500 sm:px-3.5 sm:py-2 sm:text-sm"
            >
              {t.navVideos}
            </button>
            <div
              role="group"
              aria-label="Избор на јазик / Language selection"
              className="flex items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1"
            >
              <button
                type="button"
                onClick={() => {
                  setLang('mk');
                  setIsMenuOpen(false);
                }}
                aria-label="Македонски"
                aria-pressed={lang === 'mk'}
                className={`cursor-pointer rounded-lg px-2 py-1 text-xs font-extrabold transition sm:px-2.5 sm:py-1.5 sm:text-sm ${
                  lang === 'mk'
                    ? 'bg-amber-400 text-red-950'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                🇲🇰 MK
              </button>
              <button
                type="button"
                onClick={() => {
                  setLang('en');
                  setIsMenuOpen(false);
                }}
                aria-label="English"
                aria-pressed={lang === 'en'}
                className={`cursor-pointer rounded-lg px-2 py-1 text-xs font-extrabold transition sm:px-2.5 sm:py-1.5 sm:text-sm ${
                  lang === 'en'
                    ? 'bg-amber-400 text-red-950'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                🇬🇧 EN
              </button>
            </div>
          </div>
        </nav>
      </header>

      <main className="relative z-20 space-y-8 pb-16">
        <SantaHero
          t={t}
          soundOn={soundOn}
          onSantaGreetingStart={handleSantaGreetingStart}
          onSantaGreetingEnd={handleSantaGreetingEnd}
          onToggleSound={() => setSoundOn((on) => !on)}
          onGoToLetter={() => scrollTo(letterRef)}
        />

        <CountdownTimer t={t} />

        <section ref={letterRef} className="mx-auto max-w-4xl scroll-mt-20 px-4">
          <LetterToSanta t={t} />
        </section>

        <section ref={quizRef} className="mx-auto max-w-4xl scroll-mt-20 px-4">
          <NiceListQuiz t={t} />
        </section>

        <section ref={treeRef} className="mx-auto max-w-4xl scroll-mt-20 px-4">
          <TreeDecorator t={t} />
        </section>

        <section ref={videosRef} className="mx-auto max-w-4xl scroll-mt-20 px-3 sm:px-4">
          <YouTubeMusicSection
            t={t}
            lang={lang}
            soundOn={soundOn}
            santaGreetingPlaying={santaGreetingPlaying}
            onPlaybackStateChange={handleYoutubePlaybackChange}
            onVideoPlay={() => setSoundOn(true)}
          />
        </section>
      </main>

      <footer className="relative z-20 border-t border-white/10 bg-slate-950/90 py-6 text-center text-base font-bold text-slate-300 sm:text-sm">
        <p className="flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
          <span className="text-base sm:text-lg">{t.footerIntro}</span>
          <button
            type="button"
            onClick={openMartinPopup}
            aria-haspopup="dialog"
            className="cursor-pointer text-base text-amber-300 underline decoration-amber-300/60 underline-offset-4 transition hover:text-amber-200 sm:text-lg"
          >
            {t.footerGreeting}
          </button>
        </p>
      </footer>

      {showMartinPopup && (
        <MartinPopup
          t={t}
          lang={lang}
          autoPlay={backgroundSoundBeforePopup.current}
          onClose={closeMartinPopup}
        />
      )}
    </div>
  );
}
