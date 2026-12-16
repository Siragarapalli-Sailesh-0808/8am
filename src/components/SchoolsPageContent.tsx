import {
  ArrowRight,
  Building2,
  ClipboardList,
  GraduationCap,
  Users,
} from "lucide-react";
import Link from "next/link";
import SchoolTechIllustration from "@/components/SchoolTechIllustration";

const SCHOOL_CHALLENGES = [
  {
    title: ["Growing Administrative", "Responsibilities"],
    description: "Managing increasing school activities and information.",
  },
  {
    title: ["Disconnected", "Information"],
    description:
      "Keeping important school-related information organized and accessible.",
  },
  {
    title: ["Coordination Across", "Teams"],
    description:
      "Maintaining better coordination among different people within the institution.",
  },
  {
    title: ["Changing Educational", "Needs"],
    description:
      "Adapting to new expectations and the growing role of technology in education.",
  },
];

const SCHOOL_ADVANTAGES = [
  {
    Icon: Building2,
    title: "Centralized Administration",
    description:
      "Maintain a more organized approach to managing school operations.",
  },
  {
    Icon: Users,
    title: "Improved Coordination",
    description:
      "Support smoother coordination between school management and staff.",
  },
  {
    Icon: ClipboardList,
    title: "Better Information Access",
    description: "Make essential institutional information easier to access.",
  },
  {
    Icon: GraduationCap,
    title: "Organized Academic Operations",
    description:
      "Create a more structured approach to managing academic activities.",
  },
];

const SCHOOL_ROLES = [
  {
    Icon: Building2,
    title: "School Owners & Management",
    description:
      "Maintain an overall view of institutional activities and school operations.",
  },
  {
    Icon: GraduationCap,
    title: "Principals",
    description:
      "Stay informed about school activities and support better institutional coordination.",
  },
  {
    Icon: ClipboardList,
    title: "Administrators",
    description:
      "Handle administrative responsibilities through an organized digital environment.",
  },
  {
    Icon: Users,
    title: "Teachers & Staff",
    description:
      "Access relevant information and stay connected with school activities.",
  },
];

const SCHOOL_JOURNEY_STEPS = [
  {
    title: "Understand Your Needs",
    description:
      "Recognize your institution's requirements and working environment.",
  },
  {
    title: "Introduce the Platform",
    description: "Bring your school into a unified digital environment.",
  },
  {
    title: "Support Adoption",
    description:
      "Help your school community become familiar with the digital experience.",
  },
  {
    title: "Grow with Your Institution",
    description:
      "Continue adapting as your school's requirements evolve.",
  },
];

