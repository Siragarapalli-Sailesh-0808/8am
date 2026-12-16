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
import Link from "next/link";
import SchoolTechIllustration from "@/components/SchoolTechIllustration";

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

const SCHOOL_DAY_UPDATES = [
  {
    Icon: Bus,
    time: "8:05 AM",
    title: "Bus arrived at school",
    description: "Your child is safely on campus.",
  },
  {
    Icon: CalendarCheck,
    time: "8:12 AM",
    title: "Attendance updated",
    description: "Checked in and ready for class.",
  },
  {
    Icon: Bell,
    time: "10:30 AM",
    title: "A classroom moment",
    description: "A new update from the school.",
  },
];

function SchoolDayVisual() {
  return (
    <div
      role="img"
      aria-label="A visual timeline of school bus arrival, attendance, and classroom updates"
      className="relative mx-auto w-full max-w-[30rem] overflow-hidden rounded-[2rem] bg-[#F5F1E8] px-6 py-7 sm:px-9 sm:py-9"
    >
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-[#F3C844]/40"
      />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#927000]">
            A SCHOOL DAY, IN SYNC
          </p>
          <h3 className="mt-2 font-serif text-2xl font-bold text-[#222222] sm:text-3xl">
            The little updates
            <br />
            that matter.
          </h3>
        </div>
        <span className="mt-1 flex shrink-0 items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1.5 text-[10px] font-semibold text-[#3F3A31]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#70A36B]" />
          TODAY
        </span>
      </div>

      <ol className="relative mt-8 space-y-5">
        {SCHOOL_DAY_UPDATES.map(({ Icon, time, title, description }, index) => (
          <li key={title} className="relative flex items-start gap-4">
            {index < SCHOOL_DAY_UPDATES.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-[17px] top-10 h-[calc(100%+1.25rem)] w-px bg-[#D8D1C4]"
              />
            )}
            <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#927000]">
              <Icon aria-hidden="true" className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1 border-b border-[#D8D1C4]/70 pb-4">
              <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="text-sm font-semibold text-[#222222]">
                  {title}
                </span>
                <span className="text-[10px] font-medium text-[#927000]">
                  {time}
                </span>
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-[#746A55]">
                {description}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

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

          <div className="relative z-10 mx-auto w-full max-w-[32rem]">
            <SchoolTechIllustration
              variant="parent-app"
              className="aspect-[3/2] rounded-3xl"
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
                className="rounded-2xl bg-[#FBF8F1] p-5 text-left sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F3C844] text-[#222222]">
                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5"
                      strokeWidth={1.6}
                    />
                  </span>
                  <h3 className="flex-1 font-serif text-base font-bold text-[#222222] sm:text-lg">
                    {title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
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
                className="flex items-start gap-4 border-b border-[#E8E2D3] py-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#927000]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="font-serif text-base font-bold leading-snug text-[#222222]">
                    {area.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {area.description}
                  </p>
                </div>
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
          <SchoolDayVisual />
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
          <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            {PARENT_COMMUNICATION.map(({ Icon, title, description }) => (
              <article
                key={title}
                className="flex items-start gap-4 border-l-2 border-[#F3C844] py-3 pl-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#927000]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-serif text-base font-bold leading-snug text-[#222222]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="parent-benefits"
        className="scroll-mt-14 bg-[#151515] py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
              MADE FOR YOUR CONVENIENCE
            </p>
            <h2
              className="mb-4 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Less Searching. More Knowing.
            </h2>
            <p className="text-sm leading-relaxed text-white/70 sm:text-base">
              School-related information should be easy for parents to access
              and understand. 8am aims to make the parent experience more
              convenient through a simple and accessible digital environment.
            </p>
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {PARENT_BENEFITS.map((benefit, index) => (
              <article
                key={benefit.title}
                className="border-t border-white/20 pt-5"
              >
                <p className="mb-3 text-xs font-bold tracking-[0.18em] text-[#F3C844]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mb-2 font-serif text-base font-bold text-white">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/70">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="parent-cta"
        className="relative isolate scroll-mt-14 overflow-hidden bg-[#FBF8F1] py-14 md:py-20"
      >
        <div
          aria-hidden="true"
          className="absolute -left-12 -top-14 h-36 w-36 rounded-full bg-[#F3C844] opacity-35 sm:h-48 sm:w-48"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-16 -right-10 h-40 w-40 rounded-full bg-[#F3C844] opacity-35 sm:h-56 sm:w-56"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-5 text-center sm:px-8">
          <div className="mx-auto max-w-3xl">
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
