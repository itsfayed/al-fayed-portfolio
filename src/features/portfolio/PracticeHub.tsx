"use client";

import { useEffect, useMemo, useState } from "react";
import type { CreativeWork, PracticeTrack } from "@/types/portfolio";
import { TRACK_PRESENTATIONS } from "@/data/site";
import {
  CREATIVE_WORKS,
  FEATURED_STRATEGIC_OUTCOMES,
  SHIFTS_SPOTLIGHT_SLUGS,
} from "@/data/creative-works";
import { PracticeDock } from "@/components/navigation/PracticeDock";
import { FounderHero } from "@/components/sections/FounderHero";
import {
  EditorialReveal,
  PracticeCrossfade,
} from "@/components/motion/MotionPrimitives";
import { StrategicOutcomesList } from "@/components/projects/StrategicOutcomesList";
import { ShiftsSpotlight } from "@/components/projects/ShiftsSpotlight";
import { CreativeArchiveGrid } from "@/components/projects/CreativeArchiveGrid";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FinanceFintechPanel } from "@/components/sections/FinanceFintechPanel";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { WorkLightboxModal } from "@/components/projects/WorkLightboxModal";

interface PracticeHubProps {
  initialTrack?: PracticeTrack;
}

export function PracticeHub({ initialTrack = "marketing" }: PracticeHubProps) {
  const [activeTrack, setActiveTrack] = useState<PracticeTrack>(initialTrack);
  const [lightboxWork, setLightboxWork] = useState<CreativeWork | null>(null);

  // Sync legacy hash URLs (#finance, #finance-fintech) cleanly via event + async callback
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (hash === "finance" || hash === "finance-fintech") {
        setActiveTrack("finance-fintech");
      } else if (hash === "marketing") {
        setActiveTrack("marketing");
      }
    };

    window.addEventListener("hashchange", syncFromHash);
    const frameId = window.requestAnimationFrame(syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  const presentation = TRACK_PRESENTATIONS[activeTrack];

  const shiftsWorks = useMemo(
    () =>
      SHIFTS_SPOTLIGHT_SLUGS.map((slug) =>
        CREATIVE_WORKS.find((w) => w.slug === slug)
      ).filter((w): w is CreativeWork => Boolean(w)),
    []
  );

  const handleSelectTrack = (nextTrack: PracticeTrack) => {
    setActiveTrack(nextTrack);
    if (window.location.pathname === "/") {
      const targetUrl =
        nextTrack === "finance-fintech" ? "/?track=finance-fintech" : "/";
      window.history.replaceState(null, "", targetUrl);
    }
  };

  return (
    <div
      className={
        activeTrack === "finance-fintech"
          ? "min-h-screen bg-[#e9e9e6]"
          : "min-h-screen bg-[#0c0c0c]"
      }
    >
      <PracticeDock
        activeTrack={activeTrack}
        onSelectTrack={handleSelectTrack}
      />

      <main id="top" className="mx-auto max-w-[1320px]">
        <FounderHero presentation={presentation} />

        <PracticeCrossfade trackKey={activeTrack}>
          {activeTrack === "marketing" ? (
            <div className="border-x border-white/10 bg-[#121212] text-white">
              <StrategicOutcomesList
                rows={FEATURED_STRATEGIC_OUTCOMES}
                works={CREATIVE_WORKS}
                onPreviewWork={setLightboxWork}
              />
              <ShiftsSpotlight
                works={shiftsWorks}
                onSelectWork={setLightboxWork}
              />
              <EditorialReveal>
                <CreativeArchiveGrid
                  works={CREATIVE_WORKS}
                  onSelectWork={setLightboxWork}
                />
              </EditorialReveal>
              <EditorialReveal>
                <WorkflowSection />
              </EditorialReveal>
              <EditorialReveal>
                <ExperienceSection />
              </EditorialReveal>
            </div>
          ) : (
            <FinanceFintechPanel />
          )}
        </PracticeCrossfade>

        <ContactFooter
          presentation={presentation}
          onSelectTrack={handleSelectTrack}
        />
      </main>

      <WorkLightboxModal
        work={lightboxWork}
        onClose={() => setLightboxWork(null)}
      />
    </div>
  );
}
