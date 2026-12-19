"use client";

import { useEffect, useState, type MouseEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/lib/constants";

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const SOCIAL_CHANNELS = [
  {
    index: "01",
    label: "LinkedIn",
    handle: CONTACT.linkedinDisplay,
    href: CONTACT.linkedinHref,
    icon: LinkedInIcon,
  },
  {
    index: "02",
    label: "Instagram",
    handle: CONTACT.instagramDisplay,
    href: CONTACT.instagramHref,
    icon: InstagramIcon,
  },
  {
    index: "03",
    label: "GitHub",
    handle: CONTACT.githubDisplay,
    href: CONTACT.githubHref,
    icon: GitHubIcon,
  },
] as const;

export function InteractiveFooter() {
  const prefersReduced = useReducedMotion();
  const [dhakaTime, setDhakaTime] = useState<string>("");

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(55);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 28 });

  const ambientGlow = useMotionTemplate`radial-gradient(560px circle at ${smoothX}% ${smoothY}%, rgba(184, 165, 129, 0.14), rgba(74, 124, 94, 0.09) 45%, transparent 72%)`;
  const wordmarkMask = useMotionTemplate`radial-gradient(240px circle at ${smoothX}% ${smoothY}%, #000000 0%, rgba(0,0,0,0.45) 45%, transparent 75%)`;

  useEffect(() => {
    function formatDhakaTime() {
      try {
        return new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
      } catch {
        return "";
      }
    }

    const initialTimer = window.setTimeout(() => {
      setDhakaTime(formatDhakaTime());
    }, 0);
    const id = window.setInterval(() => {
      setDhakaTime(formatDhakaTime());
    }, 30000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(id);
    };
  }, []);

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  function handleMouseLeave() {
    pointerX.set(50);
    pointerY.set(55);
  }

  return (
    <footer
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="no-print relative overflow-hidden border-t border-white/10 bg-[var(--obsidian)] text-[var(--ivory-on-dark)]"
    >
      {/* Architectural Micro-Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f5f2eb 1px, transparent 1px), linear-gradient(to bottom, #f5f2eb 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Pointer-Tracked Ambient Optical Spotlight */}
      {!prefersReduced ? (
        <motion.div
          aria-hidden="true"
          style={{ background: ambientGlow }}
          className="pointer-events-none absolute inset-0"
        />
      ) : null}

      <div className="editorial-container relative z-10 pt-10 pb-8 sm:pt-12">
        {/* Interactive 3-Channel Editorial Bar (LinkedIn, Instagram, GitHub) */}
        <div className="grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {SOCIAL_CHANNELS.map((channel) => {
            const Icon = channel.icon;
            return (
              <a
                key={channel.label}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-between gap-4 px-2 py-5 transition-colors duration-300 hover:bg-white/[0.03] md:px-6 md:first:pl-2 md:last:pr-2"
              >
                {/* Sliding Warm Ochre Top Highlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[#b8a581] to-[#79b48f] transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/14 bg-white/[0.03] text-[#d4c3a3] transition-all duration-300 group-hover:border-[#b8a581]/60 group-hover:bg-[#2f4538]/60 group-hover:text-white">
                    <Icon />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-[9.5px] text-[#8d897e]">
                        {channel.index}
                      </span>
                      <span className="text-sm font-semibold text-white transition-colors group-hover:text-[#e6d7ba]">
                        {channel.label}
                      </span>
                    </div>
                    <span className="font-mono-tech mt-0.5 block text-[11px] text-[#9b968a] transition-colors group-hover:text-[#d5d0c5]">
                      {channel.handle}
                    </span>
                  </div>
                </div>

                {/* Dual-Sliding Slot Arrow */}
                <span
                  aria-hidden="true"
                  className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/12 text-[#b8a581] transition-colors duration-300 group-hover:border-[#b8a581] group-hover:text-white"
                >
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-4 group-hover:-translate-y-4" />
                  <ArrowUpRight className="absolute h-3.5 w-3.5 -translate-x-4 translate-y-4 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
                </span>
              </a>
            );
          })}
        </div>

        {/* Centerpiece: Pointer-Illuminated Architectural Wordmark */}
        <div className="relative overflow-hidden py-8 text-center select-none sm:py-10">
          {/* Base Subtle Engraved Layer */}
          <div className="footer-wordmark">AL FAYED</div>

          {/* Cursor-Illuminated Metallic Champagne Overlay */}
          {!prefersReduced ? (
            <motion.div
              aria-hidden="true"
              style={{
                maskImage: wordmarkMask,
                WebkitMaskImage: wordmarkMask,
              }}
              className="footer-wordmark pointer-events-none absolute inset-0 flex items-center justify-center !text-[#e8dcc4]/80"
            >
              AL FAYED
            </motion.div>
          ) : null}
        </div>

        {/* Bottom Utility Row: Copyright · Live Dhaka Clock · Back to Top */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#8d897e]">
          <span>
            © {new Date().getFullYear()} {CONTACT.fullName}. All rights
            reserved.
          </span>

          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] text-[#b8b3a8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#79b48f]" />
              <span>
                {CONTACT.locationShort}
                {dhakaTime ? ` · ${dhakaTime} BST` : ""}
              </span>
            </span>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-[11px] font-medium text-[#ded9ce] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b8a581] hover:text-white"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
