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
import Image from "next/image";
import Link from "next/link";
import SchoolTechIllustration from "@/components/SchoolTechIllustration";

const principles = [
  "Simplicity",
  "Accessibility",
  "Innovation",
  "Useful technology",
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
    description: "Listen to schools and learn what they need.",
    Icon: Target,
  },
  {
    title: "Create",
    description: "Build simple tools to solve real problems.",
    Icon: Sparkles,
  },
  {
    title: "Evolve",
    description: "Improve as school needs change.",
    Icon: RefreshCw,
  },
];

function MissionIllustration() {
  const frameShape = {
    clipPath:
      "polygon(0 50%, 34% 0, 100% 0, 64% 50%, 100% 100%, 34% 100%)",
  };

  return (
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
  );
}

export default function CompanyPageContent() {
  return (
    <>
      <section
        id="about-hero"
        className="relative isolate overflow-hidden bg-[#FBF8F1] home-warm-background"
      >
        <div className="relative mx-auto grid min-h-[calc(100svh-3.5rem)] max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-[0.92fr_1.08fr] md:px-8 md:py-16">
          <div className="relative z-10">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              ABOUT 8AM
            </p>
            <h1 className="mb-5 max-w-xl font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl md:text-6xl">
              Technology for better school experiences.
            </h1>
            <p className="mb-7 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              8am brings useful digital tools to schools, families, and
              education teams.
            </p>
            <Link
              href="#our-story"
              className="group inline-flex items-center gap-3 rounded-full bg-[#222222] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#927000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#927000]"
            >
              Discover Our Story
              <ArrowDown
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-y-1"
              />
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-[36rem]">
            <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-[#F3C844]/35" />
            <div className="group relative overflow-hidden rounded-[1.75rem] border border-white bg-white p-3 shadow-[0_30px_90px_rgba(34,34,34,0.12)]">
              <SchoolTechIllustration
                variant="about"
                className="aspect-[3/2] rounded-[1.25rem] transition-transform duration-700 group-hover:scale-[1.025]"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="our-story"
        className="scroll-mt-16 bg-white py-16 md:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.78fr_1.22fr] md:gap-20 md:px-8">
          <div>
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              WHO WE ARE
            </p>
            <h2 className="max-w-sm font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              Why 8am was created.
            </h2>
            <div className="mt-7 h-px w-20 bg-[#E0B100]" />
          </div>
          <div className="space-y-5 text-sm leading-[1.9] text-[#57534E] sm:text-base">
            <p>
              Schools need clear, connected tools for their everyday work.
            </p>
            <p>
              8am brings useful technology and education together, with tools
              designed around the people who use them.
            </p>
            <div className="mt-8 border-l-2 border-[#E0B100] bg-[#FBF8F1] px-5 py-4 text-[#222222] sm:px-7">
              <p className="font-serif text-xl leading-snug sm:text-2xl">
                Technology should make everyday school work easier.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="our-mission"
        className="relative isolate overflow-hidden bg-[#222222] py-16 text-white md:py-24"
      >
        <div
          aria-hidden="true"
          className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-10 sm:h-72 sm:w-72"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#F3C844] opacity-10 sm:h-80 sm:w-80"
        />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <MissionIllustration />
          <div className="max-w-xl">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
              OUR MISSION
            </p>
            <h2 className="max-w-xl font-serif text-3xl font-bold leading-tight sm:text-4xl">
              Make school technology easier to use.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-white/80 sm:text-base">
              We build practical tools that help schools, families, and
              education teams work together.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
              Our goal is to make useful technology simple to access and use
              every day.
            </p>
            <div className="mt-8">
              <p className="mb-4 text-[10px] font-semibold tracking-[0.18em] text-white/55">
                KEY PRINCIPLES
              </p>
              <ul className="flex flex-wrap gap-2.5">
                {principles.map((principle) => (
                  <li
                    key={principle}
                    className="rounded-full border border-white/20 px-4 py-2 text-xs text-white/90 transition-colors hover:border-[#F3C844] hover:bg-white/10 sm:text-sm"
                  >
                    {principle}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        id="our-vision"
        className="overflow-hidden bg-[#F3F0E8] py-16 md:py-24 home-warm-background"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-16 md:px-8">
          <div>
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              OUR VISION
            </p>
            <h2 className="mb-5 max-w-lg font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              A more connected future for schools.
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              We want every school to use technology with confidence and keep
              its community connected.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Good digital tools can improve school experiences and support
              growth.
            </p>
          </div>
          <div className="relative grid gap-3 sm:grid-cols-3">
            <div
              aria-hidden="true"
              className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-[#D9BF6E] sm:block"
            />
            {[
              { title: "Confident", text: "Use technology with ease", Icon: Compass },
              { title: "Connected", text: "Bring people together", Icon: UsersRound },
              { title: "Growing", text: "Keep improving", Icon: Sprout },
            ].map(({ title, text, Icon }) => (
              <div
                key={title}
                className="group relative rounded-2xl border border-[#E8D99F] bg-white/75 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg sm:px-4 sm:py-7 sm:text-center"
              >
                <span className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000] transition-colors group-hover:bg-[#E0B100] group-hover:text-[#222222] sm:mx-auto">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mb-1 text-base font-semibold text-[#222222]">
                  {title}
                </h3>
                <p className="text-xs text-[#746A55]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="core-values"
        className="bg-white py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
                WHAT GUIDES US
              </p>
              <h2 className="max-w-xl font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
                Values that guide our work.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#57534E]">
              These values shape what we build and how we work.
            </p>
          </div>
          <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="group border-t border-[#E8E2D3] py-6 transition-colors hover:border-[#E0B100] sm:py-7"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBF8F1] text-[#927000] transition-colors group-hover:bg-[#FFF4D6]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-semibold text-[#222222]">
                    {title}
                  </h3>
                </div>
                <p className="pl-[3.25rem] text-sm leading-relaxed text-[#57534E]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="our-approach"
        className="overflow-hidden bg-[#F3F0E8] py-16 md:py-24 home-warm-background"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              HOW WE THINK
            </p>
            <h2 className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              Start with real school needs.
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              We listen to people and understand their daily challenges.
            </p>
          </div>
          <div className="relative grid gap-8 md:grid-cols-3 md:gap-10">
            <div
              aria-hidden="true"
              className="absolute left-[16%] right-[16%] top-8 hidden border-t border-dashed border-[#C8BFA9] md:block"
            />
            {approach.map(({ title, description, Icon }) => (
              <article key={title} className="group relative text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#D8D1C4] bg-[#F3F0E8] text-[#927000] transition-all duration-300 group-hover:scale-110 group-hover:border-[#E0B100] group-hover:bg-[#FFF4D6]">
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
        id="our-commitment"
        className="bg-white py-16 text-[#222222] md:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-[0.7fr_1.3fr] md:items-center md:gap-16 md:px-8">
          <div>
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              OUR COMMITMENT
            </p>
            <h2 className="max-w-sm font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              We keep improving for schools.
            </h2>
          </div>
          <div className="border-l border-[#D8D1C4] pl-6 sm:pl-9">
            <p className="text-sm leading-[1.9] text-[#57534E] sm:text-base">
              We improve our tools based on what schools need and how people
              use them.
            </p>
            <p className="mt-6 font-serif text-xl leading-snug text-[#222222] sm:text-2xl">
              Our goal is to help schools stay connected.
            </p>
          </div>
        </div>
      </section>

      <section
        id="about-cta"
        className="relative isolate overflow-hidden bg-[#222222] py-16 text-white md:py-20"
      >
        <div
          aria-hidden="true"
          className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-10 sm:h-72 sm:w-72"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#F3C844] opacity-10 sm:h-80 sm:w-80"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
            EXPLORE 8AM
          </p>
          <h2 className="mx-auto mb-5 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Let&apos;s make school work more connected.
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            See how 8am helps schools and families stay connected.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/features"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#F3C844] px-6 py-3.5 text-sm font-semibold text-[#222222] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore the Platform
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
