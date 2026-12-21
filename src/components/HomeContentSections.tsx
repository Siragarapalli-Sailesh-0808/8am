import {
  ArrowRight,
  GraduationCap,
  Network,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import InstitutionTechIllustration from "@/components/InstitutionTechIllustration";
import {
  CountUp,
  CtaShine,
  Eyebrow,
  LayerReveal,
  ScrollReveal,
  SlideLabel,
  StaggerGrid,
  StaggerItem,
  WordReveal,
} from "@/components/MotionPrimitives";
import { FEATURE_MODULES_LIST } from "@/lib/features";

const INTRODUCTION_HIGHLIGHTS = [
  {
    Icon: Network,
    title: "One Connected Platform",
    description: "Everything works together.",
  },
  {
    Icon: GraduationCap,
    title: "Made for Institutions",
    description: "Simple for daily work.",
  },
  {
    Icon: Sparkles,
    title: "Easy to Use",
    description: "Clear for every team.",
  },
];

const EXPERIENCE_HIGHLIGHTS = [
  {
    title: "Keep Information Organized",
    description:
      "Keep ERP, Finance, HR, and Transport information together.",
  },
  {
    title: "Finish Daily Tasks Faster",
    description:
      "Use Communication, CRM, and Custom Forms to keep work moving.",
  },
  {
    title: "Stay Connected",
    description:
      "Connect LMS, Grade Book, and AI Paper Correction with institution updates.",
  },
];

const WHY_8AM_HIGHLIGHTS = [
  {
    title: "Built for Institution Work",
    description:
      "ERP, Finance, and HR support everyday institution administration.",
  },
  {
    title: "Simple to Understand",
    description:
      "Focused workspaces organize Transport, Communication, CRM, and forms.",
  },
  {
    title: "Ready to Grow",
    description:
      "Connect LMS and Grade Book as teaching and assessment needs grow.",
  },
  {
    title: "Always Improving",
    description:
      "AI Paper Correction adds assistance to assessment workflows.",
  },
];

export default function IntroductionSection() {
  return (
    <section
      id="what-is-8am"
      className="page-section-spacing scroll-mt-14 bg-white"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <Eyebrow align="center" className="mb-3 text-[#927000]">
            ONE PLATFORM
          </Eyebrow>
          <h2
            className="mb-5 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <WordReveal text="One place for every institution task." trigger="view" delay={0} />
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            8am brings {FEATURE_MODULES_LIST} together in one institution platform.
          </p>
          <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
            Your team gets one clear system. Parents get timely information.
          </p>
        </ScrollReveal>
        <StaggerGrid className="mt-10 grid grid-cols-2 gap-4 md:mt-14 md:grid-cols-3 md:gap-4">
          {INTRODUCTION_HIGHLIGHTS.map(({ Icon, ...highlight }, index) => (
            <StaggerItem
              key={highlight.title}
              from={index % 3 === 0 ? "left" : index % 3 === 2 ? "right" : "up"}
              className={`mx-auto w-full px-0 text-center sm:px-2 ${
                index === 2 ? "col-span-full md:col-span-1" : ""
              }`}
            >
              <article>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#D8D1C4] text-[#222222] sm:h-20 sm:w-20">
                  <Icon
                    aria-hidden="true"
                    className="h-7 w-7 sm:h-8 sm:w-8"
                    strokeWidth={1.4}
                  />
                </div>
                <h3
                  className="mb-2 font-serif text-sm font-bold text-[#222222] md:text-lg"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  <WordReveal text={highlight.title} trigger="view" delay={0} />
                </h3>
                <p className="text-center text-[11px] leading-relaxed text-[#706A60] sm:text-xs">
                  {highlight.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

export function Why8amSection() {
  return (
    <section
      id="why-8am"
      className="page-section-spacing relative isolate scroll-mt-14 overflow-hidden bg-[#F3F0E8]"
    >
      <div
        aria-hidden="true"
        className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-10 sm:h-72 sm:w-72"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#F3C844] opacity-10 sm:h-80 sm:w-80"
      />
      <div className="relative z-10 mx-auto grid max-w-6xl gap-6 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <ScrollReveal>
          <Eyebrow className="mb-3 text-[#927000]">WHY 8AM</Eyebrow>
          <h2
            className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <WordReveal text="Made for daily institution work." trigger="view" delay={0} />
          </h2>
          <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
            8am keeps common institution tasks in one easy-to-use platform.
          </p>
          <h3
            className="mt-8 font-serif text-xl font-bold text-[#222222] sm:text-2xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <WordReveal text="What makes 8am simple?" trigger="view" delay={0} />
          </h3>
        </ScrollReveal>
        <StaggerGrid className="grid gap-4 sm:grid-cols-2">
          {WHY_8AM_HIGHLIGHTS.map((highlight, index) => (
            <StaggerItem
              key={highlight.title}
              from={index % 2 === 0 ? "left" : "right"}
            >
              <article
                className={`group h-full rounded-xl border p-4 transition-all duration-300 hover:-translate-y-2 hover:border-[#E0B100] hover:shadow-[0_14px_32px_rgba(64,59,50,0.1)] sm:p-5 ${
                  index === 1
                    ? "border-[#D6C16D] bg-[#F3C844]"
                    : "border-[#E8E2D3] bg-white"
                }`}
              >
                <h4 className="relative inline-block font-serif text-base font-bold leading-snug text-[#222222] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#927000] after:transition-transform after:duration-300 group-hover:after:scale-x-100 sm:text-lg">
                  <WordReveal text={highlight.title} trigger="view" delay={0} />
                </h4>
                <p className="pt-4 text-sm leading-relaxed text-[#57534E]">
                  {highlight.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="8am-experience"
      className="page-section-spacing relative isolate scroll-mt-14 overflow-hidden bg-[#FBF8F1] text-[#222222]"
    >
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-10 sm:h-72 sm:w-72"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#F3C844] opacity-10 sm:h-80 sm:w-80"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
        <ScrollReveal className="grid gap-6 border-b border-[#E5DDCE] pb-7 md:grid-cols-[1.05fr_0.95fr] md:items-start md:gap-12 md:pb-9">
          <div>
            <Eyebrow className="mb-3 text-[#927000]">
              WHAT 8AM HELPS YOU DO
            </Eyebrow>
            <h2
              className="max-w-2xl font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <WordReveal text="Less switching. More clarity." trigger="view" delay={0} />
            </h2>
          </div>
          <div>
            <p className="max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Use one platform to organize daily work, keep people informed,
              and see what needs attention.
            </p>
            <Link
              href="#platform-features"
              className="group mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-[#222222] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4A4538] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#927000]"
            >
              <SlideLabel text="See all features" />
              <ArrowRight aria-hidden="true" className="h-4 w-4 text-[#F3C844]" />
            </Link>
          </div>
        </ScrollReveal>

        <StaggerGrid
          id="platform-highlights"
          className="scroll-mt-20 grid gap-8 pt-8 md:grid-cols-3 md:gap-0 md:pt-10"
        >
          {EXPERIENCE_HIGHLIGHTS.map((highlight, index) => (
            <StaggerItem
              key={highlight.title}
              from={index % 3 === 0 ? "left" : index % 3 === 2 ? "right" : "up"}
              className={`${
                index === 0
                  ? "md:pr-8"
                  : index === 1
                    ? "md:border-l md:border-[#E5DDCE] md:px-8"
                    : "md:border-l md:border-[#E5DDCE] md:pl-8"
              }`}
            >
              <article>
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-serif text-5xl font-bold leading-none text-[#E5D7AE] sm:text-6xl">
                    <CountUp
                      to={index + 1}
                      prefix="0"
                      durationMs={650}
                      useLocale={false}
                    />
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DDCE] bg-white text-[#927000]">
                    {index === 0 ? (
                      <Network aria-hidden="true" className="h-5 w-5" />
                    ) : index === 1 ? (
                      <Sparkles aria-hidden="true" className="h-5 w-5" />
                    ) : (
                      <GraduationCap aria-hidden="true" className="h-5 w-5" />
                    )}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#222222] sm:text-xl">
                  <WordReveal text={highlight.title} trigger="view" delay={0} />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  {highlight.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

export function VisionSection() {
  const frameShape = {
    clipPath:
      "polygon(0 50%, 34% 0, 100% 0, 64% 50%, 100% 100%, 34% 100%)",
  };

  return (
    <section
      id="our-vision"
      className="page-section-spacing relative isolate scroll-mt-14 overflow-hidden bg-white"
    >
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-6 px-5 md:px-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative mx-auto aspect-[1.1/1] w-full max-w-[20rem] sm:max-w-[28rem] lg:max-w-[34rem]">
          <LayerReveal
            delay={0.04}
            className="absolute inset-0 bg-[#F3C844]"
            style={frameShape}
          />
          <LayerReveal
            delay={0.12}
            className="absolute inset-[14px] bg-white"
            style={frameShape}
          />
          <LayerReveal
            delay={0.2}
            className="absolute inset-[26px] bg-[#F3C844]"
            style={frameShape}
          />
          <LayerReveal delay={0.28} className="absolute left-[3%] top-[20%] h-[60%] w-[68%]">
            <figure
              className="relative h-full w-full overflow-hidden"
              style={{
                clipPath:
                  "polygon(0 50%, 25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%)",
              }}
            >
              <Image
                src="/media/institutional-campus.webp"
                alt="An institution campus and its buses"
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover object-center"
              />
            </figure>
          </LayerReveal>
        </div>

        <ScrollReveal delay={0.08} className="max-w-xl">
          <Eyebrow className="mb-3 text-[#927000]">OUR VISION</Eyebrow>
          <h2
            className="mb-5 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <WordReveal text="A simpler institution experience." trigger="view" delay={0} />
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            From ERP and Finance to Transport, LMS, and assessment, 8am brings
            useful tools into one connected institution experience.
          </p>
          <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
            8am connects your institution team, students, parents, and daily work.
          </p>
          <div className="mt-6 border-l-4 border-[#F3C844] bg-[#FBF8F1] px-5 py-4">
            <p className="mb-2 text-[10px] font-semibold tracking-[0.16em] text-[#927000] sm:text-xs">
              VISION STATEMENT
            </p>
            <p className="font-serif text-base italic leading-relaxed text-[#222222] sm:text-lg">
              A clear platform for a more connected institution.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function GetStartedSection() {
  return (
    <section
      id="get-started"
      className="page-section-spacing relative isolate scroll-mt-14 overflow-hidden bg-[#222222] text-white"
    >
      <div
        aria-hidden="true"
        className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-10 sm:h-72 sm:w-72"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#F3C844] opacity-10 sm:h-80 sm:w-80"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-5 md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:px-8">
        <ScrollReveal>
          <Eyebrow className="mb-4 text-[#F3C844]">GET STARTED</Eyebrow>
          <h2
            className="mb-5 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <WordReveal text="Ready to simplify your institution?" trigger="view" delay={0} />
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Explore how {FEATURE_MODULES_LIST} work together for your institution.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/demo"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-[#F3C844] px-6 py-3 text-sm font-semibold text-[#222222] transition-all hover:-translate-y-0.5 hover:bg-[#F7D66B]"
            >
              <CtaShine />
              <SlideLabel text="Book a Demo" />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center rounded-lg border border-white/50 px-6 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
            >
              <SlideLabel text="Contact Us" />
            </Link>
          </div>
          <p className="mt-5 text-xs font-medium tracking-wide text-white/70 sm:text-sm">
            Your institution&apos;s digital journey starts here.
          </p>
        </ScrollReveal>

        <div className="group relative mx-auto w-full max-w-[34rem] overflow-hidden rounded-3xl border border-white/20 bg-white p-3 shadow-[0_24px_70px_rgba(0,0,0,0.25)] sm:p-5">
          <div className="overflow-hidden rounded-2xl">
            <InstitutionTechIllustration
              variant="parent-app"
              className="aspect-[3/2] rounded-2xl transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="mt-3 flex justify-center">
            <span className="inline-flex rounded-full border border-[#E8E2D3] bg-[#FBF8F1] px-3.5 py-1.5 text-[11px] font-medium text-[#222222] sm:text-xs">
              One connected institution experience
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
