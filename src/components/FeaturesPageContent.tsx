import { ArrowRight } from "lucide-react";
import Link from "next/link";
import FeatureGroupsSection from "@/components/FeatureGroupsSection";
import WalkthroughCtaSection from "@/components/WalkthroughCtaSection";

export default function FeaturesPageContent() {
  return (
    <>
      <section className="relative flex min-h-[33rem] items-center overflow-hidden bg-[#FBF8F1] py-10 home-warm-background sm:min-h-[35rem] md:py-12">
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

      <WalkthroughCtaSection
        id="features-cta"
        eyebrow="EXPERIENCE 8AM"
        heading="See how 8am can support your school."
        description="See how ERP, Finance, HR, Transport, Communication, CRM, LMS, Grade Book, AI Paper Correction, and Custom Forms work together for your school."
        linkHref="#feature-details"
        linkLabel="Explore all platform modules"
        cardHeading="See how 8am fits your campus"
        cardDescription="Ten modules. One connected school platform."
      />
    </>
  );
}
