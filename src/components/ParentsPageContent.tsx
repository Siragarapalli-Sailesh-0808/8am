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
import {
  CtaShine,
  Eyebrow,
  HeroEntrance,
  ScrollReveal,
  SlideLabel,
  StaggerGrid,
  StaggerItem,
  WordReveal,
} from "@/components/MotionPrimitives";
import InstitutionTechIllustration from "@/components/InstitutionTechIllustration";

const PARENT_HIGHLIGHTS = [
  {
    Icon: Bell,
    title: "Institution Updates",
    description: "Get announcements and reminders from the institution.",
  },
  {
    Icon: CalendarCheck,
    title: "Your Child's Progress",
    description: "See learning and attendance updates.",
  },
  {
    Icon: MessageCircle,
    title: "Stay in Touch",
    description: "Get institution notices, reminders, and calendar updates.",
  },
];

const PARENT_INFO_AREAS = [
  {
    Icon: Users,
    title: "Child's Profile",
    description: "View your child's details and institution information.",
  },
  {
    Icon: BookOpen,
    title: "Learning Progress",
    description: "See assignments, assessments, and learning updates.",
  },
  {
    Icon: CalendarCheck,
    title: "Attendance",
    description: "Check attendance and absence updates.",
  },
  {
    Icon: Megaphone,
    title: "Announcements",
    description: "Read institution notices and important updates.",
  },
  {
    Icon: CreditCard,
    title: "Fees and Payments",
    description: "Check payments and any fees still due.",
  },
  {
    Icon: Bus,
    title: "Bus Updates",
    description: "See bus details and transport updates.",
  },
];

const PARENT_JOURNEY_HIGHLIGHTS = [
  "See learning progress.",
  "Check assignments and assessments.",
  "Get attendance updates.",
  "Read institution notices.",
];

const INSTITUTION_DAY_UPDATES = [
  {
    Icon: Bus,
    time: "8:05 AM",
    title: "Bus arrived",
    description: "Your child is at the institution.",
  },
  {
    Icon: CalendarCheck,
    time: "8:12 AM",
    title: "Attendance marked",
    description: "Your child is in class.",
  },
  {
    Icon: Bell,
    time: "10:30 AM",
    title: "Class update",
    description: "A new update from the institution.",
  },
];

