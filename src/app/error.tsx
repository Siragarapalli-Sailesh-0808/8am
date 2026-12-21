"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" tabIndex={-1} className="w-full bg-[#FBF8F1]">
      <section className="mx-auto flex min-h-[28rem] max-w-6xl flex-col items-start justify-center px-5 py-16 md:px-8">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
          SOMETHING WENT WRONG
        </p>
        <h1 className="mt-4 max-w-2xl font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
          This page could not be loaded.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
          Please try again. If the problem continues, return home or contact the
          8am team.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-6 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
