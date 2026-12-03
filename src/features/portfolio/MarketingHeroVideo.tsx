"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { MARKETING_WELCOME_VIDEO } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface MarketingHeroVideoProps {
  pausedByOverlay?: boolean;
  className?: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const WELCOME_PHRASES = [
  "Welcome here.",
  "Step into the creative cut.",
  "Brand craft built to stand out.",
] as const;

const EQ_BARS = [
  { id: 0, peak: 11, duration: 0.62, delay: 0 },
  { id: 1, peak: 15, duration: 0.48, delay: 0.14 },
  { id: 2, peak: 9, duration: 0.7, delay: 0.26 },
] as const;

export function MarketingHeroVideo({
  pausedByOverlay = false,
  className,
}: MarketingHeroVideoProps) {
  const prefersReduced = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const userMutedRef = useRef(false);
  const inViewRef = useRef(true);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [needsGestureForSound, setNeedsGestureForSound] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phraseIdx, setPhraseIdx] = useState(0);

  // Attempt immediate unmuted playback; fall back cleanly to muted + first-gesture unmute if autoplay blocks audio
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    const startPlayback = async () => {
      try {
        video.muted = false;
        video.volume = 1;
        await video.play();
        if (!cancelled) {
          setNeedsGestureForSound(false);
        }
      } catch {
        if (cancelled) return;
        try {
          video.muted = true;
          await video.play();
          if (!cancelled) {
            setNeedsGestureForSound(true);
          }
        } catch {
          // Strict browser autoplay restriction; manual controls stay active
        }
      }
    };

    void startPlayback();

    return () => {
      cancelled = true;
    };
  }, []);

  // Automatically unmute on the user's very first interaction anywhere when initial sound was blocked
  useEffect(() => {
    if (!needsGestureForSound || userMutedRef.current) return;

    const unlockSound = () => {
      const video = videoRef.current;
      if (!video || userMutedRef.current) return;
      video.muted = false;
      video.volume = 1;
      void video.play().catch(() => {});
      setNeedsGestureForSound(false);
    };

    window.addEventListener("pointerdown", unlockSound, {
      once: true,
      passive: true,
    });
    window.addEventListener("keydown", unlockSound, {
      once: true,
      passive: true,
    });
    window.addEventListener("touchstart", unlockSound, {
      once: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("pointerdown", unlockSound);
      window.removeEventListener("keydown", unlockSound);
      window.removeEventListener("touchstart", unlockSound);
    };
  }, [needsGestureForSound]);

  // Pause when scrolled away from hero; resume when scrolled back into view
  useEffect(() => {
    const el = frameRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inViewRef.current = entry.isIntersecting;
        if (!entry.isIntersecting) {
          video.pause();
        } else if (!pausedByOverlay && !userPausedRef.current) {
          void video.play().catch(() => {});
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [pausedByOverlay]);

  // Pause hero video immediately when a case-study modal opens so audio never overlaps
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (pausedByOverlay) {
      video.pause();
    } else if (inViewRef.current && !userPausedRef.current) {
      void video.play().catch(() => {});
    }
  }, [pausedByOverlay]);

  // Cycle floating kinetic welcome phrases every 3.2s
  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % WELCOME_PHRASES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  function handleToggleSound() {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    userMutedRef.current = nextMuted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.volume = 1;
    }
    setIsMuted(nextMuted);
    setNeedsGestureForSound(false);
    if (!nextMuted && video.paused) {
      userPausedRef.current = false;
      void video.play().catch(() => {});
    }
  }

  function handleTogglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      if (video.muted && !userMutedRef.current) {
        video.muted = false;
        video.volume = 1;
      }
      void video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  }

  function handleVideoSurfaceClick() {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted && !userMutedRef.current) {
      video.muted = false;
      video.volume = 1;
      setIsMuted(false);
      setNeedsGestureForSound(false);
      if (video.paused) {
        userPausedRef.current = false;
        void video.play().catch(() => {});
      }
      return;
    }
    handleTogglePlay();
  }

  const activePhrase =
    WELCOME_PHRASES[phraseIdx % WELCOME_PHRASES.length] ?? WELCOME_PHRASES[0];

  return (
    <motion.div
      ref={frameRef}
      initial={prefersReduced ? undefined : { opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.42, ease: EASE }}
      className={cn(
        "hero-video-feather relative aspect-[9/16] w-full max-w-[330px] overflow-hidden rounded-[18px] bg-[var(--obsidian)] shadow-[0_22px_48px_-20px_rgba(21,21,19,0.28)] md:h-full md:w-auto md:max-w-none md:rounded-none md:bg-transparent md:shadow-none",
        className
      )}
    >
      <video
        ref={videoRef}
        src={MARKETING_WELCOME_VIDEO}
        playsInline
        loop
        preload="auto"
        onClick={handleVideoSurfaceClick}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
        onTimeUpdate={(e) => {
          const vid = e.currentTarget;
          if (vid.duration && Number.isFinite(vid.duration)) {
            setProgress((vid.currentTime / vid.duration) * 100);
          }
        }}
        className="h-full w-full cursor-pointer object-cover object-top"
      />

      {/* Soft Bottom Vignette Only — Keeps Face & Shadow Name Overlay Pure */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
      />

      {/* Lower Cinema HUD Anchored Inside Safe Central Feathered Zone */}
      <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex flex-col gap-2 md:inset-x-12 md:bottom-5">
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          {/* LIVE REEL Badge with Animated Audio Equalizer Bars */}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.1em] text-[#f5f2eb] uppercase backdrop-blur-sm">
            <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
              {EQ_BARS.map((bar) =>
                isPlaying && !isMuted && !prefersReduced ? (
                  <motion.span
                    key={bar.id}
                    animate={{ height: [3, bar.peak, 4] }}
                    transition={{
                      duration: bar.duration,
                      delay: bar.delay,
                      repeat: Infinity,
                      repeatType: "mirror",
                      ease: "easeInOut",
                    }}
                    className="w-[2px] rounded-full bg-[#b8a581]"
                  />
                ) : (
                  <span
                    key={bar.id}
                    className="h-[4px] w-[2px] rounded-full bg-[#b8a581]/70"
                  />
                )
              )}
            </span>
            <span>LIVE REEL</span>
          </span>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={isMuted ? "Unmute hero video" : "Mute hero video"}
            className={cn(
              "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.06em] uppercase backdrop-blur-sm transition-colors",
              isMuted
                ? "animate-pulse border-[#b8a581] bg-[#b8a581]/95 font-semibold text-[#141412] hover:bg-[#cbb893]"
                : "border-white/20 bg-black/55 text-[#f5f2eb] hover:border-white/50"
            )}
          >
            {isMuted ? (
              <>
                <VolumeX className="h-2.5 w-2.5" />
                <span>Tap for Sound</span>
              </>
            ) : (
              <>
                <Volume2 className="h-2.5 w-2.5 text-[#9ed1b0]" />
                <span>Sound On</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause hero video" : "Play hero video"}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-black/55 text-[#f5f2eb] backdrop-blur-sm transition-colors hover:border-white/50"
          >
            {isPlaying ? (
              <Pause className="h-2.5 w-2.5" />
            ) : (
              <Play className="h-2.5 w-2.5 fill-current" />
            )}
          </button>
        </div>

        {/* Small Kinetic Editorial Welcome Phrase */}
        <div>
          <span className="font-mono-tech block text-[8.5px] tracking-[0.14em] text-[#d4bf96] uppercase">
            AL FAYED · STUDIO
          </span>
          <div className="mt-0.5 min-h-[1.35rem] overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={activePhrase}
                initial={
                  prefersReduced
                    ? undefined
                    : { opacity: 0, y: 7, filter: "blur(4px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={
                  prefersReduced
                    ? undefined
                    : { opacity: 0, y: -7, filter: "blur(4px)" }
                }
                transition={{ duration: 0.26, ease: EASE }}
                className="font-serif-display text-[17px] leading-tight font-normal tracking-wide text-white"
              >
                {activePhrase}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Slim Burnished-Ochre Playback Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/15 md:inset-x-10"
      >
        <div
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          className="h-full bg-[#b8a581] transition-[width] duration-150 ease-linear"
        />
      </div>
    </motion.div>
  );
}