function InstitutionDayVisual() {
  return (
    <div
      role="img"
      aria-label="Example updates for bus arrival, attendance, and class news"
      className="relative mx-auto w-full max-w-[30rem] overflow-hidden rounded-[2rem] bg-[#F5F1E8] px-6 py-7 sm:px-9 sm:py-9"
    >
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-[#F3C844]/40"
      />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <Eyebrow className="text-[#927000]">AN INSTITUTION DAY AT A GLANCE</Eyebrow>
          <h3 className="mt-2 font-serif text-2xl font-bold text-[#222222] sm:text-3xl">
            <WordReveal text="See the institution day" trigger="view" delay={0} />
            <br />
            <WordReveal text="as it happens." trigger="view" delay={0.16} />
          </h3>
        </div>
        <span className="mt-1 flex shrink-0 items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1.5 text-[10px] font-semibold text-[#3F3A31]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#70A36B]" />
          TODAY
        </span>
      </div>

      <ol className="relative mt-8 space-y-5">
        {INSTITUTION_DAY_UPDATES.map(({ Icon, time, title, description }, index) => (
          <li key={title} className="relative flex items-start gap-4">
            {index < INSTITUTION_DAY_UPDATES.length - 1 && (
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
    title: "Institution Announcements",
    description: "Get notices and reminders from the institution.",
  },
  {
    Icon: PhoneCall,
    title: "Feedback Calling",
    description: "Receive feedback calls from the institution.",
  },
  {
    Icon: CalendarCheck,
    title: "Institution Calendar",
    description: "Check holidays, examination dates, and important institution events.",
  },
  {
    Icon: Bus,
    title: "Bus Notifications",
    description: "Get updates about your child's bus journey.",
  },
];

const PARENT_BENEFITS = [
  {
    title: "One Place",
    description: "Find institution information in the parent app.",
  },
  {
    title: "Timely Updates",
    description: "Get important messages when they are sent.",
  },
  {
    title: "Easy to Use",
    description: "Find clear information without searching through messages.",
  },
  {
    title: "Stay Involved",
    description: "Keep up with your child's institution life.",
  },
];

export default function ParentsPageContent() {
  return (
    <>
      <section
        id="parent-hero"
        className="relative isolate overflow-hidden bg-[#FBF8F1] home-warm-background"
      >
        <div className="relative mx-auto grid min-h-[33rem] max-w-6xl items-center gap-6 px-5 py-10 sm:min-h-[35rem] md:grid-cols-2 md:px-8 md:py-12">
          <div className="relative z-10 min-w-0">
            <Eyebrow immediate className="mb-4 text-[#927000]">
              FOR PARENTS
            </Eyebrow>
            <h1
              className="mb-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <WordReveal
                text="Stay connected to your child's institution."
                delay={0.1}
              />
            </h1>
            <HeroEntrance delay={0.16}>
              <p className="mb-6 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
                Get notices, attendance, fee details, learning progress, grades,
                and transport updates in one app.
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.22} className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#parent-information"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
              >
                <SlideLabel text="Explore Parent Features" />
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="#parent-cta"
                className="group inline-flex items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-6 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
              >
                <SlideLabel text="Get Started" />
              </Link>
            </HeroEntrance>
          </div>

          <HeroEntrance delay={0.16} className="relative z-10 mx-auto w-full max-w-[32rem]">
            <InstitutionTechIllustration
              variant="parent-app"
              className="aspect-[3/2] rounded-3xl"
            />
          </HeroEntrance>
        </div>
      </section>

      <section
        id="parent-experience"
        className="page-section-spacing scroll-mt-14 bg-white"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <Eyebrow align="center" className="mb-3 text-[#927000]">
              THE PARENT APP
            </Eyebrow>
            <h2
              className="mb-5 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <WordReveal text="Institution updates, all in one place." trigger="view" delay={0} />
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
              See important institution updates without checking multiple places.
            </p>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              From attendance to learning, 8am makes your child&apos;s institution
              information easy to find.
            </p>
          </ScrollReveal>

          <StaggerGrid className="mt-8 grid gap-6 sm:grid-cols-3 md:mt-10 md:gap-8">
            {PARENT_HIGHLIGHTS.map(({ Icon, title, description }, index) => (
              <StaggerItem
                key={title}
                from={index % 3 === 0 ? "left" : index % 3 === 2 ? "right" : "up"}
              >
                <article className="h-full rounded-xl bg-[#FBF8F1] p-4 text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_24px_rgba(64,59,50,0.08)] sm:p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F3C844] text-[#222222]">
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5"
                        strokeWidth={1.6}
                      />
                    </span>
                    <h3 className="flex-1 font-serif text-base font-bold text-[#222222] sm:text-lg">
                      <WordReveal text={title} trigger="view" delay={0} />
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
                    {description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section
        id="parent-information"
        className="page-section-spacing scroll-mt-14 bg-[#FBF8F1] home-warm-background"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ScrollReveal className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <Eyebrow align="center" className="mb-3 text-[#927000]">
              IN THE PARENT APP
            </Eyebrow>
            <h2
              className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <WordReveal text="Find what you need quickly." trigger="view" delay={0} />
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              See key information about your child and their institution.
            </p>
          </ScrollReveal>

          <h3
            className="mb-5 text-center font-serif text-xl font-bold text-[#222222] sm:text-2xl md:mb-7"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <WordReveal text="Institution Information" trigger="view" delay={0} />
          </h3>
          <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PARENT_INFO_AREAS.map(({ Icon, ...area }, index) => (
              <StaggerItem
                key={area.title}
                from={index % 3 === 0 ? "left" : index % 3 === 2 ? "right" : "up"}
              >
                <article className="flex items-start gap-4 border-b border-[#E8E2D3] py-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#927000]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-serif text-base font-bold leading-snug text-[#222222]">
                      <WordReveal text={area.title} trigger="view" delay={0} />
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                      {area.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section
        id="parent-journey"
        className="page-section-spacing scroll-mt-14 bg-white"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 md:grid-cols-2 md:gap-10 md:px-8">
          <ScrollReveal>
            <InstitutionDayVisual />
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <Eyebrow className="mb-3 text-[#927000]">
              AN INSTITUTION DAY AT A GLANCE
            </Eyebrow>
            <div>
              <h2
                className="mb-5 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                <WordReveal text="Know what happens during the institution day." trigger="view" delay={0} />
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-[#57534E] sm:text-base">
                Follow bus arrival, attendance, class updates, and learning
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
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section
        id="parent-communication"
        className="page-section-spacing scroll-mt-14 bg-[#FBF8F1] home-warm-background"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ScrollReveal className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <Eyebrow align="center" className="mb-3 text-[#927000]">
              STAY IN TOUCH
            </Eyebrow>
            <h2
              className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <WordReveal text="Get updates and contact your institution." trigger="view" delay={0} />
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              Read institution notices, receive reminders, and check important
              institution dates.
            </p>
          </ScrollReveal>
          <StaggerGrid className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            {PARENT_COMMUNICATION.map(({ Icon, title, description }, index) => (
              <StaggerItem
                key={title}
                from={index % 2 === 0 ? "left" : "right"}
              >
                <article className="flex items-start gap-4 border-l-2 border-[#F3C844] py-3 pl-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#927000]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-base font-bold leading-snug text-[#222222]">
                      <WordReveal text={title} trigger="view" delay={0} />
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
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
        id="parent-benefits"
        className="page-section-spacing scroll-mt-14 bg-white"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ScrollReveal className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <Eyebrow align="center" className="mb-3 text-[#927000]">
              WHY PARENTS USE 8AM
            </Eyebrow>
            <h2
              className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <WordReveal text="Stay informed with less effort." trigger="view" delay={0} />
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              Find institution information in one place and follow updates as they
              come in.
            </p>
          </ScrollReveal>
          <StaggerGrid className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {PARENT_BENEFITS.map((benefit, index) => (
              <StaggerItem
                key={benefit.title}
                from={index % 2 === 0 ? "left" : "right"}
                className="min-w-0"
              >
                <article>
                  <Eyebrow className="mb-3 text-xs text-[#927000]">
                    {String(index + 1).padStart(2, "0")}
                  </Eyebrow>
                  <div className="border-t border-[#D8D1C4] pt-4">
                    <h3 className="mb-2 font-serif text-base font-bold text-[#222222]">
                      <WordReveal text={benefit.title} trigger="view" delay={0} />
                    </h3>
                    <p className="text-sm leading-relaxed text-[#57534E]">
                      {benefit.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section
        id="parent-cta"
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
        <div className="relative z-10 mx-auto max-w-6xl px-5 text-center md:px-8">
          <ScrollReveal className="mx-auto max-w-3xl">
            <Eyebrow align="center" className="mb-4 text-[#F3C844]">
              GET STARTED
            </Eyebrow>
            <h2
              className="mb-5 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <WordReveal text="Keep up with your child's institution life." trigger="view" delay={0} />
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              Ask us how the 8am parent app works at your institution.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="#parent-information"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-[#F3C844] px-6 py-3 text-sm font-semibold text-[#222222] transition-colors hover:bg-[#F7D66B]"
              >
                <CtaShine />
                <SlideLabel text="See Parent Features" />
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center rounded-lg border border-white/50 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <SlideLabel text="Contact Us" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
