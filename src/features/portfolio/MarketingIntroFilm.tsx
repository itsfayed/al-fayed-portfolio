"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  ArrowDownRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { MARKETING_WELCOME_VIDEO } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface MarketingIntroFilmProps {
  pausedByOverlay?: boolean;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HEADLINE_LEAD = ["Welcome", "—", "Step", "Into", "the"];
const HEADLINE_ACCENT = ["Creative", "Cut."];

const CYCLING_SUBTITLES = [
  "Welcome here — where brand strategy meets cinematic craft.",
  "Editorial direction, launch systems & films built to move markets.",
  "Sound on — step inside the Marketing & Creatives reel.",
] as const;

const FLOATING_PHRASES = [
  "Welcome here.",
  "Crafted to stand out.",
  "Marketing & Creative Direction.",
] as const;

const EQ_BARS = [
  { id: 0, peak: 12, duration: 0.65, delay: 0 },
  { id: 1, peak: 16, duration: 0.52, delay: 0.14 },
  { id: 2, peak: 10, duration: 0.72, delay: 0.28 },
] as const;

export function MarketingIntroFilm({
  pausedByOverlay = false,
}: MarketingIntroFilmProps) {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const userMutedRef = useRef(false);
  const inViewRef = useRef(true);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [needsGestureForSound, setNeedsGestureForSound] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phraseIdx, setPhraseIdx] = useState(0);

  const pointerX = useMotionValue(68);
  const pointerY = useMotionValue(42);
  const smoothX = useSpring(pointerX, { stiffness: 170, damping: 28 });
  const smoothY = useSpring(pointerY, { stiffness: 170, damping: 28 });
  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothX}% ${smoothY}%, rgba(184, 165, 129, 0.13), rgba(47, 69, 56, 0.08) 45%, transparent 74%)`;

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  function handleMouseLeave() {
    pointerX.set(68);
    pointerY.set(42);
  }

  // Attempt unmuted playback first; gracefully fall back to muted + unlock on gesture if policy blocks sound
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    const startPlayback = async () => {
      try {
        video.muted = false;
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
          // Strict browser autoplay restriction; manual Play button remains available
        }
      }
    };

    void startPlayback();

    return () => {
      cancelled = true;
    };
  }, []);

  // Unlock sound seamlessly on the user's first pointer or key interaction when autoplay blocked audio
  useEffect(() => {
    if (!needsGestureForSound || userMutedRef.current) return;

    const unlockAudio = () => {
      const video = videoRef.current;
      if (!video || userMutedRef.current) return;
      video.muted = false;
      void video.play().catch(() => {});
      setNeedsGestureForSound(false);
    };

    window.addEventListener("pointerdown", unlockAudio, {
      once: true,
      passive: true,
    });
    window.addEventListener("keydown", unlockAudio, {
      once: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, [needsGestureForSound]);

  // Pause audio/video when scrolled out of view; resume when scrolled back into view
  useEffect(() => {
    const el = sectionRef.current;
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
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [pausedByOverlay]);

  // Pause welcome film immediately whenever a case-study modal opens so audio tracks never collide
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (pausedByOverlay) {
      video.pause();
    } else if (inViewRef.current && !userPausedRef.current) {
      void video.play().catch(() => {});
    }
  }, [pausedByOverlay]);

  // Cycle kinetic subtitle & floating welcome phrase every 3.4s
  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % CYCLING_SUBTITLES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  function handleToggleSound() {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    userMutedRef.current = nextMuted;
    video.muted = nextMuted;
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
      }
      void video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  }

  const activeSubtitle =
    CYCLING_SUBTITLES[phraseIdx % CYCLING_SUBTITLES.length] ??
    CYCLING_SUBTITLES[0];
  const activeFloatingPhrase =
    FLOATING_PHRASES[phraseIdx % FLOATING_PHRASES.length] ??
    FLOATING_PHRASES[0];

  return (
    <section
      ref={sectionRef}
      aria-label="Marketing & Creatives director welcome film"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border-b border-[var(--border-strong)] bg-[var(--obsidian)] py-12 text-[var(--ivory-on-dark)] sm:py-16"
    >
      {/* Animated Top Burnished-Ochre Hairline Rule */}
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? undefined : { scaleX: 0 }}
        whileInView={prefersReduced ? undefined : { scaleX: 1 }}
        viewport={{ once: true, amount: 0.02 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-gradient-to-r from-[#b8a581] via-[#4a7c5e] to-[#b8a581]/30"
      />

      {/* Subtle Architectural 48px Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f5f2eb 1px, transparent 1px), linear-gradient(to bottom, #f5f2eb 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Pointer-Tracking Radial Ambient Spotlight */}
      {!prefersReduced ? (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 z-0"
        />
      ) : null}

      <div className="editorial-container relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        {/* Left Column: Kinetic Welcome Editorial Copy & Playback Controls */}
        <div>
          <div className="inline-flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#b8a581]/40 bg-white/[0.04] px-3 py-1 font-mono-tech text-[10px] tracking-[0.12em] text-[#e0cfa8] uppercase">
              <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
                {EQ_BARS.map((bar) =>
                  isPlaying && !isMuted && !prefersReduced ? (
                    <motion.span
                      key={bar.id}
                      animate={{ height: [4, bar.peak, 5] }}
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
                      className="h-[4px] w-[2px] rounded-full bg-[#b8a581]/65"
                    />
                  )
                )}
              </span>
              Marketing &amp; Creatives · Director&apos;s Welcome
            </span>
          </div>

          <h2 className="font-serif-display mt-5 text-4xl leading-[1.04] font-normal text-white sm:text-5xl lg:text-[54px]">
            {prefersReduced ? (
              <>
                Welcome — Step Into the{" "}
                <em className="text-[#b8a581] italic">Creative Cut.</em>
              </>
            ) : (
              <>
                {HEADLINE_LEAD.map((word, idx) => (
                  <motion.span
                    key={`${word}-${idx}`}
                    initial={{ opacity: 0, y: 12, filter: "blur(5px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, amount: 0.02 }}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.045,
                      ease: EASE,
                    }}
                    className="mr-[0.24em] inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
                <span className="inline-block">
                  {HEADLINE_ACCENT.map((word, idx) => (
                    <motion.em
                      key={`${word}-${idx}`}
                      initial={{ opacity: 0, y: 12, filter: "blur(5px)" }}
                      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      viewport={{ once: true, amount: 0.02 }}
                      transition={{
                        duration: 0.45,
                        delay: (HEADLINE_LEAD.length + idx) * 0.045,
                        ease: EASE,
                      }}
                      className="mr-[0.22em] inline-block text-[#b8a581] italic last:mr-0"
                    >
                      {word}
                    </motion.em>
                  ))}
                </span>
              </>
            )}
          </h2>

          {/* Cycling Kinetic Welcome Subtitle */}
          <div className="mt-4 min-h-[3.25rem] max-w-[540px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={activeSubtitle}
                initial={
                  prefersReduced
                    ? undefined
                    : { opacity: 0, y: 8, filter: "blur(4px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={
                  prefersReduced
                    ? undefined
                    : { opacity: 0, y: -8, filter: "blur(4px)" }
                }
                transition={{ duration: 0.28, ease: EASE }}
                className="text-sm leading-relaxed text-[#d4cfc3] sm:text-base"
              >
                {activeSubtitle}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Interactive Playback & Exploration Controls */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              onClick={handleToggleSound}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors",
                isMuted
                  ? "bg-[#b8a581] text-[#141412] hover:bg-[#cbb893]"
                  : "bg-[var(--ivory-on-dark)] text-[var(--obsidian)] hover:bg-white"
              )}
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" />
                  <span>Enable Sound</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Sound On</span>
                </>
              )}
            </motion.button>

            <motion.button
              type="button"
              onClick={handleTogglePlay}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#b8a581] hover:bg-white/[0.08]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Play</span>
                </>
              )}
            </motion.button>

            <a
              href="#selected-work"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-semibold text-[#b8a581] transition-colors hover:text-white"
            >
              <span>Explore 18 Productions</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="font-mono-tech mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/10 pt-4 text-[10.5px] tracking-[0.08em] text-[#a8a499] uppercase">
            <span>00:08 Loop</span>
            <span aria-hidden="true">·</span>
            <span>1080×1920 Campaign Cut</span>
            <span aria-hidden="true">·</span>
            <span className={isMuted ? "text-[#b8a581]" : "text-[#9ed1b0]"}>
              {isMuted ? "Tap Sound / Click Anywhere for Audio" : "Original Audio Active"}
            </span>
          </div>
        </div>

        {/* Right Column: Centered 9:16 Cinema Frame with Small Floating Kinetic Welcome Motion */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative aspect-[9/16] w-full max-w-[312px] overflow-hidden border border-[#b8a581]/50 bg-[#0d0d0b] shadow-[0_24px_56px_-18px_rgba(0,0,0,0.7)]">
            <video
              ref={videoRef}
              src={MARKETING_WELCOME_VIDEO}
              playsInline
              loop
              preload="auto"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
              onTimeUpdate={(e) => {
                const vid = e.currentTarget;
                if (vid.duration && Number.isFinite(vid.duration)) {
                  setProgress((vid.currentTime / vid.duration) * 100);
                }
              }}
              className="h-full w-full object-cover object-top"
            />

            {/* Subtle Bottom Vignette Only — Keeps Face & Wardrobe Completely Unobstructed */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
            />

            {/* Top Frame Badges */}
            <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono-tech text-[9.5px] tracking-[0.08em] text-[#f5f2eb] uppercase backdrop-blur-sm">
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    isPlaying ? "bg-[#79b48f]" : "bg-[#b8a581]"
                  )}
                />
                LIVE REEL · 01
              </span>

              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={isMuted ? "Unmute welcome video" : "Mute welcome video"}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono-tech text-[9.5px] tracking-[0.06em] uppercase backdrop-blur-sm transition-colors",
                  isMuted
                    ? "border-[#b8a581]/70 bg-[#b8a581]/90 text-[#141412] hover:bg-[#cbb893]"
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
            </div>

            {/* Small Floating Kinetic Welcome Text Overlay (Bottom-Left) */}
            <div className="pointer-events-none absolute right-4 bottom-4 left-4 z-10">
              <span className="font-mono-tech block text-[9px] tracking-[0.14em] text-[#d4bf96] uppercase">
                AL FAYED · STUDIO
              </span>
              <div className="mt-1 min-h-[1.35rem] overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={activeFloatingPhrase}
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
                    transition={{ duration: 0.28, ease: EASE }}
                    className="font-serif-display text-lg leading-tight font-normal tracking-wide text-white"
                  >
                    {activeFloatingPhrase}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Slim Playback Progress Track Along Bottom Frame Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2.5px] bg-white/15"
            >
              <div
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                className="h-full bg-[#b8a581] transition-[width] duration-150 ease-linear"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
