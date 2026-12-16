import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section data-no-scroll-reveal className="bg-white">
      <div className="relative isolate flex min-h-[calc(100svh-3.5rem)] items-start justify-center overflow-hidden rounded-b-[28px] bg-[#FBF8F1] text-[#222222]">
        <div
          aria-hidden="true"
          className="absolute -left-10 bottom-4 h-[clamp(8rem,calc(30svh_-_24px),12rem)] w-[clamp(8rem,calc(30svh_-_24px),12rem)] rounded-full bg-[#F3C844] sm:-left-12 sm:h-40 sm:w-40 lg:bottom-10 lg:left-[-5rem] lg:h-64 lg:w-64"
        />
        <div
          aria-hidden="true"
          className="absolute -right-10 bottom-8 h-[clamp(8rem,calc(30svh_-_24px),12rem)] w-[clamp(8rem,calc(30svh_-_24px),12rem)] rounded-full bg-[#F3C844] sm:-right-12 sm:h-40 sm:w-40 lg:bottom-16 lg:right-[-5rem] lg:h-64 lg:w-64"
        />

        <figure className="absolute bottom-0 left-0 z-0 h-[clamp(6rem,calc(30svh_-_40px),11rem)] w-[30vw] min-w-[88px] max-w-[132px] sm:h-32 sm:w-[22vw] sm:max-w-[180px] lg:h-48 lg:w-[18vw] lg:max-w-[220px]">
          <Image
            src="/media/indian-admin.webp"
            alt="School administrator working at a computer"
            fill
            priority
            sizes="(max-width: 640px) 30vw, (max-width: 1024px) 22vw, 220px"
            className="rounded-t-[999px] object-cover object-[60%_center] grayscale"
          />
        </figure>

        <figure className="absolute bottom-0 right-0 z-0 h-[clamp(6rem,calc(30svh_-_40px),11rem)] w-[30vw] min-w-[88px] max-w-[132px] sm:h-32 sm:w-[22vw] sm:max-w-[180px] lg:h-48 lg:w-[18vw] lg:max-w-[220px]">
          <Image
            src="/media/parent.webp"
            alt="A parent and child sharing a moment"
            fill
            priority
            sizes="(max-width: 640px) 30vw, (max-width: 1024px) 22vw, 220px"
            className="rounded-t-[999px] object-cover object-center grayscale"
          />
        </figure>

        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-5 pb-28 pt-8 text-center sm:px-8 sm:pb-32 sm:pt-10 lg:py-16">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#74652F] sm:text-xs">
            THE SMARTER WAY TO MANAGE EDUCATION
          </p>
          <h1
            className="mb-5 max-w-3xl font-serif text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Smarter School Management Starts with{" "}
            <span className="decoration-[#F3C844] decoration-4 underline underline-offset-2">
              8am.
            </span>
          </h1>
          <p className="mb-6 max-w-2xl text-xs leading-relaxed text-[#57534E] sm:text-sm md:text-base">
            Simplify everyday school operations with a connected digital
            platform designed to bring schools, parents, and essential activities
            together.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <Link
              href="#what-is-8am"
              className="inline-flex w-full items-center justify-center rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333] sm:w-auto"
            >
              Explore 8am
            </Link>
            <Link
              href="/demo"
              className="inline-flex w-full items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-6 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000] sm:w-auto"
            >
              Book a Demo
            </Link>
          </div>
          <p className="mt-5 text-[10px] font-medium tracking-wide text-[#746A55] sm:text-xs">
            One Platform. A Better Connected School Experience.
          </p>
        </div>
        <Link
          href="#what-is-8am"
          className="absolute bottom-3 left-0 right-0 z-10 mx-auto inline-flex w-fit items-center gap-1 rounded-full border border-[#D8D1C4] bg-[#FBF8F1]/95 px-2.5 py-1 text-[8px] font-semibold tracking-[0.08em] text-[#74652F] shadow-sm transition-colors hover:border-[#927000] hover:text-[#927000] sm:bottom-6 sm:gap-2 sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.16em]"
        >
          SWIPE TO EXPLORE
          <ChevronDown aria-hidden="true" className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        </Link>
      </div>
    </section>
  );
}