export default function SchoolsPageContent() {
  return (
    <>
      <section
        id="school-hero"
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
        <div className="relative mx-auto grid min-h-[calc(100svh-3.5rem)] max-w-6xl items-start gap-10 px-5 pt-6 pb-12 sm:pt-8 md:grid-cols-2 md:px-8 md:pt-10 md:pb-16">
          <div className="relative z-10">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              BUILT FOR MODERN SCHOOLS
            </p>
            <h1
              className="mb-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Empower Your School with Smarter Digital Management.
            </h1>
            <p className="mb-6 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Give your institution a more organized way to manage its daily
              operations. 8am provides a connected digital platform designed to
              support school administrators, principals, teachers, and
              management teams.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/features"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
              >
                Explore School Solutions
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-6 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
              >
                Book a Demo
              </Link>
            </div>
            <p className="mt-5 text-xs font-medium tracking-wide text-[#746A55]">
              Simplifying School Management. Strengthening Educational
              Communities.
            </p>
          </div>

          <div className="group relative z-10 mx-auto w-[90%] max-w-[26rem] overflow-hidden rounded-3xl border border-white/80 bg-white shadow-[0_24px_70px_rgba(34,34,34,0.12)]">
            <SchoolTechIllustration
              variant="school-dashboard"
              className="aspect-square transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      <section
        id="understanding-schools"
        className="scroll-mt-14 bg-white py-14 md:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              UNDERSTANDING SCHOOLS
            </p>
            <h2
              className="mb-5 max-w-xl font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Every School Has Unique Needs. We Understand Them.
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              Running a school involves coordinating people, information, and
              everyday responsibilities. As institutions grow, maintaining
              consistency and keeping everything organized can become
              increasingly challenging.
            </p>
            <p className="mt-4 border-l-2 border-[#F3C844] pl-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
              8am is designed with these everyday school requirements in mind,
              offering a digital environment that supports a more structured
              and connected way of working.
            </p>
          </div>

          <div className="lg:pt-2">
            <div className="mb-2 flex items-center justify-between border-b border-[#E8E2D3] pb-4">
              <h3
                className="font-serif text-xl font-bold text-[#222222] sm:text-2xl"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Common Challenges Schools Face
              </h3>
              <span className="ml-3 shrink-0 text-[10px] font-semibold tracking-[0.14em] text-[#927000]">
                04 AREAS
              </span>
            </div>
            <div className="grid sm:grid-cols-2">
              {SCHOOL_CHALLENGES.map((challenge, index) => (
                <article
                  key={challenge.title.join(" ")}
                  className={`border-b border-[#E8E2D3] py-5 sm:py-6 ${
                    index % 2 === 0 ? "sm:pr-6" : "sm:pl-6"
                  }`}
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="font-serif text-2xl leading-none text-[#C3A642]">
                      0{index + 1}
                    </span>
                    <span className="h-px flex-1 bg-[#E8E2D3]" />
                  </div>
                  <h4 className="font-serif text-base font-bold leading-snug text-[#222222] sm:text-lg">
                    {challenge.title.join(" ")}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {challenge.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="school-operations"
        className="scroll-mt-14 bg-[#FBF8F1] py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-8 border-b border-[#E2D9C6] pb-8 md:grid-cols-[1fr_0.85fr] md:items-end md:gap-14 md:pb-10">
            <div>
              <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
                SIMPLIFY YOUR SCHOOL OPERATIONS
              </p>
              <h2
                className="max-w-2xl font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Bring Your School&apos;s Everyday Activities into One Organized
                Space.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Give your school management team a more convenient way to oversee
              institutional activities. With 8am, schools can move towards a
              structured digital environment where essential information and
              operations are easier to manage.
            </p>
          </div>

          <h3
            className="mb-5 mt-7 font-serif text-lg font-bold text-[#222222] sm:mt-9 sm:text-xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Key Advantages
          </h3>
          <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {SCHOOL_ADVANTAGES.map(({ Icon, ...advantage }, index) => (
              <article
                key={advantage.title}
                className={`border-t border-[#E2D9C6] pt-5 ${
                  index > 0 ? "lg:border-l lg:pl-6" : ""
                }`}
              >
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#F3C844]/25 text-[#927000]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h4 className="font-serif text-base font-bold leading-snug text-[#222222] sm:text-lg">
                  {advantage.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  {advantage.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="school-roles"
        className="scroll-mt-14 bg-white py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              ONE PLATFORM, DIFFERENT ROLES
            </p>
            <h2
              className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Designed to Support Everyone Behind a Successful School.
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              Every person in a school contributes to its success. 8am provides
              a digital environment designed to support the different
              responsibilities within an educational institution.
            </p>
          </div>

          <h3
            className="mb-5 text-center font-serif text-xl font-bold text-[#222222] sm:text-2xl md:mb-7"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Who Can Benefit?
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SCHOOL_ROLES.map(({ Icon, ...role }) => (
              <article
                key={role.title}
                className="rounded-2xl border border-[#E8E2D3] bg-[#FBF8F1] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
              >
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#F3C844] text-[#222222]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h4 className="mb-2 font-serif text-base font-bold leading-snug text-[#222222]">
                  {role.title}
                </h4>
                <p className="text-sm leading-relaxed text-[#57534E]">
                  {role.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="school-journey"
        className="scroll-mt-14 bg-[#FBF8F1] py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              YOUR JOURNEY WITH 8AM
            </p>
            <h2
              className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Moving Your School Towards a More Connected Future.
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              Digital transformation is a journey, and every institution has
              its own starting point. 8am aims to make this transition easier
              by providing a platform that can grow alongside your school&apos;s
              needs.
            </p>
          </div>

          <h3
            className="mb-8 text-center font-serif text-xl font-bold text-[#222222] sm:text-2xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Our Approach
          </h3>
          <div className="relative grid gap-7 lg:grid-cols-4 lg:gap-6">
            <div
              aria-hidden="true"
              className="absolute bottom-5 left-5 top-5 w-px bg-[#D8C78D] lg:hidden"
            />
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-5 hidden h-px bg-[#D8C78D] lg:block"
            />
            {SCHOOL_JOURNEY_STEPS.map((step) => (
              <article
                key={step.title}
                className="relative flex items-start gap-4 rounded-2xl bg-white/70 p-4 lg:flex-col lg:items-center lg:gap-4 lg:bg-transparent lg:p-0 lg:text-center"
              >
                <span
                  aria-hidden="true"
                  className="relative z-10 mt-1 h-4 w-4 shrink-0 rounded-full border-4 border-[#FBF8F1] bg-[#F3C844] lg:mt-0"
                />
                <div>
                  <h4 className="font-serif text-base font-bold leading-snug text-[#222222]">
                    {step.title}
                  </h4>
                  <p className="pt-2 text-sm leading-relaxed text-[#57534E]">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="school-final-cta"
        className="relative isolate overflow-hidden bg-[#222222] py-14 text-white md:py-20"
      >
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-15 sm:h-72 sm:w-72"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1.05fr_0.95fr] md:px-8">
          <div>
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
              TAKE THE NEXT STEP
            </p>
            <h2
              className="mb-5 font-serif text-3xl font-bold leading-tight sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Let&apos;s Make Your School Ready for a Smarter Tomorrow.
            </h2>
            <p className="mb-6 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Discover how 8am can support your institution&apos;s digital
              journey. Connect with our team to explore the platform and
              understand how it can fit your school&apos;s requirements.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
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
                Contact Our Team
              </Link>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-white/75 sm:text-sm">
              Your school&apos;s journey towards digital transformation starts
              with a conversation.
            </p>
          </div>

          <div className="group mx-auto w-full max-w-[34rem] overflow-hidden rounded-3xl bg-[#FBF8F1] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.2)] sm:p-5">
            <SchoolTechIllustration
              variant="campus"
              className="aspect-[3/2] rounded-2xl transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
