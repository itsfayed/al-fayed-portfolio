import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { ContactComposer } from "@/components/contact/ContactComposer";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import {
  EditorialReveal,
  MaskReveal,
  PageEnter,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Al Fayed regarding brand & marketing strategy, Finance & Fintech analysis, creative direction, or advisory roles.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <PageEnter>
      <main className="bg-[var(--canvas)]">
        {/* Top Editorial Intro */}
        <section className="border-b border-[var(--border)] pt-12 pb-14 sm:pt-16 sm:pb-16">
          <div className="editorial-container max-w-[820px] lg:mx-0">
            <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
              Contact · Direct Channels
            </span>

            <MaskReveal className="mt-4">
              <h1 className="font-serif-display text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[1.03] font-medium tracking-[-0.02em] text-[var(--ink)]">
                Begin a Focused Conversation.
              </h1>
            </MaskReveal>

            <EditorialReveal delay={0.1}>
              <p className="mt-5 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
                Open to collaborative projects across brand positioning, launch
                campaigns, B2B SaaS motion production, and Finance &amp; Fintech
                research or analyst roles.
              </p>
            </EditorialReveal>
          </div>
        </section>

        {/* Two-Column Split: Verified Channels + Inquiry Composer */}
        <section className="py-14 sm:py-20">
          <div className="editorial-container grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="space-y-6">
              <div className="border border-[var(--border)] bg-[var(--surface)] p-7">
                <span className="font-mono-tech text-[10.5px] tracking-[0.12em] text-[var(--ochre)] uppercase">
                  Direct Details
                </span>

                <dl className="mt-5 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5 border-b border-[var(--border)] pb-4">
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

                  <div className="flex items-start gap-3.5 border-b border-[var(--border)] pb-4">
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

                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <div>
                      <dt className="font-mono-tech text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                        Location
                      </dt>
                      <dd className="mt-0.5 text-[var(--ink-secondary)]">
                        {CONTACT.address}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="border border-[var(--border)] bg-[var(--surface-muted)] p-7">
                <span className="font-mono-tech text-[10.5px] tracking-[0.12em] text-[var(--ochre)] uppercase">
                  Professional Profiles &amp; CV
                </span>
                <div className="mt-4 flex flex-col gap-2.5 text-sm">
                  <a
                    href={CONTACT.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                  >
                    <span>LinkedIn ({CONTACT.linkedinDisplay})</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" />
                  </a>

                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                  >
                    <span>WhatsApp Direct Message</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" />
                  </a>

                  <a
                    href={CONTACT.githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                  >
                    <span>GitHub (@itsfayed)</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" />
                  </a>

                  <Link
                    href="/cv"
                    className="flex items-center justify-between border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                  >
                    <span>Printable Dual-Track Executive CV</span>
                    <FileText className="h-4 w-4 text-[var(--accent)]" />
                  </Link>
                </div>
              </div>
            </div>

            <ContactComposer />
          </div>
        </section>
      </main>
    </PageEnter>
  );
}
