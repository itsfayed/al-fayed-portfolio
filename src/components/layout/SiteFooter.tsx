import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { DISCIPLINE_NAV_LINKS, PRIMARY_NAV_ITEMS } from "@/data/navigation";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-white/10 bg-[var(--obsidian)] text-[var(--ivory-on-dark)]">
      <div className="editorial-container pt-16 pb-10 sm:pt-20">
        {/* Top Split */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <span className="font-mono-tech block text-[11px] tracking-[0.14em] text-[#a8a499] uppercase">
              Personal Brand · Dhaka, Bangladesh
            </span>
            <h2 className="font-serif-display mt-3 max-w-[540px] text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-normal text-[var(--ivory-on-dark)]">
              Analytical rigor paired with brand direction built for lasting
              commercial weight.
            </h2>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ivory-on-dark)] px-5 py-2.5 text-xs font-semibold text-[var(--obsidian)] transition-opacity hover:opacity-90"
              >
                <span>Initiate a Discussion</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-[var(--ivory-on-dark)] transition-colors hover:border-white/50"
              >
                <span>Executive CV</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {/* Column 1: Pages */}
            <div>
              <h3 className="font-mono-tech mb-4 text-[10.5px] tracking-[0.14em] text-[#8d897e] uppercase">
                Pages
              </h3>
              <ul className="space-y-2.5 text-sm">
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#d6d2c7] transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Expertise */}
            <div>
              <h3 className="font-mono-tech mb-4 text-[10.5px] tracking-[0.14em] text-[#8d897e] uppercase">
                Expertise
              </h3>
              <ul className="space-y-2.5 text-sm">
                {DISCIPLINE_NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#d6d2c7] transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/work"
                    className="text-[#d6d2c7] transition-colors hover:text-white"
                  >
                    Portfolio Index
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Direct */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono-tech mb-4 text-[10.5px] tracking-[0.14em] text-[#8d897e] uppercase">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={CONTACT.emailHref}
                    className="break-all text-[#d6d2c7] transition-colors hover:text-white"
                  >
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#d6d2c7] transition-colors hover:text-white"
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#d6d2c7] transition-colors hover:text-white"
                  >
                    WhatsApp ↗
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#d6d2c7] transition-colors hover:text-white"
                  >
                    GitHub ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Architectural Wordmark */}
        <div className="overflow-hidden pt-8 pb-6 text-center select-none">
          <div className="footer-wordmark">AL FAYED</div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#8d897e]">
          <span>
            © {new Date().getFullYear()} {CONTACT.fullName}. All rights reserved.
          </span>
          <span>{CONTACT.address}</span>
        </div>
      </div>
    </footer>
  );
}
