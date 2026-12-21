import {
  ArrowDown,
  ArrowRight,
  ClipboardCheck,
  GraduationCap,
  MessagesSquare,
  Presentation,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import DemoRequestForm from "@/components/DemoRequestForm";
import {
  CtaShine,
  Eyebrow,
  HeroEntrance,
  LineDraw,
  ScrollReveal,
  SlideLabel,
  StaggerGrid,
  StaggerItem,
  WordReveal,
} from "@/components/MotionPrimitives";
import InstitutionTechIllustration from "@/components/InstitutionTechIllustration";
import { FEATURE_MODULES_LIST } from "@/lib/features";

const demoBenefits: {
  title: string;
  description: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "Platform Walkthrough",
    description:
      "Explore the platform's actual screens and functionality with our team.",
    Icon: Presentation,
  },
  {
    title: "Understand the Capabilities",
    description: `See how ${FEATURE_MODULES_LIST} work together for your institution.`,
    Icon: ClipboardCheck,
  },
  {
    title: "Discuss Your Requirements",
    description: "Share your institution's needs and areas of interest.",
    Icon: GraduationCap,
  },
  {
    title: "Get Your Questions Answered",
    description: "Connect directly with our team during your walkthrough.",
    Icon: MessagesSquare,
  },
];

const nextSteps: {
  title: string;
  description: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "Submit Your Request",
    description: "Share your contact details and institution information.",
    Icon: ClipboardCheck,
  },
  {
    title: "Connect with Our Team",
    description:
      "Our team will reach out to understand your requirements and coordinate a suitable time.",
    Icon: UsersRound,
  },
  {
    title: "Experience 8am",
    description: "Join the demonstration and explore the platform.",
    Icon: Presentation,
  },
];

const demoFaqs = [
  {
    question: "Is the product demonstration personalized?",
    answer:
      "Yes. The demonstration can focus on your institution's requirements.",
  },
  {
    question: "How long will the demonstration take?",
    answer:
      "The duration will be communicated when scheduling your demo.",
  },
  {
    question: "Can multiple representatives from our institution attend?",
    answer:
      "Yes. Institution leaders, administrators, teachers, and other relevant team members can participate.",
  },
  {
    question: "What happens after the demonstration?",
    answer:
      "You can discuss your requirements, ask questions, and understand the next steps with our team.",
  },
];

