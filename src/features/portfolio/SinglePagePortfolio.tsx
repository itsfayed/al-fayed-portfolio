"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { PracticeTrack, UnifiedCaseItem } from "@/types/portfolio";
import { SinglePageHeader } from "@/features/portfolio/SinglePageHeader";
import { CenteredNameHero } from "@/features/portfolio/CenteredNameHero";
import { MarketingTrackSections } from "@/features/portfolio/MarketingTrackSections";
import { FinanceTrackSections } from "@/features/portfolio/FinanceTrackSections";
import { SinglePageContactFooter } from "@/features/portfolio/SinglePageContactFooter";
import { WorkPreviewModal } from "@/features/portfolio/WorkPreviewModal";

interface SinglePagePortfolioProps {
  initialTrack?: PracticeTrack;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SinglePagePortfolio({
  initialTrack = "finance-fintech",
}: SinglePagePortfolioProps) {
  const [activeTrack, setActiveTrack] = useState<PracticeTrack>(initialTrack);
  const [modalEntry, setModalEntry] = useState<UnifiedCaseItem | null>(null);

  function handleSelectTrack(next: PracticeTrack) {
    if (next === activeTrack) return;
    setActiveTrack(next);
    setModalEntry(null);
    if (typeof window !== "undefined") {
      const nextUrl =
        next === "marketing" ? "/marketing" : "/";
      window.history.replaceState(null, "", nextUrl);
    }
  }

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <SinglePageHeader
        activeTrack={activeTrack}
        onSelectTrack={handleSelectTrack}
      />

      <main>
        <CenteredNameHero
          activeTrack={activeTrack}
          onSelectTrack={handleSelectTrack}
        />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTrack}
            initial={{ opacity: 0.9, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.9, y: -6 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {activeTrack === "marketing" ? (
              <MarketingTrackSections
                onInspectCase={setModalEntry}
                isPreviewOpen={Boolean(modalEntry)}
              />
            ) : (
              <FinanceTrackSections onInspectCase={setModalEntry} />
            )}
          </motion.div>
        </AnimatePresence>

        <SinglePageContactFooter activeTrack={activeTrack} />
      </main>

      <WorkPreviewModal
        entry={modalEntry}
        onClose={() => setModalEntry(null)}
      />
    </div>
  );
}
