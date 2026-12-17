import {
  ArrowRight,
  Building2,
  ClipboardList,
  GraduationCap,
  Users,
} from "lucide-react";
import Link from "next/link";
import FeatureGroupsSection from "@/components/FeatureGroupsSection";
import SchoolTechIllustration from "@/components/SchoolTechIllustration";

const SCHOOL_FEATURES = [
  {
    title: "School Setup",
    description: "Manage schools, branches, teams, and access.",
  },
  {
    title: "Student Records",
    description: "Keep admissions and student records together.",
  },
  {
    title: "Parent Updates",
    description: "Share school news and bus updates with parents.",
  },
  {
    title: "Fees & Transport",
    description: "Manage payments, buses, and routes.",
  },
  {
    title: "AI-Powered Calling",
    description: "Call parents about absences, reminders, and complaints.",
  },
];

const SCHOOL_ROLES = [
  {
    Icon: Building2,
    title: "School Owners",
    description: "Oversee schools, branches, and key activity.",
  },
  {
    Icon: GraduationCap,
    title: "Principals",
    description: "Keep track of school activity and teams.",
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

export default function SchoolsPageContent() {
  return (
    <>
      <section
        id="school-hero"
        className="relative isolate overflow-hidden bg-[#FBF8F1] home-warm-background"
      >
        <div className="relative mx-auto grid min-h-[calc(100svh-3.5rem)] max-w-6xl items-center gap-10 px-5 pt-6 pb-12 sm:pt-8 md:grid-cols-2 md:px-8 md:pt-10 md:pb-16">
          <div className="relative z-10">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              FOR SCHOOLS
            </p>
            <h1
              className="mb-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              A simpler way to manage your school.
            </h1>
            <p className="mb-6 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Manage students, staff, fees, transport, and parent updates in
              one place.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#understanding-schools"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
              >
                Explore School Features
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
              Less admin. More clarity.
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

      <FeatureGroupsSection
        sectionId="understanding-schools"
        eyebrow="SCHOOL MANAGEMENT"
        heading="Your key school tasks, all in one place."
        descriptions={[
          "Manage the people, information, and daily work of your school.",
          "School setup, student records, parent updates, fees, transport, and AI calls work together in one platform.",
        ]}
        items={SCHOOL_FEATURES.map((feature, index) => ({
          id: `school-feature-${index + 1}`,
          ...feature,
        }))}
        anchorGroups={[]}
        centerTitle="5 FEATURES"
        centerSubtitle="FOR SCHOOLS"
        tags={["Simple", "Connected", "AI-powered"]}
        diagramOnLeft
        linkGroups={false}
      />

      <section
        id="school-roles"
        className="scroll-mt-14 bg-[#FBF8F1] py-12 md:py-16 home-warm-background"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              SCHOOL TEAM ACCESS
            </p>
            <h2
              className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              A role for everyone on your team.
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
              Give owners, principals, administrators, teachers, and staff
              access to the tools they need.
            </p>
          </div>

          <div className="relative grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-[57px] hidden h-px bg-[#D8C78D] lg:block"
            />
            {SCHOOL_ROLES.map(({ Icon, ...role }) => (
              <article
                key={role.title}
                className="relative flex flex-col items-center text-center"
              >
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E2D3] bg-white text-[#927000]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span
                  aria-hidden="true"
                  className="relative z-10 mt-3 hidden h-3 w-3 rounded-full border-2 border-[#FBF8F1] bg-[#F3C844] lg:block"
                />
                <div className="mt-4">
                  <h4 className="mb-2 font-serif text-base font-bold leading-snug text-[#222222]">
                    {role.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#57534E]">
                    {role.description}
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
          className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-10 sm:h-72 sm:w-72"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#F3C844] opacity-10 sm:h-80 sm:w-80"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1.05fr_0.95fr] md:px-8">
          <div>
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
              GET STARTED
            </p>
            <h2
              className="mb-5 font-serif text-3xl font-bold leading-tight sm:text-4xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              See how 8am can help your school.
            </h2>
            <p className="mb-6 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Book a demo to explore student records, parent updates, fees, and
              transport tools.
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
                Contact Us
              </Link>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-white/75 sm:text-sm">
              A clearer way to manage everyday school work.
            </p>
          </div>

          <div className="group mx-auto w-full max-w-[34rem] overflow-hidden rounded-3xl bg-[#FBF8F1] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.2)] sm:p-5">
            <SchoolTechIllustration
              variant="parent-app"
              className="aspect-[3/2] rounded-2xl transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