export default function DemoPageContent() {
  return (
    <>
      <section
        id="demo-hero"
        className="relative isolate overflow-hidden bg-[#FBF8F1] home-warm-background"
      >
        <div className="relative mx-auto grid min-h-[33rem] max-w-6xl items-center gap-6 px-5 py-10 sm:min-h-[35rem] md:grid-cols-[0.92fr_1.08fr] md:px-8 md:py-12">
          <div className="relative z-10 min-w-0">
            <Eyebrow immediate className="mb-4 text-[#927000]">
              EXPERIENCE 8AM
            </Eyebrow>
            <h1 className="mb-5 max-w-xl font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl md:text-6xl">
              <WordReveal text="See How 8am Works for Your Institution." delay={0.1} />
            </h1>
            <HeroEntrance delay={0.16}>
              <p className="mb-4 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
                Get a personalized walkthrough of {FEATURE_MODULES_LIST}, focused
                on your institution&apos;s priorities.
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.22}>
              <p className="mb-7 text-xs font-medium tracking-wide text-[#746A55] sm:text-sm">
                A personalized demonstration to help you explore the platform.
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.28}>
              <Link
                href="#demo-form"
                className="group inline-flex items-center gap-3 rounded-full bg-[#222222] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#927000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#927000]"
              >
                <SlideLabel text="Request Your Demo" />
                <ArrowDown
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-y-1"
                />
              </Link>
            </HeroEntrance>
          </div>

          <HeroEntrance delay={0.16} className="group relative mx-auto w-full max-w-[32rem]">
            <div className="absolute -inset-3 -rotate-2 rounded-[2rem] bg-[#F3C844]/35" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white p-3 shadow-[0_30px_90px_rgba(34,34,34,0.12)]">
              <InstitutionTechIllustration
                variant="demo-booking"
                className="aspect-[3/2] rounded-[1.25rem] transition-transform duration-700 group-hover:scale-[1.025]"
              />
            </div>
          </HeroEntrance>
        </div>
      </section>

      <section
        id="demo-intro"
        className="page-section-spacing scroll-mt-16 bg-white"
      >
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-[0.8fr_1.2fr] md:items-start md:gap-12 md:px-8">
          <ScrollReveal>
            <Eyebrow className="mb-3 text-[#927000]">YOUR FIRST STEP</Eyebrow>
            <h2 className="max-w-md font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              <WordReveal text="Let's Make Your Institution's Digital Journey Simple." trigger="view" delay={0} />
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08} className="border-l-2 border-[#E0B100] pl-5 text-sm leading-[1.9] text-[#57534E] sm:pl-7 sm:text-base">
            <p>
              Every institution has different priorities. We&apos;ll focus your
              walkthrough on the 8am modules most relevant to your institution and
              show how they work together.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section
        id="demo-benefits"
        className="page-section-spacing scroll-mt-16 bg-[#222222] text-white"
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-[0.75fr_1.25fr] md:items-center md:gap-10 md:px-8">
          <ScrollReveal className="max-w-2xl">
            <Eyebrow className="mb-3 text-[#F3C844]">WHAT TO EXPECT</Eyebrow>
            <h2 className="mb-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">
              <WordReveal text="Get a Closer Look Before You Decide." trigger="view" delay={0} />
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
              See the platform in context and have a conversation focused on
              what matters to your institution.
            </p>
          </ScrollReveal>
          <StaggerGrid className="grid gap-3 sm:grid-cols-2 md:gap-4">
            {demoBenefits.map(({ title, description, Icon }, index) => (
              <StaggerItem
                key={title}
                from={index % 2 === 0 ? "left" : "right"}
              >
                <article className="group relative flex h-full min-h-[108px] gap-3 overflow-hidden rounded-xl border border-white bg-white p-3 transition-transform duration-300 hover:-translate-y-0.5 sm:min-h-[116px] sm:p-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF4D6] text-[#927000]">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="mb-1.5 flex items-center gap-2">
                      <span className="text-[9px] font-bold tracking-[0.16em] text-[#927000]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span aria-hidden="true" className="h-px flex-1 bg-[#E8E2D3]" />
                    </div>
                    <h3 className="mb-1 text-sm font-semibold text-[#222222]">
                      <WordReveal text={title} trigger="view" delay={0} />
                    </h3>
                    <p className="text-xs leading-snug text-[#57534E]">
                      {description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section
        id="demo-form"
        className="page-section-spacing scroll-mt-16 bg-[#FBF8F1] home-warm-background"
      >
        <div className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-[0.72fr_1.28fr] md:items-center md:gap-12 md:px-8">
          <ScrollReveal>
            <Eyebrow className="mb-3 text-[#927000]">REQUEST YOUR DEMO</Eyebrow>
            <h2 className="mb-4 max-w-md font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              <WordReveal text="Tell Us About Your Institution." trigger="view" delay={0} />
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              Fill in the details below, and our team will contact you to
              arrange a demonstration.
            </p>
            <div className="mt-7 flex items-center gap-3 rounded-2xl border border-[#E8E2D3] bg-white p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000]">
                <GraduationCap aria-hidden="true" className="h-5 w-5" />
              </span>
              <p className="text-xs leading-relaxed text-[#746A55]">
                Share what you can. Your preferences help shape the
                conversation.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08} className="rounded-2xl border border-[#E8E2D3] bg-white p-3 shadow-[0_12px_36px_rgba(34,34,34,0.05)] sm:p-4">
            <DemoRequestForm />
          </ScrollReveal>
        </div>
      </section>

      <section
        id="demo-next"
        className="page-section-spacing scroll-mt-16 bg-white"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ScrollReveal className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
            <Eyebrow align="center" className="mb-3 text-[#927000]">
              AFTER YOUR REQUEST
            </Eyebrow>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              <WordReveal text="Three Simple Steps to Get Started." trigger="view" delay={0} />
            </h2>
          </ScrollReveal>
          <StaggerGrid className="relative grid gap-6 md:grid-cols-3 md:gap-8">
            <LineDraw
              delay={0.2}
              className="absolute left-[16%] right-[16%] top-8 hidden border-t border-dashed border-[#D8D1C4] md:block"
            />
            {nextSteps.map(({ title, description, Icon }, index) => (
              <StaggerItem
                key={title}
                from={index % 3 === 0 ? "left" : index % 3 === 2 ? "right" : "up"}
              >
                <article className="group relative text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#E8E2D3] bg-white text-[#927000] transition-all duration-300 group-hover:scale-110 group-hover:border-[#E0B100] group-hover:bg-[#FFF4D6]">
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
        id="demo-faq"
        className="page-section-spacing scroll-mt-16 bg-[#F3F0E8] home-warm-background"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ScrollReveal className="mb-9 max-w-2xl">
            <Eyebrow className="mb-3 text-[#927000]">DEMO FAQS</Eyebrow>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              <WordReveal text="Questions About the Demo?" trigger="view" delay={0} />
            </h2>
          </ScrollReveal>
          <StaggerGrid className="grid gap-3 md:grid-cols-2">
            {demoFaqs.map(({ question, answer }, index) => (
              <StaggerItem
                key={question}
                from={index % 2 === 0 ? "left" : "right"}
              >
                <article className="h-full rounded-xl border border-[#E8E2D3] bg-white p-4 transition-colors hover:border-[#D9BF6E] sm:p-5">
                  <h3 className="mb-3 text-base font-semibold leading-snug text-[#222222]">
                    <WordReveal text={question} trigger="view" delay={0} />
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57534E]">
                    {answer}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section
        id="demo-cta"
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
            YOUR INSTITUTION&apos;S NEXT STEP
          </Eyebrow>
          <h2 className="mb-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">
            <WordReveal text="Your Institution's Next Step Starts Here." trigger="view" delay={0} />
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Let&apos;s explore how {FEATURE_MODULES_LIST} fit your
            institution&apos;s needs.
          </p>
          <Link
            href="#demo-form"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F3C844] px-6 py-3.5 text-sm font-semibold text-[#222222] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <CtaShine />
            <SlideLabel text="Request Your Demo" />
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </ScrollReveal>
      </section>
    </>
  );
}
