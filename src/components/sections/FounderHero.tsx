import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText, Mail, MessageCircle } from "lucide-react";
import { CONTACT, HERO_CUTOUT_PORTRAIT } from "@/lib/constants";
import type { TrackPresentation } from "@/data/site";

interface FounderHeroProps {
  presentation: TrackPresentation;
}

export function FounderHero({ presentation }: FounderHeroProps) {
  return (
    <section className="relative overflow-hidden border-x border-b border-black/10 bg-white px-5 pt-6 text-[#141414] sm:px-11 sm:pt-7">
      {/* Top Strip inside Studio Hero */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 sm:mb-9">
        <div className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-white px-4 py-2 text-[13px] font-medium text-[#141414] shadow-[0_4px_18px_rgba(0,0,0,0.04)]">
          <span className="h-2 w-2 rounded-full bg-[#18a957]" aria-hidden="true" />
          <span>Available for Opportunities</span>
        </div>

        <nav aria-label="Section navigation" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-[#141414]">
            {presentation.navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-opacity hover:opacity-60"
                >
                  {item.label}
                  {item.count ? (
                    <span className="ml-1 text-xs font-normal text-[#8c8c8c]">
                      {item.count}
                    </span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-5 py-2.5 text-[13.5px] font-medium text-white shadow-[0_8px_20px_rgba(0,0,0,0.14)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#2a2a2a]"
        >
          <span>Let&apos;s Talk</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </a>
      </div>

      {/* Giant Outlined + Solid Name Banner */}
      <div
        aria-label="Al Fayed"
        className="font-hero relative z-0 text-center text-[clamp(3.3rem,11.2vw,9.4rem)] leading-[0.95] font-extrabold tracking-[0.01em] whitespace-nowrap uppercase select-none"
      >
        <span className="hero-word-outline mr-[0.16em]">AL</span>
        <span className="text-[#1c1c1c]">FAYED</span>
      </div>

      {/* 3-Column Stage Overlapping Giant Wordmark */}
      <div className="relative z-10 -mt-5 grid grid-cols-1 items-end text-center md:-mt-12 lg:-mt-[4.8rem] lg:grid-cols-[1fr_minmax(300px,460px)_1fr] lg:text-left">
        {/* Bottom-Left Role Block */}
        <div className="order-2 mx-auto mt-5 mb-7 max-w-[290px] lg:order-1 lg:mx-0 lg:mt-0 lg:mb-0 lg:pb-11">
          <h1 className="font-hero mb-2 text-[clamp(1.45rem,2.2vw,1.9rem)] leading-[1.14] font-bold tracking-[-0.02em] text-[#141414]">
            {presentation.roleTitle}
          </h1>
          <p className="mb-5 text-sm leading-relaxed text-[#666666]">
            {presentation.roleDescription}
          </p>
          <a
            href={presentation.primaryCtaHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-5 py-2.5 text-[13.5px] font-medium text-white shadow-[0_8px_20px_rgba(0,0,0,0.14)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#2a2a2a]"
          >
            <span>{presentation.primaryCtaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>

        {/* Center Cutout Portrait */}
        <div className="order-1 flex items-end justify-center lg:order-2">
          <Image
            src={HERO_CUTOUT_PORTRAIT}
            alt="Al Fayed studio cutout portrait"
            width={920}
            height={889}
            priority
            sizes="(max-width: 768px) 85vw, 455px"
            className="block h-auto w-full max-w-[340px] object-contain object-bottom drop-shadow-[0_12px_28px_rgba(0,0,0,0.1)] lg:max-w-[455px]"
          />
        </div>

        {/* Bottom-Right Vertical Pill Links */}
        <div className="order-3 flex flex-row flex-wrap items-center justify-center gap-2.5 pb-8 lg:flex-col lg:items-end lg:pb-10">
          <a
            href={CONTACT.linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-[138px] items-center gap-2.5 rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] font-medium text-[#141414] shadow-[0_3px_12px_rgba(0,0,0,0.03)] transition-all hover:-translate-x-0.5 hover:border-[#141414]"
          >
            <span className="font-mono-tech flex h-4 w-4 items-center justify-center rounded-[3px] border border-black/25 text-[9.5px] font-bold text-[#141414]">
              in
            </span>
            <span>LinkedIn</span>
          </a>
          <a
            href={CONTACT.emailHref}
            className="inline-flex min-w-[138px] items-center gap-2.5 rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] font-medium text-[#141414] shadow-[0_3px_12px_rgba(0,0,0,0.03)] transition-all hover:-translate-x-0.5 hover:border-[#141414]"
          >
            <Mail className="h-3.5 w-3.5 text-[#141414]" strokeWidth={1.75} />
            <span>Email</span>
          </a>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-[138px] items-center gap-2.5 rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] font-medium text-[#141414] shadow-[0_3px_12px_rgba(0,0,0,0.03)] transition-all hover:-translate-x-0.5 hover:border-[#141414]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#141414]" strokeWidth={1.75} />
            <span>WhatsApp</span>
          </a>
          <Link
            href={`/cv?track=${presentation.id}`}
            className="inline-flex min-w-[138px] items-center gap-2.5 rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] font-medium text-[#141414] shadow-[0_3px_12px_rgba(0,0,0,0.03)] transition-all hover:-translate-x-0.5 hover:border-[#141414]"
          >
            <FileText className="h-3.5 w-3.5 text-[#141414]" strokeWidth={1.75} />
            <span>Printable CV</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
