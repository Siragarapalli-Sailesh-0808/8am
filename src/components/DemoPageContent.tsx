import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  MessagesSquare,
  Presentation,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import DemoRequestForm from "@/components/DemoRequestForm";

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
    description: "Learn how different modules work together for your school.",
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
    question: "Can multiple representatives from our school attend?",
    answer:
      "Yes. School management and relevant team members can participate.",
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
        className="relative isolate overflow-hidden bg-[#FBF8F1]"
      >
        <div
          aria-hidden="true"
          className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#F3C844]/20 blur-3xl"
        />
        <div className="relative mx-auto grid min-h-[calc(88svh-3.5rem)] max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[0.92fr_1.08fr] md:px-8 md:py-18">
          <div className="relative z-10">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              EXPERIENCE 8AM
            </p>
            <h1 className="mb-5 max-w-xl font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl md:text-6xl">
              See How 8am Works for Your School.
            </h1>
            <p className="mb-4 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Get a closer look at the 8am platform and discover how it can fit
              your institution&apos;s requirements.
            </p>
            <p className="mb-7 text-xs font-medium tracking-wide text-[#746A55] sm:text-sm">
              A personalized demonstration to help you explore the platform.
            </p>
            <Link
              href="#demo-form"
              className="group inline-flex items-center gap-3 rounded-full bg-[#222222] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#927000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#927000]"
            >
              Request Your Demo
              <ArrowDown
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-y-1"
              />
            </Link>
          </div>

          <div className="group relative mx-auto w-full max-w-[34rem]">
            <div className="absolute -inset-3 -rotate-2 rounded-[2rem] bg-[#F3C844]/35" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white p-3 shadow-[0_30px_90px_rgba(34,34,34,0.12)]">
              <Image
                src="/media/admin-panel.webp"
                alt="8am school management dashboard"
                width={1024}
                height={1024}
                priority
                sizes="(max-width: 768px) 90vw, 48vw"
                className="h-auto w-full rounded-[1.25rem] object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />
              <div className="absolute bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000]">
                  <CalendarDays aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold text-[#222222]">
                    Your school. Your walkthrough.
                  </span>
                  <span className="block text-[10px] text-[#746A55]">
                    Explore 8am with our team
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="demo-intro"
        className="scroll-mt-16 bg-white py-14 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-[0.8fr_1.2fr] md:items-start md:gap-16 md:px-8">
          <div>
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              YOUR FIRST STEP
            </p>
            <h2 className="max-w-md font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              Let&apos;s Make Your School&apos;s Digital Journey Simple.
            </h2>
          </div>
          <div className="border-l-2 border-[#E0B100] pl-5 text-sm leading-[1.9] text-[#57534E] sm:pl-7 sm:text-base">
            <p>
              Every institution has different requirements. Request a
              personalized demonstration to understand the platform, explore
              its capabilities, and discuss your school&apos;s needs with our
              team.
            </p>
          </div>
        </div>
      </section>

      <section
        id="demo-benefits"
        className="scroll-mt-16 bg-[#222222] py-14 text-white md:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.78fr_1.22fr] md:items-start md:gap-16 md:px-8">
          <div className="md:sticky md:top-28">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
              WHAT TO EXPECT
            </p>
            <h2 className="mb-4 max-w-md font-serif text-3xl font-bold leading-tight sm:text-4xl">
              Get a Closer Look Before You Decide.
            </h2>
            <p className="text-sm leading-relaxed text-white/70 sm:text-base">
              See the platform in context and have a conversation focused on
              what matters to your institution.
            </p>
          </div>
          <div className="divide-y divide-white/15 border-y border-white/15">
            {demoBenefits.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="group flex gap-4 py-5 sm:gap-6 sm:py-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F3C844] transition-colors group-hover:bg-[#F3C844] group-hover:text-[#222222]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="mb-1 text-base font-semibold text-white">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/70">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="demo-form"
        className="scroll-mt-16 bg-[#FBF8F1] py-14 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.72fr_1.28fr] md:gap-14 md:px-8">
          <div className="md:sticky md:top-28 md:self-start">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              REQUEST YOUR DEMO
            </p>
            <h2 className="mb-4 max-w-md font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              Tell Us About Your Institution.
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
          </div>
          <div className="rounded-3xl border border-[#E8E2D3] bg-white p-5 shadow-[0_20px_60px_rgba(34,34,34,0.05)] sm:p-8 md:p-10">
            <DemoRequestForm />
          </div>
        </div>
      </section>

      <section
        id="demo-next"
        className="scroll-mt-16 bg-white py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              AFTER YOUR REQUEST
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              Three Simple Steps to Get Started.
            </h2>
          </div>
          <div className="relative grid gap-8 md:grid-cols-3 md:gap-10">
            <div
              aria-hidden="true"
              className="absolute left-[16%] right-[16%] top-8 hidden border-t border-dashed border-[#D8D1C4] md:block"
            />
            {nextSteps.map(({ title, description, Icon }) => (
              <article key={title} className="group relative text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#E8E2D3] bg-white text-[#927000] transition-all duration-300 group-hover:scale-110 group-hover:border-[#E0B100] group-hover:bg-[#FFF4D6]">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-[#222222]">
                  {title}
                </h3>
                <p className="mx-auto max-w-xs text-sm leading-relaxed text-[#57534E]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="demo-faq"
        className="scroll-mt-16 bg-[#F3F0E8] py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-9 max-w-2xl">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              DEMO FAQS
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              Questions About the Demo?
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {demoFaqs.map(({ question, answer }) => (
              <article
                key={question}
                className="rounded-2xl border border-[#E8E2D3] bg-white p-5 transition-colors hover:border-[#D9BF6E] sm:p-6"
              >
                <h3 className="mb-3 text-base font-semibold leading-snug text-[#222222]">
                  {question}
                </h3>
                <p className="text-sm leading-relaxed text-[#57534E]">
                  {answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="demo-cta"
        className="relative isolate overflow-hidden bg-[#222222] py-14 text-white md:py-20"
      >
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/10"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
            YOUR SCHOOL&apos;S NEXT STEP
          </p>
          <h2 className="mb-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Your School&apos;s Next Step Starts Here.
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Let&apos;s explore how 8am can become part of your institution&apos;s
            digital journey.
          </p>
          <Link
            href="#demo-form"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#F3C844] px-6 py-3.5 text-sm font-semibold text-[#222222] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Request Your Demo
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
