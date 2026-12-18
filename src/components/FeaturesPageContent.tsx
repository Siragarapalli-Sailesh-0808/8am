import { ArrowRight } from "lucide-react";
import Link from "next/link";
import FeatureGroupsSection from "@/components/FeatureGroupsSection";

export default function FeaturesPageContent() {
  return (
    <>
      <section className="page-section-spacing relative overflow-hidden bg-[#FBF8F1] home-warm-background">
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
            THE 8AM SCHOOL PLATFORM
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-[#222222] sm:text-5xl md:text-6xl">
            School work, organized in one place.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-[#57534E] sm:text-base">
            Explore ERP, finance, HR, transport, communication, CRM, LMS, grade
            book, AI paper correction, and custom forms in one connected
            platform.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="#feature-details"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
            >
              Explore Modules
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-6 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
            >
              Book a Demo
            </Link>
          </div>
          <p className="mt-5 text-xs font-medium tracking-wide text-[#746A55] sm:text-sm">
            Ten modules. One connected school platform.
          </p>
        </div>
      </section>

      <FeatureGroupsSection
        sectionId="feature-details"
        eyebrow="EXPLORE THE MODULES"
        heading="The tools your school needs, clearly organized."
        descriptions={[
          "Choose a module to explore its capabilities in detail.",
          "Each module brings related tasks and information into a focused workspace.",
        ]}
        tags={[
          "ERP, Finance, and HR",
          "Transport, Communication, and CRM",
          "LMS, Grade Book, AI Paper Correction, and Custom Forms",
        ]}
      />

      <section
        id="features-cta"
        className="page-section-spacing relative isolate overflow-hidden bg-[#222222] text-white"
      >
        <div
          aria-hidden="true"
          className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-10 sm:h-72 sm:w-72"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
            EXPERIENCE 8AM
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
            See how 8am can support your school.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            See how ERP, Finance, HR, Transport, Communication, CRM, LMS, Grade
            Book, AI Paper Correction, and Custom Forms work together for your
            school.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/demo"
              className="inline-flex items-center justify-center rounded-lg bg-[#F3C844] px-6 py-3 text-sm font-semibold text-[#222222] transition-colors hover:bg-[#F7D66B]"
            >
              Book a Demo
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-white/50 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
