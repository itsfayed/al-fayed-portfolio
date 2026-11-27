import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#121212] px-6 text-center text-white">
      <span className="font-mono-tech text-xs tracking-[0.12em] text-[#d9a441] uppercase">
        404 · Page Not Found
      </span>
      <h1 className="font-display mt-3 text-5xl font-bold sm:text-6xl">
        This page could not be found.
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#a0a0a0]">
        Explore Al Fayed&apos;s Marketing &amp; Creatives portfolio or Finance
        &amp; Fintech track below.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/marketing"
          className="border border-[#d9a441] bg-[#d9a441] px-5 py-2.5 text-xs font-semibold text-[#121212]"
        >
          Marketing &amp; Creatives
        </Link>
        <Link
          href="/finance-fintech"
          className="border border-white/25 px-5 py-2.5 text-xs font-medium text-white hover:border-[#d9a441]"
        >
          Finance &amp; Fintech
        </Link>
      </div>
    </main>
  );
}
