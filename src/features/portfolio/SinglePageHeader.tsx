"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { PracticeTrack } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface SinglePageHeaderProps {
  activeTrack: PracticeTrack;
  onSelectTrack: (track: PracticeTrack) => void;
}

const MARKETING_ANCHORS = [
  { label: "Expertise", href: "#expertise" },
  { label: "Selected Work", href: "#selected-work" },
  { label: "Background", href: "#background" },
  { label: "Contact", href: "#contact" },
] as const;

const FINANCE_ANCHORS = [
  { label: "Projects", href: "#selected-work" },
  { label: "Thesis", href: "#research" },
  { label: "Skills", href: "#expertise" },
  { label: "Background", href: "#background" },
  { label: "Contact", href: "#contact" },
] as const;

export function SinglePageHeader({
  activeTrack,
  onSelectTrack,
}: SinglePageHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionAnchors =
    activeTrack === "finance-fintech" ? FINANCE_ANCHORS : MARKETING_ANCHORS;

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[var(--border)] bg-[#f6f3ec]/92 backdrop-blur-md">
      <div className="editorial-container flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        {/* Left: Status Badge */}
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-[11px] font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(21,21,19,0.04)] transition-colors hover:border-[var(--accent)]"
        >
          <span className="h-2 w-2 rounded-full bg-[#2b8a4e]" />
          <span className="hidden sm:inline">Available for New Project</span>
          <span className="sm:hidden">Available</span>
        </a>

        {/* Center: Two-Track Switcher + In-Page Anchors */}
        <div className="hidden items-center gap-5 lg:flex">
          <div
            role="tablist"
            aria-label="Select portfolio track"
            className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1"
          >
            {(
              [
                { id: "finance-fintech", label: "Finance & Fintech" },
                { id: "marketing", label: "Marketing & Creatives" },
              ] as const
            ).map((tab) => {
              const selected = activeTrack === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => onSelectTrack(tab.id)}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                    selected
                      ? "text-[var(--ivory-on-dark)]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="track-switcher-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[var(--ink)]"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <nav aria-label="Section links" className="flex items-center gap-1">
            {sectionAnchors.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: CV + Let's Talk + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            href={`/cv?track=${activeTrack}`}
            className="hidden text-xs font-medium text-[var(--ink-secondary)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline sm:inline-block"
          >
            CV
          </Link>

          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--ivory-on-dark)] transition-colors hover:bg-[var(--accent)] sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-singlepage-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Tablet / Mobile Compact Track Switcher Strip */}
      <div className="border-t border-[var(--border)] bg-[var(--surface)]/70 px-4 py-2 lg:hidden">
        <div className="mx-auto flex max-w-[440px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--canvas)] p-0.5">
          {(
            [
              { id: "finance-fintech", label: "Finance & Fintech" },
              { id: "marketing", label: "Marketing & Creatives" },
            ] as const
          ).map((tab) => {
            const selected = activeTrack === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTrack(tab.id)}
                className={cn(
                  "flex-1 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors",
                  selected
                    ? "bg-[var(--ink)] text-[var(--ivory-on-dark)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hairline Reading Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="h-[1.5px] w-full origin-left bg-[var(--accent)]/75"
      />

      {/* Mobile Anchor Drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-singlepage-menu"
          aria-label="Mobile section navigation"
          className="border-t border-[var(--border)] bg-[var(--surface)] px-5 py-5 lg:hidden"
        >
          <ul className="space-y-1">
            {sectionAnchors.map((item, idx) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[var(--border)] py-3 text-sm font-medium text-[var(--ink)]"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between gap-3">
            <Link
              href={`/cv?track=${activeTrack}`}
              onClick={() => setMobileOpen(false)}
              className="rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--ink)]"
            >
              Printable CV
            </Link>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--ivory-on-dark)]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
