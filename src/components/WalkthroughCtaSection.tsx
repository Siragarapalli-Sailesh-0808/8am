import { ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  CtaShine,
  Eyebrow,
  ScrollReveal,
  SlideLabel,
  WordReveal,
} from "@/components/MotionPrimitives";

interface WalkthroughCtaSectionProps {
  id?: string;
  eyebrow: string;
  heading: string;
  description: string;
  linkHref: string;
  linkLabel: string;
  cardHeading: string;
  cardDescription: string;
}

/** Shared dark CTA band with a white walkthrough action card for feature pages. */
export default function WalkthroughCtaSection({
  id,
  eyebrow,
  heading,
  description,
  linkHref,
  linkLabel,
  cardHeading,
  cardDescription,
}: WalkthroughCtaSectionProps) {
  return (
    <section
      id={id}
      className="relative isolate overflow-hidden bg-[#222222] py-10 text-white md:py-12"
    >
      <div
        aria-hidden="true"
        className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-10 sm:h-72 sm:w-72"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#F3C844] opacity-10 sm:h-80 sm:w-80"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:px-8">
        <ScrollReveal className="min-w-0">
          <Eyebrow className="mb-3 text-[#F3C844]">{eyebrow}</Eyebrow>
          <h2 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
            <WordReveal text={heading} trigger="view" delay={0} />
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            {description}
          </p>
          <Link
            href={linkHref}
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3C844] transition-colors hover:text-white sm:text-sm"
          >
            {linkLabel}
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </ScrollReveal>

        <ScrollReveal
          delay={0.08}
          className="min-w-0 rounded-2xl border border-[#E8E2D3] bg-white p-6 text-[#222222] shadow-[0_12px_32px_rgba(0,0,0,0.18)] sm:p-7"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#927000]">
            Personalized Walkthrough
          </p>
          <p className="mt-1.5 text-base font-bold text-[#222222]">
            {cardHeading}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
            {cardDescription}
          </p>
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row md:flex-col lg:flex-row">
            <Link
              href="/demo"
              className="group relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-lg bg-[#222222] px-5 py-3 text-sm font-semibold text-[#F3C844] transition-colors hover:bg-[#333333]"
            >
              <CtaShine />
              <SlideLabel text="Book a Demo" />
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex flex-1 items-center justify-center rounded-lg border border-[#D8D1C4] bg-[#FBF8F1]/60 px-5 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
            >
              <SlideLabel text="Contact Us" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
