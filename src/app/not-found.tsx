import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[var(--canvas)] px-6 py-20 text-center">
      <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--ochre)] uppercase">
        404 · Route Not Found
      </span>
      <h1 className="font-serif-display mt-3 text-5xl font-medium text-[var(--ink)] sm:text-6xl">
        This page could not be found.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
        Continue exploring Al Fayed&apos;s portfolio index, discipline dossiers,
        or contact details below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-[var(--ivory-on-dark)] hover:bg-[var(--accent)]"
        >
          <span>Return Home</span>
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </Link>
        <Link
          href="/work"
          className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
        >
          Portfolio Index
        </Link>
        <Link
          href="/expertise"
          className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
        >
          Expertise
        </Link>
      </div>
    </main>
  );
}
