import {
  ArrowRight,
  GraduationCap,
  Network,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const INTRODUCTION_HIGHLIGHTS = [
  {
    Icon: Network,
    title: "One Connected Environment",
    description: "A unified digital experience for the school community.",
  },
  {
    Icon: GraduationCap,
    title: "Designed for Education",
    description: "Built around the needs of modern educational institutions.",
  },
  {
    Icon: Sparkles,
    title: "Technology with Purpose",
    description:
      "Making everyday educational experiences simpler and more accessible.",
  },
];

const EXPERIENCE_HIGHLIGHTS = [
  {
    title: "Organized Information",
    description:
      "Keep important school information structured and accessible in one digital environment.",
  },
  {
    title: "Simplified Processes",
    description:
      "Make everyday school-related activities easier to coordinate through a streamlined platform.",
  },
  {
    title: "Better Accessibility",
    description:
      "Access the platform through a convenient digital experience whenever information is needed.",
  },
];

const WHY_8AM_HIGHLIGHTS = [
  {
    title: "Education-Focused Approach",
    description:
      "Designed with the everyday needs of educational institutions in mind.",
  },
  {
    title: "Simple User Experience",
    description:
      "An intuitive experience that makes technology easier for different users.",
  },
  {
    title: "Future-Ready Thinking",
    description:
      "A platform built around the growing role of technology in education.",
  },
  {
    title: "Continuous Improvement",
    description:
      "A commitment to evolving with the changing expectations of schools and families.",
  },
];

export default function IntroductionSection() {
  return (
    <section
      id="what-is-8am"
      className="scroll-mt-14 bg-white pt-12 pb-6 md:pt-20 md:pb-10"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
            INTRODUCING 8AM
          </p>
          <h2
            className="mb-5 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Bringing Every School Community Closer Together.
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            8am is designed to create a more connected educational environment
            by bringing schools and families together through technology. It
            offers a unified digital experience that helps educational
            institutions move beyond traditional ways of managing everyday
            activities.
          </p>
          <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
            With a focus on simplicity, accessibility, and connectivity, 8am
            aims to make the school experience more organized for everyone
            involved.
          </p>
        </div>
        <div
          className="mt-10 grid gap-4 md:mt-14 md:gap-12"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}
        >
          {INTRODUCTION_HIGHLIGHTS.map(({ Icon, ...highlight }, index) => (
            <article
              key={highlight.title}
              className={`mx-auto w-full max-w-xs text-center ${
                index === 2 ? "col-span-full md:col-span-1" : ""
              }`}
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#D8D1C4] text-[#222222] sm:h-20 sm:w-20">
                <Icon
                  aria-hidden="true"
                  className="h-7 w-7 sm:h-8 sm:w-8"
                  strokeWidth={1.4}
                />
              </div>
              <h3
                className="mb-2 font-serif text-sm font-bold text-[#222222] md:text-lg"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                {highlight.title}
              </h3>
              <p className="text-left text-[11px] leading-relaxed text-[#706A60] sm:text-sm">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Why8amSection() {
  return (
    <section
      id="why-8am"
      className="scroll-mt-14 bg-[#FBF8F1] py-14 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
            WHY 8AM
          </p>
          <h2
            className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Designed Around the Needs of Modern Education.
          </h2>
          <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
            Every school has its own challenges. 8am brings a thoughtful,
            technology-driven approach to help educational institutions adapt
            to changing needs and create a better experience for their
            communities.
          </p>
          <h3
            className="mt-8 font-serif text-xl font-bold text-[#222222] sm:text-2xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            What Makes 8am Different?
          </h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {WHY_8AM_HIGHLIGHTS.map((highlight, index) => (
            <article
              key={highlight.title}
              className={`rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6 ${
                index === 1
                  ? "border-[#D6C16D] bg-[#F3C844]"
                  : "border-[#E8E2D3] bg-white"
              }`}
            >
              <h4 className="font-serif text-base font-bold leading-snug text-[#222222] sm:text-lg">
                {highlight.title}
              </h4>
              <p className="pt-4 text-sm leading-relaxed text-[#57534E]">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="8am-experience"
      className="relative isolate scroll-mt-14 overflow-hidden bg-[#222222] py-14 text-white md:py-20"
    >
      <div
        aria-hidden="true"
        className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#F3C844] opacity-10 md:h-96 md:w-96"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-[#F3C844] opacity-10 md:h-96 md:w-96"
      />
      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div className="max-w-xl">
          <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
            THE 8AM EXPERIENCE
          </p>
          <h2
            className="mb-5 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            One Platform. A More Organized School Environment.
          </h2>
          <p className="text-sm leading-relaxed text-white/75 sm:text-base">
            From the beginning of the school day to its closing hours, 8am
            provides a digital space to keep school activities organized and
            information accessible.
          </p>
          <Link
            href="#platform-highlights"
            className="mt-7 inline-flex w-fit items-center gap-2 rounded-lg bg-[#F3C844] px-5 py-3 text-sm font-semibold text-[#222222] transition-all hover:-translate-y-0.5 hover:bg-[#F7D66B]"
          >
            Explore the 8am Platform
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div
          id="platform-highlights"
          className="scroll-mt-20 space-y-3 rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-6"
        >
          <p className="mb-4 px-2 text-xs font-semibold tracking-wide text-[#F3C844]">
            Explore the platform
          </p>
          {EXPERIENCE_HIGHLIGHTS.map((highlight) => (
            <article
              key={highlight.title}
              className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition-all duration-300 hover:translate-x-1 hover:bg-white/[0.1] sm:p-5"
            >
              <h3 className="font-serif text-base font-bold text-white sm:text-lg">
                {highlight.title}
              </h3>
              <p className="pt-3 text-sm leading-relaxed text-white/70">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>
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
      className="scroll-mt-14 bg-white py-12 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative mx-auto aspect-[1.1/1] w-full max-w-[34rem]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#F3C844]"
            style={frameShape}
          />
          <div
            aria-hidden="true"
            className="absolute inset-[14px] bg-white"
            style={frameShape}
          />
          <div
            aria-hidden="true"
            className="absolute inset-[26px] bg-[#F3C844]"
            style={frameShape}
          />
          <figure
            className="absolute left-[3%] top-[20%] h-[60%] w-[68%] overflow-hidden"
            style={{
              clipPath:
                "polygon(0 50%, 25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%)",
            }}
          >
            <Image
              src="/media/institutional-campus.webp"
              alt="A school campus and its buses"
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover object-center"
            />
          </figure>
        </div>

        <div className="max-w-xl">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
            OUR VISION
          </p>
          <h2
            className="mb-5 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Shaping the Future of Digital Education.
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            We envision an educational environment where technology makes
            everyday school experiences simpler, more accessible, and more
            connected.
          </p>
          <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
            At 8am, our goal is to support the digital transformation of
            education by creating meaningful connections between institutions,
            families, and the people who make learning possible.
          </p>
          <div className="mt-6 border-l-4 border-[#F3C844] bg-[#FBF8F1] px-5 py-4">
            <p className="mb-2 text-[10px] font-semibold tracking-[0.16em] text-[#927000] sm:text-xs">
              VISION STATEMENT
            </p>
            <p className="font-serif text-base italic leading-relaxed text-[#222222] sm:text-lg">
              Making technology a meaningful part of every school&apos;s journey
              towards a smarter future.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GetStartedSection() {
  return (
    <section
      id="get-started"
      className="relative isolate scroll-mt-14 overflow-hidden bg-[#222222] py-14 text-white md:py-20"
    >
      <div
        aria-hidden="true"
        className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-10 sm:h-72 sm:w-72"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#F3C844] opacity-10 sm:h-80 sm:w-80"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:gap-14">
        <div>
          <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
            GET STARTED WITH 8AM
          </p>
          <h2
            className="mb-5 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Let&apos;s Build a Smarter Future for Your School.
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Take the next step towards a more connected digital school
            environment. Discover what 8am can bring to your institution.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/demo"
              className="inline-flex items-center justify-center rounded-lg bg-[#F3C844] px-6 py-3 text-sm font-semibold text-[#222222] transition-all hover:-translate-y-0.5 hover:bg-[#F7D66B]"
            >
              Book a Demo
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-white/50 px-6 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
          <p className="mt-5 text-xs font-medium tracking-wide text-white/70 sm:text-sm">
            Your school&apos;s digital journey starts here.
          </p>
        </div>

        <div className="group relative mx-auto w-full max-w-[34rem] overflow-hidden rounded-3xl border border-white/20 bg-white p-3 shadow-[0_24px_70px_rgba(0,0,0,0.25)] sm:p-5">
          <div className="overflow-hidden rounded-2xl">
            <Image
              src="/media/hero-3d-campus.jpg"
              alt="Illustration of a modern school campus"
              width={720}
              height={480}
              sizes="(max-width: 768px) 90vw, 45vw"
              className="h-auto w-full rounded-2xl object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <span className="absolute bottom-7 left-7 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#222222] shadow-lg sm:bottom-9 sm:left-9">
            One connected school experience
          </span>
        </div>
      </div>
    </section>
  );
}
