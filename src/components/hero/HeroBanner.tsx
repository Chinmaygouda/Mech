import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Film, Pause, Play, ShieldCheck } from 'lucide-react';

export interface HeroBannerProps {
  headline: string;
  subheading: string;
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; to: string };
}

interface HeroVideoScene {
  id: string;
  label: string;
  shortLabel: string;
  src: string;
  poster: string;
}

const HERO_VIDEOS: readonly HeroVideoScene[] = [
  {
    id: '01',
    label: 'Switch Bracket CAD Fixture',
    shortLabel: 'Bracket CAD',
    src: '/media/video/automotive-bracket-cad-1.mp4',
    poster: '/media/images/hero-bracket-poster.webp',
  },
  {
    id: '02',
    label: 'Crash Sled & Strobe Lab',
    shortLabel: 'Crash Sled',
    src: '/media/video/automotive-bracket-cad-2.mp4',
    poster: '/media/images/hero-crash-poster.webp',
  },
];

// Scale & upper-right focal origin crops out left dark void and bottom-right corner mark cleanly
const VIDEO_FRAME_TRANSFORM =
  'h-full w-full scale-[1.30] origin-[94%_2%] object-cover object-[86%_50%] sm:scale-[1.30] sm:origin-[84%_2%] sm:object-cover sm:object-center xl:scale-[1.22] xl:origin-[78%_12%]';

