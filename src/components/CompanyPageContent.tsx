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

const principles = [
  "Simplicity",
  "Accessibility",
  "Innovation",
  "Meaningful technology",
];

const values: { title: string; description: string; Icon: LucideIcon }[] = [
  {
    title: "Innovation",
    description:
      "Continuously exploring better ways to use technology to support education.",
    Icon: Lightbulb,
  },
  {
    title: "Simplicity",
    description: "Making digital experiences straightforward and accessible.",
    Icon: Sparkles,
  },
  {
    title: "Reliability",
    description:
      "Building experiences that users can depend on in their everyday activities.",
    Icon: ShieldCheck,
  },
  {
    title: "Collaboration",
    description:
      "Believing that meaningful progress comes from bringing people and ideas together.",
    Icon: UsersRound,
  },
  {
    title: "Growth",
    description:
      "Embracing learning, improvement, and evolving expectations.",
    Icon: Sprout,
  },
  {
    title: "User Focus",
    description:
      "Keeping the needs and experiences of people at the center of our approach.",
    Icon: Heart,
  },
];

const approach = [
  {
    title: "Understand",
    description:
      "Recognize the needs and challenges of educational communities.",
    Icon: Target,
  },
  {
    title: "Create",
    description:
      "Develop practical digital experiences with purpose and simplicity.",
    Icon: Sparkles,
  },
  {
    title: "Evolve",
    description:
      "Keep improving as technology and educational expectations change.",
    Icon: RefreshCw,
  },
];

export default function CompanyPageContent() {
  return (
    <>
      <section
        id="about-hero"
        className="relative isolate overflow-hidden bg-[#FBF8F1]"
      >
        <div
          aria-hidden="true"
          className="absolute -left-20 top-16 h-56 w-56 rounded-full bg-[#F3C844]/20 blur-3xl"
        />
        <div className="relative mx-auto grid min-h-[calc(100svh-3.5rem)] max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-[0.92fr_1.08fr] md:px-8 md:py-16">
          <div className="relative z-10">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              ABOUT 8AM
            </p>
            <h1 className="mb-5 max-w-xl font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl md:text-6xl">
              Technology with a Purpose.{" "}
              <span className="headline-italic">Education with a Vision.</span>
            </h1>
            <p className="mb-7 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              We believe technology can make a meaningful difference in
              education. 8am is built around the idea of creating better
              digital experiences for schools, families, and educational
              communities.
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
              <Image
                src="/media/hero-3d-campus.jpg"
                alt="Illustrated school campus connected with digital education tools"
                width={720}
                height={480}
                priority
                sizes="(max-width: 768px) 90vw, 48vw"
                className="h-auto w-full rounded-[1.25rem] object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />
              <div className="absolute bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000]">
                  <UsersRound aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold text-[#222222]">
                    One connected community
                  </span>
                  <span className="block text-[10px] text-[#746A55]">
                    Schools · Families · Education
                  </span>
                </span>
              </div>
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
              The Idea Behind 8am.
            </h2>
            <div className="mt-7 h-px w-20 bg-[#E0B100]" />
          </div>
          <div className="space-y-5 text-sm leading-[1.9] text-[#57534E] sm:text-base">
            <p>
              Education is constantly evolving, and technology is becoming an
              important part of that journey. We recognized the need for a
              more connected digital experience within educational
              environments.
            </p>
            <p>
              8am was created with the goal of bringing technology and
              education closer together. Our focus is on making digital
              experiences more practical, accessible, and meaningful for the
              people who contribute to education every day.
            </p>
            <div className="mt-8 border-l-2 border-[#E0B100] bg-[#FBF8F1] px-5 py-4 text-[#222222] sm:px-7">
              <p className="font-serif text-xl leading-snug sm:text-2xl">
                Better digital experiences begin with understanding the people
                they are made for.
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
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10"
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1fr_0.8fr] md:items-center md:gap-20 md:px-8">
          <div>
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
              OUR MISSION
            </p>
            <h2 className="max-w-xl font-serif text-3xl font-bold leading-tight sm:text-4xl">
              Making Digital Education More Accessible.
            </h2>
          </div>
          <div>
            <p className="text-sm leading-relaxed text-white/80 sm:text-base">
              Our mission is to simplify the way educational communities
              experience technology by creating practical digital solutions
              that support the changing needs of modern education.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
              We aim to make technology easier to adopt, more convenient to
              use, and meaningful in everyday educational environments.
            </p>
          </div>
          <div className="md:col-span-2">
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
      </section>

      <section
        id="our-vision"
        className="overflow-hidden bg-[#FFF4D6] py-16 md:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-16 md:px-8">
          <div>
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              OUR VISION
            </p>
            <h2 className="mb-5 max-w-lg font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              Inspiring a Smarter Educational Future.
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              We envision a future where every educational institution can
              embrace technology confidently and create a more connected
              experience for its community.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Our vision is to contribute to an educational ecosystem where
              digital innovation supports better experiences, stronger
              connections, and continuous growth.
            </p>
          </div>
          <div className="relative grid gap-3 sm:grid-cols-3">
            <div
              aria-hidden="true"
              className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-[#D9BF6E] sm:block"
            />
            {[
              { title: "Confident", text: "Embrace technology", Icon: Compass },
              { title: "Connected", text: "Strengthen community", Icon: UsersRound },
              { title: "Growing", text: "Keep moving forward", Icon: Sprout },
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
                The Values Behind Everything We Do.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#57534E]">
              The principles that shape how we think, build, and grow alongside
              educational communities.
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
        className="overflow-hidden bg-[#F3F0E8] py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              HOW WE THINK
            </p>
            <h2 className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              Technology Should Solve Real Challenges.
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              We believe successful technology begins with understanding
              people and their everyday requirements.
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
        className="relative isolate overflow-hidden bg-[#222222] py-16 text-white md:py-24"
      >
        <div
          aria-hidden="true"
          className="absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-[#E0B100]/10 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-[0.7fr_1.3fr] md:items-center md:gap-16 md:px-8">
          <div>
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
              OUR COMMITMENT
            </p>
            <h2 className="max-w-sm font-serif text-3xl font-bold leading-tight sm:text-4xl">
              Growing Alongside the Future of Education.
            </h2>
          </div>
          <div className="border-l border-white/20 pl-6 sm:pl-9">
            <p className="text-sm leading-[1.9] text-white/75 sm:text-base">
              We are committed to continuously improving the digital
              experiences we create. By keeping innovation, usability, and
              educational needs at the center of our thinking, we aim to make a
              positive contribution to the evolving education landscape.
            </p>
            <p className="mt-6 font-serif text-xl leading-snug text-white sm:text-2xl">
              At 8am, we see technology not just as a tool, but as an
              opportunity to make education better connected.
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
          className="absolute -right-16 -top-32 h-80 w-80 rounded-full border border-white/10 sm:h-[28rem] sm:w-[28rem]"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
            BE PART OF OUR JOURNEY
          </p>
          <h2 className="mx-auto mb-5 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Let&apos;s Shape the Future of Education Together.
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Discover the 8am platform and join us in moving towards a more
            connected digital educational experience.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/features"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#F3C844] px-6 py-3.5 text-sm font-semibold text-[#222222] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore Our Platform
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
