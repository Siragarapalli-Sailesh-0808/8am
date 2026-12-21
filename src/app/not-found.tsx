import Link from "next/link";
import Footer from "@/components/Footer";
import StickyHeader from "@/components/StickyHeader";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="w-full">
      <StickyHeader />
      <section className="bg-[#FBF8F1] home-warm-background">
        <div className="mx-auto flex min-h-[28rem] max-w-6xl flex-col items-start justify-center px-5 py-16 md:px-8">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
            PAGE NOT FOUND
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
            This page is not available.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
            The link may be outdated, or the page may have moved. You can return
            home or explore the 8am platform.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
            >
              Back to Home
            </Link>
            <Link
              href="/features"
              className="inline-flex items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-6 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
            >
              View Features
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
