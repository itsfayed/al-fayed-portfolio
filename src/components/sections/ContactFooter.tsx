"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { MOSAIC_SHOWCASE_IMAGES, type TrackPresentation } from "@/data/site";
import type { PracticeTrack } from "@/types/portfolio";

interface ContactFooterProps {
  presentation: TrackPresentation;
  onSelectTrack?: (track: PracticeTrack) => void;
}

export function ContactFooter({
  presentation,
  onSelectTrack,
}: ContactFooterProps) {
  return (
    <footer
      id="contact"
      className="border-x border-white/10 bg-[#121212] px-5 pt-20 pb-10 text-white sm:px-14"
    >
      <div className="grid grid-cols-1 items-center gap-12 border-b border-white/10 pb-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <h2 className="font-hero mb-3.5 text-[clamp(2.7rem,5.5vw,4.5rem)] leading-none font-extrabold tracking-[-0.03em] text-white">
            Let&apos;s Talk!
          </h2>
          <p className="mb-7 max-w-[410px] text-[17px] leading-relaxed text-[#b5b5b5]">
            Available for strategic engagements, brand leadership, and{" "}
            <strong className="font-semibold text-white">
              Finance &amp; Fintech
            </strong>{" "}
            roles in Dhaka or remote.
          </p>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={CONTACT.emailHref}
              className="inline-flex items-center gap-1.5 border border-[#d9a441] bg-[#d9a441] px-5 py-3 text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#e4b457]"
            >
              <span>Email {CONTACT.email}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border border-white/25 px-5 py-3 text-[13px] font-medium text-white transition-colors hover:border-[#d9a441] hover:text-[#d9a441]"
            >
              WhatsApp {CONTACT.phoneDisplay}
            </a>
            <Link
              href={`/cv?track=${presentation.id}`}
              className="inline-flex items-center border border-white/25 px-5 py-3 text-[13px] font-medium text-white transition-colors hover:border-[#d9a441] hover:text-[#d9a441]"
            >
              Print CV
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {presentation.capabilityChips.map((chip) => (
              <span
                key={chip}
                className="bg-[#222222] px-3.5 py-2 text-[12.5px] text-[#b5b5b5]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* Tilted Editorial Visual Showcase */}
        <div
          aria-hidden="true"
          className="flex h-[290px] items-center justify-center overflow-hidden sm:h-[390px]"
        >
          <div className="grid w-[108%] -rotate-8 grid-cols-2 gap-3">
            {MOSAIC_SHOWCASE_IMAGES.map((item) => (
              <div
                key={item.src}
                className="relative aspect-[4/3.3] overflow-hidden border border-white/12 bg-[#222222]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 45vw, 240px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Giant Architectural Footer Wordmark */}
      <div className="footer-giant-word mt-9 mb-7">
        {presentation.footerWordmark}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#7d7d7d]">
        <span>© 2026 AL FAYED · {CONTACT.address.toUpperCase()}</span>
        <div className="flex flex-wrap items-center gap-2.5">
          {onSelectTrack ? (
            <>
              <button
                type="button"
                onClick={() => {
                  onSelectTrack("marketing");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="border border-white/20 px-3 py-1.5 text-xs text-white transition-colors hover:border-[#d9a441] hover:text-[#d9a441]"
              >
                Marketing &amp; Creatives
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectTrack("finance-fintech");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="border border-white/20 px-3 py-1.5 text-xs text-white transition-colors hover:border-[#d9a441] hover:text-[#d9a441]"
              >
                Finance &amp; Fintech
              </button>
            </>
          ) : (
            <>
              <Link
                href="/marketing"
                className="border border-white/20 px-3 py-1.5 text-xs text-white transition-colors hover:border-[#d9a441] hover:text-[#d9a441]"
              >
                Marketing &amp; Creatives
              </Link>
              <Link
                href="/finance-fintech"
                className="border border-white/20 px-3 py-1.5 text-xs text-white transition-colors hover:border-[#d9a441] hover:text-[#d9a441]"
              >
                Finance &amp; Fintech
              </Link>
            </>
          )}
          <a
            href="#top"
            className="border border-white/20 px-3 py-1.5 text-xs text-white transition-colors hover:border-[#d9a441] hover:text-[#d9a441]"
          >
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