export function HeroBanner({
  headline,
  subheading,
  primaryCta,
  secondaryCta,
}: HeroBannerProps) {
  const [paused, setPaused] = useState(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [sceneErrored, setSceneErrored] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeScene = HERO_VIDEOS[activeIndex] ?? HERO_VIDEOS[0];

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPaused(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const attemptPlay = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'NotAllowedError') {
          setPaused(true);
        }
      });
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || sceneErrored) return;

    if (paused) {
      video.pause();
    } else {
      attemptPlay(video);
    }
  }, [activeIndex, paused, sceneErrored, attemptPlay]);

  const handleSelectScene = (idx: number) => {
    setSceneErrored(false);
    setPaused(false);
    if (idx === activeIndex) {
      const video = videoRef.current;
      if (video) {
        if (video.readyState >= 1) {
          video.currentTime = 0;
        }
        attemptPlay(video);
      }
      return;
    }
    setActiveIndex(idx);
  };

  const handleTogglePause = () => {
    const nextPaused = !paused;
    setPaused(nextPaused);
    if (!nextPaused) {
      if (sceneErrored) setSceneErrored(false);
      attemptPlay(videoRef.current);
    } else {
      videoRef.current?.pause();
    }
  };

  const handleVideoEnded = () => {
    if (paused) return;
    setSceneErrored(false);
    setActiveIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
  };

  return (
    <section
      aria-label="Automotive testing solutions showcase"
      className="relative isolate overflow-hidden bg-[#141718] text-[#ffffff] sm:flex sm:min-h-[460px] sm:items-center lg:min-h-[505px]"
    >
      {/* Video & fallback viewport: bold edge-to-edge 16:10 frame on mobile (< sm), full-bleed background on sm+ */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative aspect-[16/10] w-full overflow-hidden bg-[#0f1113] sm:absolute sm:inset-0 sm:aspect-auto sm:h-full sm:w-full sm:bg-transparent"
      >
        <img
          src={activeScene.poster}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${VIDEO_FRAME_TRANSFORM} ${
            sceneErrored ? 'opacity-100' : 'opacity-25'
          }`}
          loading="eager"
          decoding="async"
        />

        {!sceneErrored && (
          <video
            key={activeScene.id}
            ref={videoRef}
            src={activeScene.src}
            poster={activeScene.poster}
            autoPlay={!paused}
            muted
            playsInline
            preload="auto"
            onCanPlay={() => {
              if (!paused) attemptPlay(videoRef.current);
            }}
            onEnded={handleVideoEnded}
            onError={() => setSceneErrored(true)}
            className={`relative z-[1] ${VIDEO_FRAME_TRANSFORM}`}
          />
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-14 bg-gradient-to-t from-[#141718] via-[#141718]/55 to-transparent sm:hidden" />
      </div>

      {/* Directional readability scrim on sm+ and subtle bottom blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block sm:absolute sm:inset-0 sm:bg-gradient-to-r sm:from-[#141718]/92 sm:via-[#141718]/60 sm:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block sm:absolute sm:inset-x-0 sm:bottom-0 sm:h-20 sm:bg-gradient-to-t sm:from-[#151718] sm:to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-3 pb-5 sm:px-6 sm:py-11 lg:px-8 lg:py-12">
        <div className="max-w-2xl space-y-2.5 sm:space-y-5">
          <div className="ml-hero-step-1 hidden sm:inline-flex flex-wrap items-center gap-2 rounded-full border border-[#fcb80b]/40 bg-[#222222]/90 px-3.5 py-1.5 text-xs font-semibold text-[#f4f4f4] backdrop-blur-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-[#fcb80b]" aria-hidden="true" />
            <span>ISO 9001:2015 Certified · Pune, India</span>
          </div>

          <h1 className="ml-hero-step-2 font-display text-[1.35rem] font-black leading-[1.16] tracking-tight text-[#ffffff] sm:text-5xl sm:leading-[1.12] lg:text-[3.35rem]">
            {headline}
          </h1>

          <p className="ml-hero-step-3 max-w-xl text-[13px] leading-snug text-[#f4f4f4]/90 sm:text-lg sm:leading-relaxed">
            {subheading}
          </p>

          {/* Primary CTAs: compact side-by-side pair on phones, relaxed inline buttons on sm+ */}
          <div className="ml-hero-step-4 grid grid-cols-2 gap-2 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5 sm:pt-2">
            <Link
              to={primaryCta.to}
              className="group inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#fcb80b] px-3 py-2 text-xs font-bold text-[#111111] shadow-lg transition-all duration-200 hover:bg-[#fcb900] hover:shadow-[#fcb80b]/20 active:scale-[0.98] sm:min-h-[48px] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
            >
              <span className="whitespace-nowrap sm:hidden">Enquire now</span>
              <span className="hidden sm:inline">{primaryCta.label}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </Link>

            <Link
              to={secondaryCta.to}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-[#222222]/85 px-3 py-2 text-xs font-semibold text-[#ffffff] backdrop-blur-sm transition-all duration-200 hover:border-[#fcb80b] hover:text-[#fcb80b] active:scale-[0.98] sm:min-h-[48px] sm:px-6 sm:py-3 sm:text-sm"
            >
              <span className="whitespace-nowrap">{secondaryCta.label}</span>
            </Link>
          </div>

          {/* Video scene switcher (compact single row on phones, full labels on sm+) */}
          <div className="ml-hero-step-5 flex flex-wrap items-center gap-1.5 pt-0.5 text-[11px] text-[#f4f4f4]/85 sm:gap-2.5 sm:pt-2 sm:text-xs">
            {HERO_VIDEOS.map((scene, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => handleSelectScene(idx)}
                  aria-current={selected ? 'true' : undefined}
                  aria-label={scene.label}
                  className={`inline-flex min-h-[32px] items-center gap-1 rounded-md border px-2 py-1 backdrop-blur-xs transition-all duration-200 active:scale-[0.97] touch-manipulation sm:min-h-[38px] sm:gap-2 sm:px-3 sm:py-1.5 ${
                    selected
                      ? 'border-[#fcb80b] bg-[#222222]/92 font-semibold text-[#ffffff]'
                      : 'border-white/15 bg-[#222222]/70 font-medium text-[#f4f4f4]/80 hover:border-[#fcb80b]/60 hover:text-[#ffffff]'
                  }`}
                >
                  {selected && !paused ? (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#fcb80b]"
                    />
                  ) : (
                    <Film className="hidden h-3.5 w-3.5 shrink-0 text-[#fcb80b] sm:block" aria-hidden="true" />
                  )}
                  <span className="font-mono text-[10.5px] font-bold text-[#fcb80b] tabular-nums sm:text-[11px]">
                    {scene.id}
                  </span>
                  <span className="sm:hidden">{scene.shortLabel}</span>
                  <span className="hidden sm:inline">{scene.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleTogglePause}
              aria-label={paused ? 'Play hero video' : 'Pause hero video'}
              className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-white/15 bg-[#222222]/75 px-2.5 py-1 text-[11px] font-medium text-[#f4f4f4]/85 transition-colors hover:border-[#fcb80b] hover:text-[#fcb80b] active:scale-[0.97] touch-manipulation sm:min-h-[38px] sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs"
            >
              {paused ? (
                <>
                  <Play className="h-3 w-3" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
