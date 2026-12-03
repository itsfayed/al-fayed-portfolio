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

const EDITORIAL_CAPTIONS = [
  "Welcome here.",
  "Direction & Craft.",
  "The creative cut.",
] as const;

const AUDIO_LEVEL_BARS = [
  { id: 0, peak: 9, duration: 0.68, delay: 0 },
  { id: 1, peak: 12, duration: 0.54, delay: 0.16 },
  { id: 2, peak: 7, duration: 0.76, delay: 0.3 },
] as const;

function formatTimecode(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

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
  const [elapsedSec, setElapsedSec] = useState(0);
  const [durationSec, setDurationSec] = useState(8);
  const [captionIdx, setCaptionIdx] = useState(0);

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

  // Pause hero film immediately when a case-study modal opens so audio never overlaps
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (pausedByOverlay) {
      video.pause();
    } else if (inViewRef.current && !userPausedRef.current) {
      void video.play().catch(() => {});
    }
  }, [pausedByOverlay]);

  // Cycle curated editorial caption softly every 4.0s
  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setCaptionIdx((prev) => (prev + 1) % EDITORIAL_CAPTIONS.length);
    }, 4000);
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

  const activeCaption =
    EDITORIAL_CAPTIONS[captionIdx % EDITORIAL_CAPTIONS.length] ??
    EDITORIAL_CAPTIONS[0];

  return (
    <motion.div
      ref={frameRef}
      initial={prefersReduced ? undefined : { opacity: 0, scale: 1.015 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className={cn(
        "group relative h-[480px] w-full overflow-hidden rounded-[16px] bg-[var(--canvas)] sm:h-[540px] md:h-full md:rounded-none",
        className
      )}
    >
      {/* Wider Hero-Integrated Cinema Surface with Subtle Push-In Hover */}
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
            const wholeDur = Math.max(1, Math.round(vid.duration));
            setDurationSec((prev) => (prev === wholeDur ? prev : wholeDur));
          }
          const wholeSec = Math.floor(vid.currentTime);
          setElapsedSec((prev) => (prev === wholeSec ? prev : wholeSec));
        }}
        className="h-full w-full cursor-pointer object-cover object-[50%_12%] contrast-[1.03] saturate-[0.94] brightness-[0.98] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none group-hover:scale-[1.028] group-hover:contrast-[1.05] group-hover:saturate-[0.98] group-hover:brightness-100 md:absolute md:inset-0"
      />

      {/* Seamless Warm Ivory Canvas Dissolves on Desktop (Blends Into Hero Background) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-36 bg-gradient-to-r from-[var(--canvas)] via-[var(--canvas)]/65 to-transparent md:block lg:w-48"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-20 bg-gradient-to-l from-[var(--canvas)]/80 via-[var(--canvas)]/25 to-transparent md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-12 bg-gradient-to-b from-[var(--canvas)]/55 to-transparent md:block"
      />

      {/* Soft Bottom Warm-Charcoal Gradient for Caption & Control Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[40%] bg-gradient-to-t from-[#121210]/88 via-[#121210]/38 to-transparent"
      />

      {/* Minimal Luxury Editorial Film HUD (Safely Clear of Left-Edge Ivory Fade) */}
      <div className="pointer-events-none absolute inset-x-5 bottom-5 z-20 flex items-end justify-between gap-3 md:right-10 md:bottom-6 md:left-16">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono-tech text-[8.5px] tracking-[0.2em] uppercase">
            <span className="text-[#D4C3A3]/95">AL FAYED · FILM 01</span>
            <span aria-hidden="true" className="text-[#F5F2EB]/30">
              /
            </span>
            <span className="tabular-nums text-[#F5F2EB]/65">
              {formatTimecode(elapsedSec)} / {formatTimecode(durationSec)}
            </span>
          </div>

          <div className="mt-1 min-h-[1.35rem] overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={activeCaption}
                initial={prefersReduced ? undefined : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -5 }}
                transition={{ duration: 0.34, ease: EASE }}
                className="font-serif-display truncate text-[16px] leading-tight font-normal tracking-[0.015em] text-[#F5F2EB] sm:text-[18px]"
              >
                {activeCaption}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Minimal Hairline Sound & Play/Pause Controls */}
        <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 opacity-85 transition-opacity duration-300 group-hover:opacity-100">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={isMuted ? "Unmute film" : "Mute film"}
            className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[#F5F2EB]/20 bg-[#141412]/50 px-2.5 text-[#F5F2EB] backdrop-blur-md transition-all duration-300 hover:border-[#D4C3A3]/60 hover:bg-[#141412]/75"
          >
            {isMuted ? (
              <>
                <VolumeX className="h-3 w-3 text-[#D4C3A3]" strokeWidth={1.65} />
                <span className="font-mono-tech text-[8.5px] tracking-[0.14em] text-[#F5F2EB]/90 uppercase">
                  Sound
                </span>
              </>
            ) : (
              <>
                <Volume2 className="h-3 w-3 text-[#D4C3A3]" strokeWidth={1.65} />
                <span
                  className="flex h-3 items-end gap-[2px]"
                  aria-hidden="true"
                >
                  {AUDIO_LEVEL_BARS.map((bar) =>
                    isPlaying && !prefersReduced ? (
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
                        className="w-[1.5px] rounded-full bg-[#D4C3A3]"
                      />
                    ) : (
                      <span
                        key={bar.id}
                        className="h-[4px] w-[1.5px] rounded-full bg-[#D4C3A3]/75"
                      />
                    )
                  )}
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause film" : "Play film"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#F5F2EB]/20 bg-[#141412]/50 text-[#F5F2EB] backdrop-blur-md transition-all duration-300 hover:border-[#D4C3A3]/60 hover:bg-[#141412]/75"
          >
            {isPlaying ? (
              <Pause className="h-3 w-3" strokeWidth={1.65} />
            ) : (
              <Play
                className="h-3 w-3 translate-x-[0.5px] fill-current"
                strokeWidth={1.65}
              />
            )}
          </button>
        </div>
      </div>

      {/* Inset Cinema Playback Timeline Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 bottom-2.5 z-20 h-[1.5px] overflow-hidden rounded-full bg-[#F5F2EB]/15 md:right-10 md:left-16"
      >
        <div
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          className="h-full bg-[#D4C3A3] transition-[width] duration-150 ease-linear"
        />
      </div>
    </motion.div>
  );
}
