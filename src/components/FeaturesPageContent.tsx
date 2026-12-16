import {
  ArrowRight,
  AudioLines,
  BookOpenCheck,
  Bus,
  Building2,
  ChartNoAxesCombined,
  ChevronDown,
  ContactRound,
  GraduationCap,
  MapPinned,
  Megaphone,
  MessageSquareWarning,
  PhoneCall,
  Router,
  ShieldCheck,
  UsersRound,
  UserRoundX,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { ReactElement } from "react";
import {
  FEATURE_SECTIONS,
  type FeatureIcon,
  type FeatureLayout,
  type FeatureSection,
  type PlatformFeature,
} from "@/lib/features";
import FeatureGroupsSection from "@/components/FeatureGroupsSection";

const FEATURE_ICONS: Record<FeatureIcon, LucideIcon> = {
  building: Building2,
  shield: ShieldCheck,
  graduation: GraduationCap,
  staff: ContactRound,
  community: UsersRound,
  announcement: Megaphone,
  complaint: MessageSquareWarning,
  reports: ChartNoAxesCombined,
  bus: Bus,
  map: MapPinned,
  card: ContactRound,
  device: Router,
  learning: BookOpenCheck,
  promotion: GraduationCap,
  fees: WalletCards,
  calling: PhoneCall,
  absence: UserRoundX,
  voice: AudioLines,
};

interface FeatureCardProps {
  feature: PlatformFeature;
  className: string;
  titleClassName?: string;
  descriptionClassName?: string;
  iconClassName?: string;
}

function FeatureCard({
  feature,
  className,
  titleClassName = "text-[#222222]",
  descriptionClassName = "text-[#57534E]",
  iconClassName = "bg-[#FFF4D6] text-[#927000]",
}: FeatureCardProps) {
  const Icon = FEATURE_ICONS[feature.icon];

  return (
    <article className={className}>
      <div className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-x-4">
        <span
          className={`row-span-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}
        >
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
        <h3
          className={`min-w-0 font-serif text-lg font-bold leading-snug sm:text-xl ${titleClassName}`}
        >
          {feature.title}
        </h3>
        <p
          className={`mt-1 text-sm leading-relaxed ${descriptionClassName}`}
        >
          {feature.description}
        </p>
      </div>
    </article>
  );
}

function FeatureIntro({
  section,
  dark = false,
  centered = false,
}: {
  section: FeatureSection;
  dark?: boolean;
  centered?: boolean;
}) {
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl`}>
      <p
        className={`mb-3 text-[10px] font-semibold tracking-[0.2em] sm:text-xs ${
          dark ? "text-[#F3C844]" : "text-[#927000]"
        }`}
      >
        {section.label}
      </p>
      <h2
        className={`mb-4 font-serif text-3xl font-bold leading-tight sm:text-4xl ${
          dark ? "text-white" : "text-[#222222]"
        }`}
      >
        {section.title}
      </h2>
      <p
        className={`text-sm leading-relaxed sm:text-base ${
          dark ? "text-white/75" : "text-[#57534E]"
        }`}
      >
        {section.description}
      </p>
    </div>
  );
}

const FEATURE_LAYOUTS: Record<
  FeatureLayout,
  (section: FeatureSection) => ReactElement
> = {
  administration: (section) => (
    <section
      id={section.id}
      className="scroll-mt-16 bg-[#222222] py-14 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-16 md:px-8">
        <FeatureIntro section={section} dark />
        <div className="divide-y divide-white/15">
          {section.features.map((feature) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              className="py-6 first:pt-0 last:pb-0"
              titleClassName="text-white"
              descriptionClassName="text-white/70"
              iconClassName="bg-white/10 text-[#F3C844]"
            />
          ))}
        </div>
      </div>
    </section>
  ),

  people: (section) => (
    <section
      id={section.id}
      className="scroll-mt-16 bg-[#FBF8F1] py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 md:mb-12">
          <FeatureIntro section={section} centered />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {section.features.map((feature) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              className="border-t-2 border-[#E0B100] pt-5"
              iconClassName="rounded-full bg-[#FFF4D6] text-[#927000]"
            />
          ))}
        </div>
      </div>
    </section>
  ),

  communication: (section) => (
    <section id={section.id} className="scroll-mt-16 bg-white py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-16 md:px-8">
        <FeatureIntro section={section} />
        <div className="space-y-5 md:pl-8">
          {section.features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              className={`max-w-[95%] border border-[#E8E2D3] p-5 sm:p-6 ${
                index === 0
                  ? "rounded-2xl rounded-bl-sm bg-[#FFF4D6]"
                  : "ml-auto rounded-2xl rounded-br-sm bg-[#FBF8F1]"
              }`}
              iconClassName="rounded-full bg-[#FFF4D6] text-[#927000]"
            />
          ))}
        </div>
      </div>
    </section>
  ),

  reports: (section) => (
    <section
      id={section.id}
      className="scroll-mt-16 overflow-hidden bg-[#FBF8F1] py-10 md:py-14"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 md:grid-cols-2 md:gap-10 md:px-8">
        <div className="rounded-[2rem] border border-white bg-white p-4 shadow-[0_18px_48px_rgba(34,34,34,0.08)] sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#746A55]">
                School overview
              </p>
              <p className="mt-1 font-serif text-lg font-bold text-[#222222]">
                Activity at a glance
              </p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000]">
              <ChartNoAxesCombined aria-hidden="true" className="h-5 w-5" />
            </span>
          </div>
          <div
            aria-hidden="true"
            className="rounded-2xl bg-[#F3F0E8] p-3 sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-[9px] font-semibold tracking-[0.15em] text-[#746A55] sm:text-[10px]">
                WEEKLY ACTIVITY
              </p>
              <p className="text-[9px] font-medium text-[#927000] sm:text-[10px]">
                MON — SAT
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 flex flex-col justify-between pb-6">
                {[0, 1, 2].map((line) => (
                  <span
                    key={line}
                    className="border-t border-dashed border-[#D8D1C4]"
                  />
                ))}
              </div>
              <div className="relative grid h-24 grid-cols-6 items-end gap-2 sm:h-32 sm:gap-4">
                {[
                  "h-[38%]",
                  "h-[68%]",
                  "h-[52%]",
                  "h-[88%]",
                  "h-[62%]",
                  "h-full",
                ].map((height, index) => (
                  <span
                    key={index}
                    className={`rounded-t-md ${
                      index === 3
                        ? "bg-gradient-to-t from-[#C89B00] to-[#F3C844]"
                        : "bg-[#DCD5C6]"
                    } ${height}`}
                  />
                ))}
              </div>
              <div className="mt-1 grid grid-cols-6 gap-2 text-center text-[9px] font-medium text-[#746A55] sm:gap-4">
                {["M", "T", "W", "T", "F", "S"].map((day, index) => (
                  <span key={`${day}-${index}`}>{day}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 divide-x divide-[#E8E2D3]">
            {["Attendance", "Activities", "Reports"].map((item) => (
              <div
                key={item}
                className="flex items-center justify-center gap-1.5 px-1 text-[9px] font-medium text-[#57534E] sm:gap-2 sm:text-xs"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A900]" />
                {item}
              </div>
            ))}
          </div>
        </div>
        <div>
          <FeatureIntro section={section} />
          <FeatureCard
            feature={section.features[0]}
            className="mt-5 border-l-2 border-[#E0B100] py-2 pl-5"
            iconClassName="rounded-full bg-[#FFF4D6] text-[#927000]"
          />
        </div>
      </div>
    </section>
  ),

  transportation: (section) => (
    <section id={section.id} className="scroll-mt-16 bg-white py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 md:mb-12">
          <FeatureIntro section={section} centered />
        </div>
        <div className="relative grid gap-10 md:grid-cols-2 md:gap-8">
          <svg
            aria-hidden="true"
            viewBox="0 0 600 40"
            preserveAspectRatio="none"
            className="absolute left-0 right-0 top-7 hidden h-10 w-full md:block"
          >
            <path
              d="M150 20 C235 20 365 20 450 20"
              fill="none"
              stroke="#D9BF6E"
              strokeDasharray="5 7"
              strokeWidth="2"
            />
            <circle cx="150" cy="20" r="4" fill="#E0B100" />
            <circle cx="450" cy="20" r="4" fill="#E0B100" />
          </svg>
          {section.features.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.icon];
            return (
              <article
                key={feature.title}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#F3C844] text-[#222222] shadow-sm">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <p className="mt-4 text-[10px] font-semibold tracking-[0.18em] text-[#927000]">
                  {index === 0 ? "ROUTES & FLEET" : "LIVE JOURNEY"}
                </p>
                <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-[#222222] sm:text-xl">
                  {feature.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#57534E]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  ),

  connectivity: (section) => (
    <section
      id={section.id}
      className="scroll-mt-16 bg-[#222222] py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 md:mb-12">
          <FeatureIntro section={section} dark centered />
        </div>
        <div className="relative mx-auto grid max-w-4xl gap-10 sm:grid-cols-2 sm:gap-8">
          <div
            aria-hidden="true"
            className="absolute bottom-10 left-1/2 top-10 hidden border-l border-dashed border-[#F3C844]/35 sm:block"
          />
          {section.features.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.icon];
            return (
              <article
                key={feature.title}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <span className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-[#F3C844]/45 bg-[#F3C844]/10">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F3C844] text-[#222222]">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                </span>
                <p className="mt-5 text-[10px] font-semibold tracking-[0.18em] text-[#F3C844]">
                  CONNECTED NODE 0{index + 1}
                </p>
                <h3 className="mt-2 font-serif text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  ),

  academics: (section) => (
    <section
      id={section.id}
      className="scroll-mt-16 bg-[#FBF8F1] py-14 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-9 px-5 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-14 md:px-8">
        <FeatureIntro section={section} />
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
          {section.features.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.icon];
            return (
              <article
                key={feature.title}
                className={`relative ${
                  index === 1 ? "sm:mt-14" : ""
                }`}
              >
                <p className="font-serif text-6xl font-bold leading-none text-[#E0B100]/45 sm:text-7xl">
                  0{index + 1}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <Icon
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[#927000]"
                  />
                  <span className="h-px flex-1 bg-[#D8D1C4]" />
                  <span className="text-[9px] font-semibold tracking-[0.16em] text-[#927000]">
                    {index === 0 ? "LEARN" : "PROGRESS"}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-[#222222]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  ),

  fees: (section) => (
    <section id={section.id} className="scroll-mt-16 bg-white py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2 md:items-center md:gap-16 md:px-8">
        <FeatureIntro section={section} />
        <div className="relative rounded-[2rem] bg-[#F7F1DE] p-4 sm:p-7">
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 top-0 h-3 -translate-y-1/2 rounded-full bg-[#F7F1DE]"
          />
          <div className="rounded-2xl border border-[#E8E2D3] bg-white p-5 shadow-[0_18px_50px_rgba(34,34,34,0.08)] sm:p-7">
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-[#E8E2D3] pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#927000]">
                  Fee workspace
                </p>
                <p className="mt-1 font-serif text-lg font-bold text-[#222222]">
                  Digital fee management
                </p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000]">
                <WalletCards aria-hidden="true" className="h-5 w-5" />
              </span>
            </div>
            <div className="mb-5 grid items-center gap-5 rounded-2xl bg-[#FBF8F1] p-4 sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-5">
              <div
                aria-hidden="true"
                className="mx-auto flex h-24 w-24 items-center justify-center rounded-full p-2 sm:mx-0"
                style={{
                  background:
                    "conic-gradient(#927000 0% 78%, #E8E2D3 78% 100%)",
                }}
              >
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white">
                  <span className="font-serif text-2xl font-bold text-[#222222]">
                    78%
                  </span>
                  <span className="text-[9px] font-semibold uppercase tracking-wider text-[#746A55]">
                    collected
                  </span>
                </div>
              </div>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-serif text-base font-bold text-[#222222]">
                    Collection progress
                  </p>
                  <span className="rounded-full bg-[#FFF4D6] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#806300]">
                    Sample preview
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                  A quick view of collected and upcoming fees.
                </p>
                <div
                  aria-hidden="true"
                  className="mt-4 h-2 overflow-hidden rounded-full bg-[#E8E2D3]"
                >
                  <span className="block h-full w-[78%] rounded-full bg-[#D9A900]" />
                </div>
              </div>
            </div>
            <FeatureCard
              feature={section.features[0]}
              className="rounded-xl border border-[#EEE8DC] bg-white p-4 sm:p-5"
              iconClassName="bg-white text-[#927000]"
            />
          </div>
        </div>
      </div>
    </section>
  ),

  automation: (section) => (
    <section
      id={section.id}
      className="scroll-mt-16 bg-[#F7F1DE] py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 md:mb-12">
          <FeatureIntro section={section} centered />
        </div>
        <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
          <div className="flex items-center gap-5 md:flex-col md:items-start md:gap-6">
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[#D9BF6E] bg-white text-[#927000] sm:h-24 sm:w-24">
              <span
                aria-hidden="true"
                className="absolute inset-2 rounded-full border border-[#E8E2D3]"
              />
              <AudioLines
                aria-hidden="true"
                className="h-8 w-8 sm:h-10 sm:w-10"
              />
            </div>
            <div>
              <p className="font-serif text-xl font-bold text-[#222222] sm:text-2xl">
                Voice-first workflows
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#57534E]">
                A connected way to support routine school communication.
              </p>
            </div>
          </div>
          <div className="divide-y divide-[#D8D1C4]">
            {section.features.map((feature) => (
              <FeatureCard
                key={feature.title}
                feature={feature}
                className="py-5 first:pt-0 last:pb-0"
                iconClassName="rounded-full bg-white text-[#927000]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  ),
};

function FeatureSectionView({ section }: { section: FeatureSection }) {
  return FEATURE_LAYOUTS[section.layout](section);
}

export default function FeaturesPageContent() {
  return (
    <>
      <section
        id="features-hero"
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
        <div className="relative mx-auto grid min-h-[calc(100svh-3.5rem)] max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-[0.9fr_1.1fr] md:gap-10 md:px-8 md:py-14">
          <div className="relative z-10">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              EXPLORE 8AM FEATURES
            </p>
            <h1 className="mb-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl">
              Everything Your School Needs. All in One Platform.
            </h1>
            <p className="mb-6 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Discover the capabilities that make school administration,
              academic activities, communication, transportation, and everyday
              operations easier to manage.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#platform-features"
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
            <p className="mt-5 text-xs leading-relaxed text-[#746A55] sm:text-sm">
              One connected platform for everyday school operations.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[38rem] pb-5 pr-2 sm:pb-7 sm:pr-5">
            <div
              role="img"
              aria-label="Preview of the 8am school dashboard with attendance, student, and bus tracking summaries"
              className="overflow-hidden rounded-2xl border border-[#E8E2D3] bg-white shadow-[0_24px_70px_rgba(34,34,34,0.12)] sm:rounded-3xl"
            >
              <div className="flex items-center justify-between border-b border-[#EEE8DC] px-3 py-3 sm:px-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3C844] text-[#222222]">
                    <Building2 aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold text-[#222222] sm:text-sm">
                      8am
                    </span>
                    <span className="block text-[9px] font-medium tracking-wide text-[#746A55]">
                      SCHOOL OS
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1.5 rounded-full bg-[#F7F1DE] px-2.5 py-1 text-[9px] font-semibold text-[#74652F] sm:text-[10px]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#E0B100]"
                    />
                    UI PREVIEW
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#222222] text-[10px] font-semibold text-white">
                    A
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] sm:grid-cols-[3.25rem_minmax(0,1fr)]">
                <aside
                  aria-hidden="true"
                  className="flex flex-col items-center gap-4 border-r border-[#EEE8DC] bg-[#FBF8F1] py-4 text-[#8C8372]"
                >
                  {[Building2, UsersRound, GraduationCap, Bus, WalletCards].map(
                    (Icon, index) => (
                      <span
                        key={index}
                        className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                          index === 0
                            ? "bg-[#F3C844] text-[#222222]"
                            : "text-[#8C8372]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                    ),
                  )}
                </aside>

                <div className="min-w-0 bg-[#FCFBF8] p-3 sm:p-5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-[#927000]">
                        SCHOOL ADMINISTRATION
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#222222] sm:text-base">
                        School overview
                      </p>
                    </div>
                    <span className="rounded-lg border border-[#E8E2D3] bg-white px-2 py-1.5 text-[9px] text-[#746A55]">
                      This week
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: "Students", value: "1,248", Icon: UsersRound },
                      { label: "Attendance", value: "94%", Icon: ChartNoAxesCombined },
                      { label: "On route", value: "12 buses", Icon: Bus },
                    ].map(({ label, value, Icon }) => (
                      <div
                        key={label}
                        className="min-w-0 rounded-xl border border-[#EEE8DC] bg-white p-2 sm:p-3"
                      >
                        <Icon
                          aria-hidden="true"
                          className="mb-2 h-3.5 w-3.5 text-[#927000]"
                        />
                        <p className="truncate text-[9px] text-[#746A55] sm:text-[10px]">
                          {label}
                        </p>
                        <p className="mt-0.5 truncate text-xs font-bold text-[#222222] sm:text-sm">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 grid gap-3 sm:grid-cols-[1.15fr_0.85fr]">
                    <div className="rounded-xl border border-[#EEE8DC] bg-white p-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[10px] font-semibold text-[#222222] sm:text-xs">
                          Attendance trend
                        </p>
                        <ChartNoAxesCombined
                          aria-hidden="true"
                          className="h-4 w-4 text-[#927000]"
                        />
                      </div>
                      <div className="mt-3 flex h-16 items-end gap-1.5 sm:h-20">
                        {[48, 68, 56, 83, 64, 92, 76].map((height, index) => (
                          <span
                            key={index}
                            className={`flex-1 rounded-t-sm ${
                              index === 5 ? "bg-[#E0B100]" : "bg-[#F3D46B]"
                            }`}
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>
                      <div className="mt-1.5 flex justify-between text-[8px] text-[#8C8372]">
                        <span>Mon</span>
                        <span>Tue</span>
                        <span>Wed</span>
                        <span>Thu</span>
                        <span>Fri</span>
                        <span>Sat</span>
                        <span>Sun</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#EEE8DC] bg-white p-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[10px] font-semibold text-[#222222] sm:text-xs">
                          Bus tracking
                        </p>
                        <span className="h-2 w-2 rounded-full bg-[#E0B100]" />
                      </div>
                      <div className="relative mt-3 flex h-16 items-center justify-center overflow-hidden rounded-lg bg-[#FBF8F1] sm:h-20">
                        <span className="absolute left-4 right-4 border-t border-dashed border-[#D8C57C]" />
                        <span className="absolute left-4 h-2.5 w-2.5 rounded-full border-2 border-[#E0B100] bg-white" />
                        <span className="absolute right-4 h-2.5 w-2.5 rounded-full bg-[#E0B100]" />
                        <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3C844] text-[#222222] shadow-sm">
                          <Bus aria-hidden="true" className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="mt-2 text-[9px] text-[#746A55]">
                        Route 04 · 12 stops
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeatureGroupsSection />

      <details className="group bg-white">
        <summary className="mx-auto flex max-w-6xl cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-sm font-semibold text-[#222222] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#927000] md:px-8">
          <span>View full feature details</span>
          <ChevronDown
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[#927000] transition-transform group-open:rotate-180"
          />
        </summary>
        <div className="border-t border-[#E8E2D3]">
          {FEATURE_SECTIONS.map((section) => (
            <FeatureSectionView
              key={section.id}
              section={{ ...section, id: `all-${section.id}` }}
            />
          ))}
        </div>
      </details>

      <section
        id="features-cta"
        className="relative isolate overflow-hidden bg-[#222222] py-14 text-white md:py-20"
      >
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-15 sm:h-72 sm:w-72"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
            EXPERIENCE 8AM
          </p>
          <h2 className="mb-5 font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Discover What 8am Can Do for Your School.
          </h2>
          <p className="mx-auto mb-7 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Explore a connected collection of school management capabilities
            designed to support your institution&apos;s everyday requirements.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/demo"
              className="inline-flex items-center justify-center rounded-lg bg-[#F3C844] px-6 py-3 text-sm font-semibold text-[#222222] transition-colors hover:bg-[#F7D66B]"
            >
              Book a Demo
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-white/50 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-white/75 sm:text-sm">
            Take the next step towards a smarter digital school environment.
          </p>
        </div>
      </section>
    </>
  );
}
