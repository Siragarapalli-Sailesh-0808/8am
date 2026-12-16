import {
  ArrowRight,
  Bell,
  BookOpen,
  Bus,
  CalendarCheck,
  Check,
  CreditCard,
  Megaphone,
  MessageCircle,
  PhoneCall,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const PARENT_HIGHLIGHTS = [
  {
    Icon: Bell,
    title: "Stay Informed",
    description: "Keep up with important school information.",
  },
  {
    Icon: CalendarCheck,
    title: "Stay Involved",
    description: "Be more aware of your child's school activities.",
  },
  {
    Icon: MessageCircle,
    title: "Stay Connected",
    description: "Maintain a convenient connection with the school.",
  },
];

const PARENT_INFO_AREAS = [
  {
    Icon: Users,
    title: "Student Information",
    description: "View your child's relevant school and profile details.",
  },
  {
    Icon: BookOpen,
    title: "Academic Updates",
    description: "Stay informed about academic activities and learning progress.",
  },
  {
    Icon: CalendarCheck,
    title: "Attendance Information",
    description: "Keep track of your child's attendance records.",
  },
  {
    Icon: Megaphone,
    title: "School Announcements",
    description: "Receive important notices and school communications.",
  },
  {
    Icon: CreditCard,
    title: "Fee Information",
    description: "Stay updated on fee details, payments, and pending dues.",
  },
  {
    Icon: Bus,
    title: "Transportation Updates",
    description: "Stay informed about school transportation and bus journeys.",
  },
];

const PARENT_JOURNEY_HIGHLIGHTS = [
  "Follow academic progress.",
  "Stay aware of assignments and assessments.",
  "Receive important school notifications.",
  "Keep track of attendance updates.",
];

const PARENT_COMMUNICATION = [
  {
    Icon: Megaphone,
    title: "School Announcements",
    description: "Receive important notices and updates.",
  },
  {
    Icon: PhoneCall,
    title: "AI-Powered Voice Calls",
    description:
      "Get important information and reminders through automated voice communication.",
  },
  {
    Icon: MessageCircle,
    title: "Complaint Communication",
    description:
      "Share concerns with the school and stay informed about their progress.",
  },
  {
    Icon: Bus,
    title: "Transportation Notifications",
    description:
      "Receive relevant updates about your child's school transportation.",
  },
];

const PARENT_BENEFITS = [
  {
    title: "Easy Access",
    description: "Find relevant school information conveniently.",
  },
  {
    title: "Timely Updates",
    description: "Stay aware of important notifications.",
  },
  {
    title: "Digital Convenience",
    description:
      "Access information without depending entirely on physical communication.",
  },
  {
    title: "Greater Involvement",
    description:
      "Remain connected with your child's educational experience.",
  },
];

export default function ParentsPageContent() {
  return (
    <>
      <section
        id="parent-hero"
        className="relative isolate overflow-hidden bg-[#FBF8F1]"
      >
        <div
          aria-hidden="true"
          className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-[#F3C844] opacity-30 sm:h-56 sm:w-56"
        />
        <div
          aria-hidden="true"
          className="absolute -right-14 top-8 h-36 w-36 rounded-full bg-[#F3C844] opacity-30 sm:h-52 sm:w-52"
        />
        <div className="relative mx-auto grid min-h-[calc(100svh-3.5rem)] max-w-6xl items-start gap-10 px-5 pt-6 pb-12 sm:pt-8 md:grid-cols-2 md:items-center md:px-8 md:py-12">
          <div className="relative z-10">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              DESIGNED FOR PARENTS
            </p>
            <h1
              className="mb-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Stay Connected to Your Child&apos;s School Life.
            </h1>
            <p className="mb-6 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Stay informed about your child&apos;s educational journey with
              8am. Access important school updates, stay aware of daily
              activities, and enjoy a more convenient connection with your
              child&apos;s school.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#parent-experience"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
              >
                Explore Parent Experience
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="#parent-cta"
                className="inline-flex items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-6 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
              >
                Get Started
              </Link>
            </div>
            <p className="mt-5 text-xs font-medium tracking-wide text-[#746A55]">
              Your Child&apos;s School Life, Closer Than Ever.
            </p>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[32rem] overflow-hidden rounded-3xl border border-white/80 bg-white shadow-[0_24px_70px_rgba(34,34,34,0.12)]">
            <Image
              src="/media/alerts.webp"
              alt="Parent using a smartphone to receive a school arrival update"
              width={1024}
              height={682}
              priority
              sizes="(max-width: 768px) 90vw, 45vw"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section
        id="parent-experience"
        className="scroll-mt-14 bg-white py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              THE PARENT EXPERIENCE
            </p>
            <h2
              className="mb-5 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Be a Part of Every Important Moment.
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Being involved in your child&apos;s education means staying aware
              of more than just academic results. Parents need timely
              information about school activities, important announcements,
              attendance, and everyday updates.
            </p>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              8am creates a convenient digital experience that helps parents
              stay connected with their child&apos;s school journey.
            </p>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-3 md:mt-14 md:gap-12">
            {PARENT_HIGHLIGHTS.map(({ Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#E8E2D3] bg-[#FBF8F1] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D8D1C4] bg-white text-[#927000]">
                    <Icon
                      aria-hidden="true"
                      className="h-6 w-6"
                      strokeWidth={1.6}
                    />
                  </span>
                  <h3 className="flex-1 font-serif text-base font-bold text-[#222222] sm:text-lg">
                    {title}
                  </h3>
                </div>
                <p className="pt-4 text-sm leading-relaxed text-[#57534E]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="parent-information"
        className="scroll-mt-14 bg-[#FBF8F1] py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              EVERYTHING WITHIN REACH
            </p>
            <h2
              className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Important Information, Whenever You Need It.
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              Access your child&apos;s school-related information through a
              convenient digital experience.
            </p>
          </div>

          <h3
            className="mb-5 text-center font-serif text-xl font-bold text-[#222222] sm:text-2xl md:mb-7"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Key Areas
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PARENT_INFO_AREAS.map(({ Icon, ...area }) => (
              <article
                key={area.title}
                className="rounded-2xl border border-[#E8E2D3] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FBF3D5] text-[#927000]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h4 className="font-serif text-base font-bold leading-snug text-[#222222]">
                    {area.title}
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-[#57534E]">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="parent-journey"
        className="scroll-mt-14 bg-white py-14 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:gap-14 md:px-8">
          <div className="group relative mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-[#FBF8F1]">
            <Image
              src="/media/parent.webp"
              alt="Parent and child sharing a moment together"
              width={273}
              height={408}
              sizes="(max-width: 768px) 90vw, 40vw"
              className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div>
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              BE PART OF THEIR JOURNEY
            </p>
            <div>
              <h2
                className="mb-5 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Every Update Helps You Stay Involved.
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-[#57534E] sm:text-base">
                Your child&apos;s school journey includes everyday
                achievements, learning activities, and important milestones.
                Staying informed helps you remain involved and aware of their
                progress.
              </p>
              <ul className="space-y-4">
                {PARENT_JOURNEY_HIGHLIGHTS.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#57534E]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F3C844] text-[#222222]">
                      <Check aria-hidden="true" className="h-3 w-3" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
              <p className="mt-7 font-serif text-base italic leading-relaxed text-[#746A55]">
                Because every step in your child&apos;s learning journey
                matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="parent-communication"
        className="scroll-mt-14 bg-[#FBF8F1] py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              COMMUNICATION MADE EASIER
            </p>
            <h2
              className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Stay in Touch Without Missing Important Updates.
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              Keep communication with your child&apos;s school accessible and
              convenient. Receive relevant information, important reminders,
              and updates through the 8am digital experience.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {PARENT_COMMUNICATION.map(({ Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#E2D9C6] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F3C844] text-[#222222]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="font-serif text-base font-bold leading-snug text-[#222222]">
                    {title}
                  </h3>
                </div>
                <p className="mt-4 pl-[3.75rem] text-sm leading-relaxed text-[#57534E]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="parent-benefits"
        className="scroll-mt-14 bg-white py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              MADE FOR YOUR CONVENIENCE
            </p>
            <h2
              className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Less Searching. More Knowing.
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              School-related information should be easy for parents to access
              and understand. 8am aims to make the parent experience more
              convenient through a simple and accessible digital environment.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PARENT_BENEFITS.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-2xl border border-[#E8E2D3] border-t-4 border-t-[#F3C844] bg-[#FBF8F1] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
              >
                <h3 className="mb-2 font-serif text-sm font-bold text-[#222222]">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#57534E]">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="parent-cta"
        className="scroll-mt-14 bg-white py-8 md:py-12"
      >
        <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-[#FBF8F1] px-5 py-14 text-center sm:px-8 md:py-20">
          <div
            aria-hidden="true"
            className="absolute -left-12 -top-14 h-36 w-36 rounded-full bg-[#F3C844] opacity-35 sm:h-48 sm:w-48"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-16 -right-10 h-40 w-40 rounded-full bg-[#F3C844] opacity-35 sm:h-56 sm:w-56"
          />
          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              STAY CONNECTED WITH 8AM
            </p>
            <h2
              className="mb-5 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Be Closer to Every Step of Your Child&apos;s School Journey.
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Make staying informed about your child&apos;s school life a more
              convenient experience with 8am.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="#parent-information"
                className="inline-flex items-center justify-center rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
              >
                Discover 8am
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-6 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
              >
                Contact Us
              </Link>
            </div>
            <p className="mt-5 text-[10px] font-medium tracking-wide text-[#746A55] sm:text-xs">
              A better connection between home and school starts here.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
