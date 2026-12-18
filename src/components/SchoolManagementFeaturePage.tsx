import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ContactRound,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import FeatureCapabilityPreview from "@/components/FeatureCapabilityPreview";
import SchoolTechIllustration from "@/components/SchoolTechIllustration";

const CAPABILITIES: {
  label: string;
  title: string;
  description: string;
  points: string[];
  Icon: LucideIcon;
  previewTitle: string;
  previewItems: string[];
}[] = [
  {
    label: "CENTRALIZED ADMINISTRATION",
    title: "Manage Multiple Schools from One Platform.",
    description:
      "Handle multiple school branches and administrators through a single centralized system.",
    points: [
      "Manage multiple schools and branches.",
      "Create and manage administrator accounts.",
      "Maintain centralized school information.",
      "Oversee institutional operations.",
    ],
    Icon: Building2,
    previewTitle: "Central administration",
    previewItems: [
      "Schools and branches",
      "Administrator accounts",
      "Institution information",
      "Operational overview",
    ],
  },
  {
    label: "STAFF MANAGEMENT",
    title: "Keep Your Staff Information Organized.",
    description:
      "Manage the people who contribute to your school's everyday activities through organized staff accounts.",
    points: [
      "Create teacher and staff accounts.",
      "Manage administrator accounts.",
      "Maintain staff information.",
      "Keep staff records organized.",
    ],
    Icon: ContactRound,
    previewTitle: "Staff directory",
    previewItems: [
      "Teacher accounts",
      "Staff accounts",
      "Administrator accounts",
      "Organized staff records",
    ],
  },
  {
    label: "USER ACCESS MANAGEMENT",
    title: "The Right Access for Every Role.",
    description:
      "Give users access according to their assigned roles and responsibilities. Maintain a structured approach to platform access.",
    points: [
      "Assign roles to users.",
      "Provide role-based permissions.",
      "Control access to relevant platform areas.",
      "Maintain organized user access.",
    ],
    Icon: ShieldCheck,
    previewTitle: "Roles and permissions",
    previewItems: [
      "School administrators",
      "Teachers and staff",
      "Role-based permissions",
      "Relevant platform access",
    ],
  },
];

export default function SchoolManagementFeaturePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#FBF8F1] home-warm-background">
        <div className="relative mx-auto grid min-h-[calc(100svh-3.5rem)] max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-8 md:px-8 md:py-14">
          <div className="relative z-10">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              SCHOOL MANAGEMENT
            </p>
            <h1 className="max-w-xl font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl lg:text-6xl">
              Manage Your School. Your Way.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Bring your school&apos;s administrative activities into one
              organized digital space. Manage your institution, staff, and user
              access with greater convenience.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#school-management-intro"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
              >
                Explore Features
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-6 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
              >
                Book a Demo
              </Link>
            </div>
            <p className="mt-5 text-xs font-medium tracking-wide text-[#746A55] sm:text-sm">
              Simplifying Administration. Organizing School Operations.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[34rem] pb-6">
            <div
              aria-hidden="true"
              className="absolute -right-4 top-[8%] h-28 w-28 rounded-full bg-[#F3C844]/30 blur-2xl sm:h-40 sm:w-40"
            />
            <div className="relative rounded-[1.4rem] border-[7px] border-[#302D29] bg-[#302D29] p-1 shadow-[0_28px_70px_rgba(34,34,34,0.22)]">
              <SchoolTechIllustration
                variant="school-dashboard"
                className="aspect-[16/10] rounded-[0.8rem]"
              />
            </div>
            <div
              aria-hidden="true"
              className="relative mx-auto h-3 w-[108%] rounded-b-2xl bg-gradient-to-b from-[#D8D8D8] to-[#858585] shadow-md after:absolute after:left-[38%] after:top-0 after:h-1 after:w-[24%] after:rounded-b-lg after:bg-[#A9A9A9]"
            />
            <div className="absolute -left-1 top-[12%] flex items-center gap-2 rounded-xl border border-white bg-white/95 px-3 py-2 shadow-lg sm:-left-5 sm:gap-3 sm:px-4 sm:py-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF4D6] text-[#927000]">
                <Building2 aria-hidden="true" className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[9px] font-semibold text-[#222222] sm:text-[10px]">
                  School branches
                </span>
                <span className="mt-0.5 block text-[8px] text-[#746A55] sm:text-[9px]">
                  In one workspace
                </span>
              </span>
            </div>
            <div className="absolute -right-1 bottom-[13%] flex items-center gap-2 rounded-xl border border-white bg-white/95 px-3 py-2 shadow-lg sm:-right-4 sm:gap-3 sm:px-4 sm:py-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF4D6] text-[#927000]">
                <UsersRound aria-hidden="true" className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[9px] font-semibold text-[#222222] sm:text-[10px]">
                  Staff accounts
                </span>
                <span className="mt-0.5 block text-[8px] text-[#746A55] sm:text-[9px]">
                  Roles and access
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        id="school-management-intro"
        className="scroll-mt-20 bg-white py-14 md:py-20"
      >
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
            SIMPLIFIED ADMINISTRATION
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
            One Place to Manage Your School.
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-[#57534E] sm:text-base">
            Managing a school involves handling different responsibilities and
            administrative activities. 8am provides a centralized environment
            to organize these activities and keep important information
            accessible.
          </p>
        </div>
      </section>

      {CAPABILITIES.map(({ Icon, ...capability }, index) => (
        <section
          key={capability.label}
          id={`school-capability-${index + 1}`}
          className={`scroll-mt-20 py-14 md:py-20 ${
            index % 2 === 0
              ? "home-warm-background bg-[#FBF8F1]"
              : "bg-white"
          }`}
        >
          <div
            className={`mx-auto grid max-w-6xl items-center gap-9 px-5 md:grid-cols-2 md:gap-14 md:px-8 ${
              index % 2 === 1 ? "[&>*:first-child]:md:order-2" : ""
            }`}
          >
            <div>
              <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
                {capability.label}
              </p>
              <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
                {capability.title}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
                {capability.description}
              </p>
              <ul className="mt-6 space-y-3">
                {capability.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#57534E]"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#927000]"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <FeatureCapabilityPreview
              Icon={Icon}
              label={capability.label}
              title={capability.previewTitle}
              items={capability.previewItems}
            />
          </div>
        </section>
      ))}

      <section className="relative isolate overflow-hidden bg-[#222222] py-14 text-white md:py-20">
        <div
          aria-hidden="true"
          className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-10 sm:h-72 sm:w-72"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#F3C844] opacity-10 sm:h-80 sm:w-80"
        />
        <div className="relative mx-auto max-w-3xl px-5 text-center md:px-8">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
            SIMPLIFY SCHOOL ADMINISTRATION
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Bring Your School Administration Together with 8am.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Explore a more organized way to manage your institution, staff, and
            administrative responsibilities.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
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
        </div>
      </section>
    </>
  );
}
