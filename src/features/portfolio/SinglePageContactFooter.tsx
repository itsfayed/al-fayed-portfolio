import Link from "next/link";
import { ArrowUpRight, FileText, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import type { PracticeTrack } from "@/types/portfolio";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { ContactComposer } from "@/components/contact/ContactComposer";

export function SinglePageContactFooter({
  activeTrack,
}: {
  activeTrack: PracticeTrack;
}) {
  const isFinance = activeTrack === "finance-fintech";

  return (
    <>
      <section
        id="contact"
        className="scroll-mt-24 bg-[var(--canvas)] py-16 sm:py-24"
      >
        <div className="editorial-container grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.88fr_1.12fr]">
          <div>
            <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
              {isFinance ? "Contact" : "Contact · Direct Inquiry"}
            </span>
            <h2 className="font-serif-display mt-3 text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[1.05] font-medium text-[var(--ink)]">
              {isFinance
                ? "Get in touch"
                : "Let's Discuss Your Next Initiative."}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {isFinance
                ? "Open to entry-level roles, internships and research work in financial analysis, banking, credit assessment and fintech."
                : "Open to commercial brand direction, performance campaigns, SaaS product films, and Finance & Fintech analyst or research collaborations."}
            </p>

            <div
              className={
                isFinance
                  ? "mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
                  : "mt-8 border border-[var(--border)] bg-[var(--surface)] p-6"
              }
            >
              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3 border-b border-[var(--border)] pb-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div className="flex-1">
                    <dt className="font-mono-tech text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      Email
                    </dt>
                    <dd className="mt-1 flex flex-wrap items-center justify-between gap-2 font-medium text-[var(--ink)]">
                      <a
                        href={CONTACT.emailHref}
                        className="hover:text-[var(--accent)] hover:underline"
                      >
                        {CONTACT.email}
                      </a>
                      <CopyEmailButton email={CONTACT.email} />
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-b border-[var(--border)] pb-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <dt className="font-mono-tech text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      Phone / WhatsApp
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--ink)]">
                      <a
                        href={CONTACT.phoneHref}
                        className="hover:text-[var(--accent)] hover:underline"
                      >
                        {CONTACT.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <dt className="font-mono-tech text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-[var(--ink-secondary)]">
                      {isFinance ? CONTACT.locationShort : CONTACT.address}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[var(--border)] pt-4">
                <Link
                  href={`/cv?track=${activeTrack}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{isFinance ? "Download my CV" : "Open Printable CV"}</span>
                </Link>
                <a
                  href={CONTACT.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--canvas)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          <ContactComposer key={activeTrack} variant={activeTrack} />
        </div>
      </section>

      <footer className="no-print border-t border-white/10 bg-[var(--obsidian)] text-[var(--ivory-on-dark)]">
        <div className="editorial-container pt-12 pb-8">
          <div className="overflow-hidden pb-6 text-center select-none">
            <div className="footer-wordmark">AL FAYED</div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#8d897e]">
            <span>
              © {new Date().getFullYear()} {CONTACT.fullName}. All rights reserved.
            </span>
            <span>
              Marketing &amp; Creatives · Finance &amp; Fintech · {CONTACT.locationShort}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
