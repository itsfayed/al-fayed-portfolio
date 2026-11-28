"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileOpen = openPathname === pathname;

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
        setOpenPathname(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  function isActive(href: string, matchPrefix?: string) {
    if (href === "/") return pathname === "/";
    if (matchPrefix) {
      return pathname === href || pathname.startsWith(`${matchPrefix}/`);
    }
    return pathname === href;
  }

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[var(--border)] bg-[#f6f3ec]/92 backdrop-blur-md">
      <div className="editorial-container flex h-16 items-center justify-between gap-6 sm:h-[72px]">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 text-[var(--ink)]"
        >
          <span className="font-serif-display text-2xl font-semibold tracking-[-0.02em] sm:text-[26px]">
            Al Fayed
          </span>
          <span className="font-mono-tech hidden text-[10px] tracking-[0.14em] text-[var(--ink-muted)] uppercase lg:inline">
            Strategy · Finance
          </span>
        </Link>

        {/* Desktop Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isActive(item.href, item.matchPrefix);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-3.5 py-2 text-[13px] font-medium transition-colors",
                  active
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                )}
              >
                <span>{item.label}</span>
                {active ? (
                  <motion.span
                    layoutId="header-active-nav"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    aria-hidden="true"
                    className="absolute right-3.5 bottom-1 left-3.5 h-[1.5px] bg-[var(--accent)]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Action + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <Link
            href="/cv"
            className="hidden text-xs font-medium text-[var(--ink-secondary)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline lg:inline-block"
          >
            CV
          </Link>

          <Link
            href="/contact"
            className="hidden items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--ivory-on-dark)] transition-colors hover:bg-[var(--accent-hover)] md:inline-flex"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-site-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() =>
              setOpenPathname((prev) => (prev === pathname ? null : pathname))
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Hairline Reading Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="h-[1.5px] w-full origin-left bg-[var(--accent)]/75"
      />

      {/* Mobile Navigation Panel */}
      {mobileOpen ? (
        <nav
          id="mobile-site-menu"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border)] bg-[var(--surface)] px-5 py-6 md:hidden"
        >
          <ul className="space-y-1">
            {PRIMARY_NAV_ITEMS.map((item, idx) => {
              const active = isActive(item.href, item.matchPrefix);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between border-b border-[var(--border)] py-3.5 text-base font-medium transition-colors",
                      active
                        ? "text-[var(--accent)]"
                        : "text-[var(--ink)] hover:text-[var(--accent)]"
                    )}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {active ? (
                      <span className="font-mono-tech text-[10px] tracking-[0.08em] text-[var(--accent)] uppercase">
                        Active
                      </span>
                    ) : (
                      <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.5} />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex items-center justify-between gap-3 pt-2">
            <Link
              href="/cv"
              className="rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--ink)]"
            >
              Executive CV
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--ivory-on-dark)]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
