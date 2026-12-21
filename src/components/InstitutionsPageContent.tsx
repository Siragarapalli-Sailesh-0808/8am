import {
  ArrowRight,
  Building2,
  ClipboardList,
  GraduationCap,
  Users,
} from "lucide-react";
import Link from "next/link";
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

const INSTITUTION_ROLES = [
  {
    Icon: Building2,
    title: "Institution Owners",
    description: "Oversee institutions, branches, and key activity.",
  },
  {
    Icon: GraduationCap,
    title: "Principals",
    description: "Keep track of institution activity and teams.",
  },
  {
    Icon: ClipboardList,
    title: "Administrators",
    description: "Manage records, updates, and daily tasks.",
  },
  {
    Icon: Users,
    title: "Teachers & Staff",
    description: "Find the information you need for your work.",
  },
];

export default function InstitutionsPageContent() {
  return (
    <>
      <section
        id="institution-hero"
        className="relative isolate overflow-hidden bg-[#FBF8F1] home-warm-background"
      >
        <div className="relative mx-auto grid min-h-[33rem] max-w-6xl items-center gap-6 px-5 py-10 sm:min-h-[35rem] md:grid-cols-2 md:px-8 md:py-12">
          <div className="relative z-10 min-w-0">
            <Eyebrow immediate className="mb-4 text-[#927000]">
              FOR INSTITUTIONS
            </Eyebrow>
            <h1
              className="mb-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <WordReveal text="A simpler way to manage your institution." delay={0.1} />
            </h1>
            <HeroEntrance delay={0.16}>
              <p className="mb-6 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
                Bring institution administration, staff, academic planning, and daily
                operations together through one organized platform.
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.22} className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#institution-roles"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
              >
                <SlideLabel text="Explore Institution Teams" />
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/demo"
                className="group inline-flex items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-6 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
              >
                <SlideLabel text="Book a Demo" />
              </Link>
            </HeroEntrance>
            <HeroEntrance delay={0.28}>
              <p className="mt-5 text-xs font-medium tracking-wide text-[#746A55]">
                Less admin. More clarity.
              </p>
            </HeroEntrance>
          </div>

          <HeroEntrance delay={0.16} className="group relative z-10 mx-auto w-full max-w-[32rem] overflow-hidden rounded-3xl border border-white/80 bg-white shadow-[0_24px_70px_rgba(34,34,34,0.12)]">
            <InstitutionTechIllustration
              variant="institution-dashboard"
              className="aspect-[3/2] transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </HeroEntrance>
        </div>
      </section>

      <section
        id="institution-roles"
        className="page-section-spacing scroll-mt-14 bg-white"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ScrollReveal className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
            <Eyebrow align="center" className="mb-3 text-[#927000]">
              INSTITUTION TEAM ACCESS
            </Eyebrow>
            <h2
              className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <WordReveal text="A role for everyone on your team." trigger="view" delay={0} />
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              Give owners, principals, administrators, teachers, and staff
              access to the tools they need.
            </p>
          </ScrollReveal>

          <StaggerGrid className="relative grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            <LineDraw
              delay={0.2}
              className="absolute left-[12.5%] right-[12.5%] top-[57px] hidden h-px bg-[#D8C78D] lg:block"
            />
            {INSTITUTION_ROLES.map(({ Icon, ...role }, index) => (
              <StaggerItem
                key={role.title}
                from={index % 2 === 0 ? "left" : "right"}
              >
                <article className="relative flex flex-col items-center text-center">
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E2D3] bg-[#FBF8F1] text-[#927000]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative z-10 mt-3 hidden h-3 w-3 rounded-full border-2 border-white bg-[#F3C844] lg:block"
                  />
                  <div className="mt-4">
                    <h4 className="mb-2 font-serif text-base font-bold leading-snug text-[#222222]">
                      <WordReveal text={role.title} trigger="view" delay={0} />
                    </h4>
                    <p className="text-sm leading-relaxed text-[#57534E]">
                      {role.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section
        id="institution-final-cta"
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
        <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-5 md:grid-cols-[1.05fr_0.95fr] md:px-8">
          <ScrollReveal>
            <Eyebrow className="mb-4 text-[#F3C844]">GET STARTED</Eyebrow>
            <h2
              className="mb-5 font-serif text-3xl font-bold leading-tight sm:text-4xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <WordReveal text="See how 8am can help your institution." trigger="view" delay={0} />
            </h2>
            <p className="mb-6 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              See how 8am helps institution leaders and staff keep essential
              information and everyday work connected.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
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
            <p className="mt-5 text-xs leading-relaxed text-white/75 sm:text-sm">
              A clearer way to manage everyday institution work.
            </p>
          </ScrollReveal>

          <div className="group mx-auto w-full max-w-[34rem] overflow-hidden rounded-3xl bg-[#FBF8F1] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.2)] sm:p-5">
            <InstitutionTechIllustration
              variant="parent-app"
              className="aspect-[3/2] rounded-2xl transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
