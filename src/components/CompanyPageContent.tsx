import {
  ArrowDown,
  ArrowRight,
  Compass,
  Heart,
  Lightbulb,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Sprout,
  Target,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import {
  CtaShine,
  DrawUnderline,
  Eyebrow,
  HeroEntrance,
  LineDraw,
  ScrollReveal,
  SlideLabel,
  StaggerGrid,
  StaggerItem,
  WordReveal,
} from "@/components/MotionPrimitives";
import { FEATURE_MODULES_LIST } from "@/lib/features";

const heroPillars = [
  {
    title: "Built for Institutions",
    detail:
      "Bring ERP, finance, HR, transport, and daily administration into one shared workspace.",
    Icon: ShieldCheck,
  },
  {
    title: "Made for Educators",
    detail:
      "Keep lesson plans, grade books, and AI-assisted paper review clear and organized.",
    Icon: Sparkles,
  },
  {
    title: "Connected for Families",
    detail:
      "Share timely notices, attendance alerts, and journey updates with parents.",
    Icon: UsersRound,
  },
];

const values: { title: string; description: string; Icon: LucideIcon }[] = [
  {
    title: "Innovation",
    description: "Find better ways to support education with technology.",
    Icon: Lightbulb,
  },
  {
    title: "Simplicity",
    description: "Make digital tools clear and easy to use.",
    Icon: Sparkles,
  },
  {
    title: "Reliability",
    description: "Build tools people can count on every day.",
    Icon: ShieldCheck,
  },
  {
    title: "Collaboration",
    description: "Bring people and ideas together.",
    Icon: UsersRound,
  },
  {
    title: "Growth",
    description: "Learn, improve, and adapt as needs change.",
    Icon: Sprout,
  },
  {
    title: "User Focus",
    description: "Put people's needs first.",
    Icon: Heart,
  },
];

const approach = [
  {
    title: "Understand",
    description: "Listen to institutions and learn what they need.",
    Icon: Target,
  },
  {
    title: "Create",
    description: "Build simple tools to solve real problems.",
    Icon: Sparkles,
  },
  {
    title: "Evolve",
    description: "Improve as institution needs change.",
    Icon: RefreshCw,
  },
];

export default function CompanyPageContent() {
  return (
    <>
      <section
        id="about-hero"
        className="relative isolate overflow-hidden bg-[#FBF8F1] home-warm-background"
      >
        <div
          aria-hidden="true"
          className="absolute -left-24 top-12 h-56 w-56 rounded-full bg-[#F3C844]/15 blur-2xl sm:h-72 sm:w-72"
        />
        <div
          aria-hidden="true"
          className="absolute -right-20 bottom-10 h-56 w-56 rounded-full bg-[#F3C844]/15 blur-2xl sm:h-72 sm:w-72"
        />
        <div className="relative mx-auto flex min-h-[33rem] max-w-6xl flex-col items-center justify-center px-5 py-10 sm:min-h-[35rem] md:px-8 md:py-12">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow immediate align="center" className="mb-4 text-[#927000]">
              ABOUT 8AM
            </Eyebrow>
            <h1 className="font-serif text-3xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-4xl md:text-5xl">
              <WordReveal text="Technology for" delay={0.1} />{" "}
              <DrawUnderline delay={0.52}>
                <WordReveal text="better institution experiences." delay={0.28} />
              </DrawUnderline>
            </h1>
            <HeroEntrance delay={0.16}>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
                8am connects {FEATURE_MODULES_LIST} for institutions, families, and
                education teams.
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.22} className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="#our-story"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#222222] px-6 py-3 text-sm font-semibold text-[#F3C844] transition-colors hover:bg-[#333333]"
              >
                <SlideLabel text="Discover Our Story" />
                <ArrowDown
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                />
              </Link>
              <Link
                href="/features"
                className="group inline-flex items-center justify-center gap-2 rounded-lg border border-[#D8D1C4] bg-white/80 px-6 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
              >
                <SlideLabel text="Explore Platform" />
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </HeroEntrance>
          </div>

          <StaggerGrid className="mt-8 grid w-full gap-4 sm:grid-cols-3 md:mt-9">
            {heroPillars.map(({ title, detail, Icon }, index) => (
              <StaggerItem
                key={title}
                from={index % 3 === 0 ? "left" : index % 3 === 2 ? "right" : "up"}
              >
                <div className="group h-full rounded-2xl border border-[#E8E2D3] bg-white/90 p-5 shadow-[0_6px_18px_rgba(64,59,50,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-[#E0B100] hover:shadow-[0_14px_32px_rgba(64,59,50,0.1)]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#927000]">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <h2 className="relative mt-3.5 inline-block text-sm font-bold text-[#222222] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#F3C844] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                    <WordReveal text={title} trigger="view" delay={0} />
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                    {detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section
        id="our-story"
        className="page-section-spacing scroll-mt-16 bg-white"
      >
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-[0.78fr_1.22fr] md:gap-12 md:px-8">
          <ScrollReveal>
            <Eyebrow className="mb-3 text-[#927000]">WHO WE ARE</Eyebrow>
            <h2 className="max-w-sm font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              <WordReveal text="Why 8am was created." trigger="view" delay={0} />
            </h2>
            <div className="mt-7 h-px w-20 bg-[#E0B100]" />
          </ScrollReveal>
          <ScrollReveal delay={0.08} className="space-y-5 text-sm leading-[1.9] text-[#57534E] sm:text-base">
            <p>
              Institutions need clear tools for administration, finance, people,
              transport, communication, learning, and assessment.
            </p>
            <p>
              8am brings those capabilities together through ERP, Finance, HR,
              Transport, Communication, CRM, LMS, Grade Book, AI Paper
              Correction, and Custom Forms.
            </p>
            <div className="mt-8 border-l-2 border-[#E0B100] bg-[#FBF8F1] px-5 py-4 text-[#222222] sm:px-7">
              <p className="font-serif text-xl leading-snug sm:text-2xl">
                Technology should make everyday institution work easier.
              </p>
            </div>
            <p>
              We keep improving our tools based on what institutions need and how
              people use them, helping institution communities stay connected.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section
        id="our-mission-vision"
        className="page-section-spacing overflow-hidden bg-[#F3F0E8] home-warm-background"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ScrollReveal className="mx-auto mb-5 max-w-2xl text-center md:mb-6">
            <Eyebrow align="center" className="mb-3 text-[#927000]">
              OUR MISSION &amp; VISION
            </Eyebrow>
            <h2 className="font-serif text-2xl font-bold leading-tight text-[#222222] sm:text-3xl">
              <WordReveal text="A clear purpose for better institution experiences." trigger="view" delay={0} />
            </h2>
          </ScrollReveal>
          <StaggerGrid className="grid gap-3 md:grid-cols-2 md:gap-4">
            <StaggerItem from="left">
              <article
                id="our-mission"
                className="group h-full rounded-xl border border-[#E8D99F] bg-white/75 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg sm:p-5"
              >
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000] transition-colors group-hover:bg-[#E0B100] group-hover:text-[#222222]">
                  <Target aria-hidden="true" className="h-4 w-4" />
                </span>
                <Eyebrow className="mb-1.5 text-[#927000]">OUR MISSION</Eyebrow>
                <h3 className="mb-2 font-serif text-xl font-bold leading-tight text-[#222222]">
                  <WordReveal text="Make institution technology easier to use." trigger="view" delay={0} />
                </h3>
                <p className="text-sm leading-relaxed text-[#57534E]">
                  We build simple tools that help institutions and families work
                  better together.
                </p>
              </article>
            </StaggerItem>
            <StaggerItem from="right">
              <article
                id="our-vision"
                className="group h-full rounded-xl border border-[#E8D99F] bg-white/75 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg sm:p-5"
              >
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000] transition-colors group-hover:bg-[#E0B100] group-hover:text-[#222222]">
                  <Compass aria-hidden="true" className="h-4 w-4" />
                </span>
                <Eyebrow className="mb-1.5 text-[#927000]">OUR VISION</Eyebrow>
                <h3 className="mb-2 font-serif text-xl font-bold leading-tight text-[#222222]">
                  <WordReveal text="A more connected future for institutions." trigger="view" delay={0} />
                </h3>
                <p className="text-sm leading-relaxed text-[#57534E]">
                  We want connected tools to make learning and everyday institution
                  work easier.
                </p>
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      <section
        id="core-values"
        className="bg-white py-8 sm:py-10"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ScrollReveal className="mb-5 flex flex-col justify-between gap-2 md:mb-6 md:flex-row md:items-end">
            <div>
              <Eyebrow className="mb-2 text-[#927000]">WHAT GUIDES US</Eyebrow>
              <h2 className="max-w-xl font-serif text-2xl font-bold leading-tight text-[#222222] sm:text-3xl">
                <WordReveal text="Values that guide our work." trigger="view" delay={0} />
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#57534E] sm:text-sm">
              These values shape what we build and how we work.
            </p>
          </ScrollReveal>
          <StaggerGrid className="grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ title, description, Icon }, index) => (
              <StaggerItem
                key={title}
                from={index % 3 === 0 ? "left" : index % 3 === 2 ? "right" : "up"}
              >
                <article className="group border-t border-[#E8E2D3] py-3.5 transition-colors hover:border-[#E0B100] sm:py-4">
                  <div className="mb-1.5 flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FBF8F1] text-[#927000] transition-colors group-hover:bg-[#FFF4D6]">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-semibold text-[#222222]">
                      <WordReveal text={title} trigger="view" delay={0} />
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-[#57534E]">
                    {description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section
        id="our-approach"
        className="page-section-spacing overflow-hidden bg-[#F3F0E8] home-warm-background"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ScrollReveal className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
            <Eyebrow align="center" className="mb-3 text-[#927000]">
              HOW WE THINK
            </Eyebrow>
            <h2 className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              <WordReveal text="Start with real institution needs." trigger="view" delay={0} />
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              We listen to people and understand their daily challenges.
            </p>
          </ScrollReveal>
          <StaggerGrid className="relative grid gap-6 md:grid-cols-3 md:gap-8">
            <LineDraw
              delay={0.2}
              className="absolute left-[16%] right-[16%] top-8 hidden border-t border-dashed border-[#C8BFA9] md:block"
            />
            {approach.map(({ title, description, Icon }, index) => (
              <StaggerItem
                key={title}
                from={index % 3 === 0 ? "left" : index % 3 === 2 ? "right" : "up"}
              >
                <article className="group relative text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#D8D1C4] bg-[#F3F0E8] text-[#927000] transition-all duration-300 group-hover:scale-110 group-hover:border-[#E0B100] group-hover:bg-[#FFF4D6]">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-[#222222]">
                    <WordReveal text={title} trigger="view" delay={0} />
                  </h3>
                  <p className="mx-auto max-w-xs text-sm leading-relaxed text-[#57534E]">
                    {description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section
        id="about-cta"
        className="page-section-spacing relative isolate overflow-hidden bg-[#222222] text-white"
      >
        <div
          aria-hidden="true"
          className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-10 sm:h-72 sm:w-72"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#F3C844] opacity-10 sm:h-80 sm:w-80"
        />
        <ScrollReveal className="relative mx-auto max-w-6xl px-5 text-center md:px-8">
          <Eyebrow align="center" className="mb-3 text-[#F3C844]">
            EXPLORE 8AM
          </Eyebrow>
          <h2 className="mx-auto mb-5 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            <WordReveal text="Let's make institution work more connected." trigger="view" delay={0} />
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Explore how {FEATURE_MODULES_LIST} support institutions and families.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/features"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F3C844] px-6 py-3.5 text-sm font-semibold text-[#222222] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <CtaShine />
              <SlideLabel text="Explore the Platform" />
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <SlideLabel text="Contact Us" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
