"use client";

import Image from "next/image";
import Link from "next/link";
import type { CreativeWork } from "@/types/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface ShiftsSpotlightProps {
  works: CreativeWork[];
  onSelectWork: (work: CreativeWork) => void;
}

export function ShiftsSpotlight({ works, onSelectWork }: ShiftsSpotlightProps) {
  return (
    <section
      id="shifts"
      className="border-b border-white/10 px-5 py-16 sm:px-14 sm:py-22"
    >
      <SectionHeader
        eyebrow="Featured Brand Launch · Drop 01"
        title={
          <>
            SHIFTS+ <span className="text-[#d9a441]">Winter &apos;26</span>
          </>
        }
        note="Campaign lookbooks, 4-piece complete product palette, and front-and-back garment spec sheets."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {works.map((work) => (
          <article
            key={work.slug}
            className="group border border-white/10 bg-[#1a1a1a] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d9a441]"
          >
            <button
              type="button"
              onClick={() => onSelectWork(work)}
              className="block w-full cursor-pointer text-left"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0a0a0a]">
                <Image
                  src={work.thumbSrc}
                  alt={work.title}
                  width={work.width}
                  height={work.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="border-t border-white/10 px-4 py-3.5">
                <h3 className="font-display text-xl leading-tight font-semibold text-white">
                  {work.title}
                </h3>
                <span className="mt-0.5 block text-xs text-[#d9a441]">
                  {work.categoryLabel}
                </span>
              </div>
            </button>
            <div className="border-t border-white/5 px-4 py-2 text-right">
              <Link
                href={`/work/${work.slug}`}
                className="font-mono-tech text-[11px] text-[#9b9b9b] transition-colors hover:text-[#d9a441]"
              >
                Read Case Brief →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
