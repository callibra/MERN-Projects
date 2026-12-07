import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Play, Youtube } from 'lucide-react';
import { YOUTUBE_SONGS } from '../data/youtubeSongs';

let youtubeApiPromise;

function loadYouTubeIframeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (youtubeApiPromise) return youtubeApiPromise;

  youtubeApiPromise = new Promise((resolve, reject) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      try {
        previousReady?.();
      } finally {
        if (window.YT?.Player) {
          resolve(window.YT);
        } else {
          reject(new Error('YouTube IFrame API did not initialize.'));
        }
      }
    };

    let script = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!script) {
      script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.onerror = () =>
        reject(new Error('Failed to load the YouTube IFrame API.'));
      document.head.appendChild(script);
    } else {
      script.addEventListener(
        'error',
        () => reject(new Error('Failed to load the YouTube IFrame API.')),
        { once: true },
      );
    }
  }).catch((error) => {
    youtubeApiPromise = undefined;
    throw error;
  });

  return youtubeApiPromise;
}

export default function YouTubeMusicSection({
  t,
  lang,
  soundOn,
  santaGreetingPlaying,
  onPlaybackStateChange,
  onVideoPlay,
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [playlistFinished, setPlaylistFinished] = useState(false);
  const [playerError, setPlayerError] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const playerContainerRef = useRef(null);
  const playerRef = useRef(null);
  const selectedIndexRef = useRef(0);
  const soundOnRef = useRef(soundOn);
  const santaGreetingRef = useRef(santaGreetingPlaying);
  const selected = YOUTUBE_SONGS[selectedIndex];
  const playlist = YOUTUBE_SONGS.map((song) => song.videoId);

  useEffect(() => {
    soundOnRef.current = soundOn;
    santaGreetingRef.current = santaGreetingPlaying;
    const player = playerRef.current;
    if (!player) return;

    if (soundOn && !santaGreetingPlaying) {
      player.unMute();
      player.setVolume(100);
      player.playVideo();
    } else {
      player.pauseVideo();
    }
  }, [soundOn, santaGreetingPlaying]);

  useEffect(() => {
    let cancelled = false;

    loadYouTubeIframeApi()
      .then((youtube) => {
        if (cancelled || !playerContainerRef.current) return;

        playerRef.current = new youtube.Player(playerContainerRef.current, {
          width: '100%',
          height: '100%',
          videoId: YOUTUBE_SONGS[0].videoId,
          playerVars: {
            autoplay: soundOnRef.current ? 1 : 0,
            enablejsapi: 1,
            loop: 0,
            origin: window.location.origin,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: ({ target }) => {
              if (soundOnRef.current && !santaGreetingRef.current) {
                target.unMute();
                target.setVolume(100);
                target.loadPlaylist({
                  playlist,
                  index: selectedIndexRef.current,
                  startSeconds: 0,
                });
              } else {
                target.cuePlaylist({
                  playlist,
                  index: selectedIndexRef.current,
                  startSeconds: 0,
                });
              }
            },
            onStateChange: ({ data, target }) => {
              if (data === youtube.PlayerState.PLAYING) {
                onPlaybackStateChange?.(true);
                const index = target.getPlaylistIndex();
                if (index >= 0 && index < YOUTUBE_SONGS.length) {
                  selectedIndexRef.current = index;
                  setSelectedIndex(index);
                  setPlaylistFinished(false);
                  setAutoplayBlocked(false);
                }
              }
              if (
                data === youtube.PlayerState.ENDED &&
                target.getPlaylistIndex() === YOUTUBE_SONGS.length - 1
              ) {
                setPlaylistFinished(true);
                onPlaybackStateChange?.(false);
              } else if (
                data === youtube.PlayerState.PAUSED ||
                data === youtube.PlayerState.CUED ||
                data === youtube.PlayerState.UNSTARTED
              ) {
                onPlaybackStateChange?.(false);
              }
            },
            onError: ({ data }) => {
              console.error('YouTube player error:', data);
              setPlayerError(true);
              onPlaybackStateChange?.(false);
            },
            onAutoplayBlocked: () => {
              setAutoplayBlocked(true);
              onPlaybackStateChange?.(false);
            },
          },
        });
      })
      .catch((error) => {
        if (cancelled) return;
        console.error('Could not initialize the YouTube player:', error);
        setPlayerError(true);
      });

    return () => {
      cancelled = true;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  const handleSelectSong = (songIndex) => {
    selectedIndexRef.current = songIndex;
    setSelectedIndex(songIndex);
    setPlaylistFinished(false);
    setPlayerError(false);
    const playlistOptions = {
      playlist,
      index: songIndex,
      startSeconds: 0,
    };
    if (santaGreetingPlaying) {
      playerRef.current?.cuePlaylist(playlistOptions);
    } else {
      playerRef.current?.loadPlaylist(playlistOptions);
    }
    if (onVideoPlay) onVideoPlay();
  };

  const handleStartPlayback = () => {
    const player = playerRef.current;
    if (!player) return;

    setAutoplayBlocked(false);
    setPlayerError(false);
    player.unMute();
    player.setVolume(100);
    player.playVideo();
    onVideoPlay?.();
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-3xl border-4 border-rose-300/60 bg-gradient-to-br from-rose-950/95 via-slate-900/95 to-red-950/95 p-3 text-white shadow-2xl sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white shadow">
          <Youtube className="h-7 w-7" />
        </div>
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-extrabold text-amber-200 sm:text-3xl">
            {t.ytTitle}
          </h2>
          <p className="text-sm font-bold text-rose-100">
            {t.ytSubtitle}
          </p>
        </div>
      </div>

      <div className="grid min-w-0 gap-6 lg:grid-cols-12">
        {/* Видео плеер */}
        <div className="min-w-0 lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border-2 border-amber-300/50 bg-black shadow-xl">
            <div className="relative aspect-video w-full">
              <div ref={playerContainerRef} className="h-full w-full" />
              {autoplayBlocked && soundOn && !santaGreetingPlaying && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/55 p-4">
                  <button
                    type="button"
                    onClick={handleStartPlayback}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 font-extrabold text-red-950 shadow-xl transition hover:scale-105 hover:bg-amber-300 active:scale-95"
                  >
                    <Play className="h-5 w-5 fill-current" />
                    {t.ytStartButton}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="mt-3 flex min-w-0 flex-col justify-between gap-2 rounded-2xl bg-white/10 px-3 py-3 sm:flex-row sm:items-center sm:px-4">
            <div className="min-w-0 flex-1">
              <span className="text-xs font-extrabold text-amber-300 uppercase">
                {t.ytNowPlaying}
              </span>
              <p className="truncate text-sm font-extrabold text-white sm:text-base">
                {selected.emoji} {lang === 'mk' ? selected.titleMk : selected.titleEn} —{' '}
                <span className="text-rose-200">{selected.artist}</span>
              </p>
              {playlistFinished && (
                <p className="mt-1 text-sm font-bold text-emerald-200">
                  {t.ytPlaylistFinished}
                </p>
              )}
            </div>
            <a
              href={`https://www.youtube.com/watch?v=${selected.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 self-start items-center gap-1.5 rounded-xl bg-red-600 px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-red-500 sm:self-center"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              YouTube
            </a>
          </div>
          {playerError && (
            <p role="alert" className="mt-2 text-sm font-bold text-rose-200">
              {t.ytPlayerError}
            </p>
          )}
        </div>

        {/* Листа со 10 најслушани песни */}
        <div className="min-w-0 lg:col-span-5">
          <p className="mb-2 text-xs font-extrabold tracking-wider text-amber-200 uppercase">
            {t.ytPlaylistLabel}
          </p>
          <div className="max-h-[340px] space-y-2 overflow-y-auto pr-1">
            {YOUTUBE_SONGS.map((song) => {
              const active = song.id === selected.id;
              return (
                <button
                  key={song.id}
                  type="button"
                  onClick={() => handleSelectSong(song.id - 1)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border p-2.5 text-left transition ${
                    active
                      ? 'border-amber-300 bg-amber-400/20 text-white shadow-md'
                      : 'border-white/10 bg-white/5 text-slate-200 hover:border-amber-300/40 hover:bg-white/10'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-600/80 text-xs font-extrabold text-white">
                      {song.id}
                    </span>
                    <span className="text-lg">{song.emoji}</span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold">
                        {lang === 'mk' ? song.titleMk : song.titleEn}
                      </p>
                      <p className="truncate text-xs text-slate-300">{song.artist}</p>
                    </div>
                  </div>
                  <Play
                    className={`h-4 w-4 shrink-0 ${
                      active ? 'fill-amber-300 text-amber-300' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
