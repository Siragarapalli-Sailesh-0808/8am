import {
  ArrowRight,
  AudioLines,
  BookOpenCheck,
  Bus,
  Building2,
  ChartNoAxesCombined,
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
        <div className="space-y-3">
          {section.features.map((feature) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 transition-colors hover:bg-white/[0.1] sm:p-6"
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
          {section.features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              className={`min-h-56 rounded-3xl border border-[#E8E2D3] bg-white p-6 shadow-[0_12px_34px_rgba(34,34,34,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(34,34,34,0.1)] ${
                index === 1 ? "md:translate-y-6" : ""
              }`}
              iconClassName="bg-[#FFF4D6] text-[#927000]"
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
        <div className="grid gap-4">
          {section.features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              className={`rounded-3xl p-6 transition-transform duration-300 hover:translate-x-1 sm:p-8 ${
                index === 0
                  ? "bg-[#FFF4D6]"
                  : "bg-[#222222] shadow-[0_18px_40px_rgba(34,34,34,0.12)]"
              }`}
              titleClassName={index === 0 ? "text-[#222222]" : "text-white"}
              descriptionClassName={
                index === 0 ? "text-[#57534E]" : "text-white/75"
              }
              iconClassName={
                index === 0
                  ? "bg-white text-[#927000]"
                  : "bg-white/10 text-[#F3C844]"
              }
            />
          ))}
        </div>
      </div>
    </section>
  ),

  reports: (section) => (
    <section
      id={section.id}
      className="scroll-mt-16 overflow-hidden bg-[#FBF8F1] py-14 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div className="rounded-[2rem] border border-white bg-white p-5 shadow-[0_24px_70px_rgba(34,34,34,0.1)] sm:p-8">
          <div className="mb-7 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#746A55]">
                School overview
              </p>
              <p className="mt-1 font-serif text-lg font-bold text-[#222222]">
                Activity at a glance
              </p>
            </div>
            <ChartNoAxesCombined
              aria-hidden="true"
              className="h-6 w-6 text-[#927000]"
            />
          </div>
          <div
            aria-hidden="true"
            className="flex h-36 items-end gap-3 rounded-2xl bg-[#F3F0E8] p-5 sm:h-48 sm:gap-5 sm:p-7"
          >
            {["h-1/3", "h-2/3", "h-1/2", "h-5/6", "h-3/5", "h-full"].map(
              (height, index) => (
                <span
                  key={`${height}-${index}`}
                  className={`flex-1 rounded-t-md ${
                    index === 3 ? "bg-[#E0B100]" : "bg-[#E8E2D3]"
                  } ${height}`}
                />
              ),
            )}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {["Attendance", "Activities", "Reports"].map((item) => (
              <span
                key={item}
                className="rounded-lg bg-[#F3F0E8] px-2 py-2 text-center text-[10px] font-medium text-[#57534E] sm:text-xs"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <div>
          <FeatureIntro section={section} />
          <FeatureCard
            feature={section.features[0]}
            className="mt-7 rounded-2xl border border-[#E8E2D3] bg-white p-5 shadow-sm sm:p-6"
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
        <div className="relative grid gap-5 md:grid-cols-2 md:gap-8">
          <div
            aria-hidden="true"
            className="absolute left-1/4 right-1/4 top-6 hidden h-px bg-[#D9BF6E] md:block"
          />
          {section.features.map((feature) => {
            return (
              <div key={feature.title} className="relative pt-3 md:pt-12">
                <span
                  aria-hidden="true"
                  className="relative z-10 mb-3 block h-4 w-4 rounded-full border-4 border-white bg-[#E0B100] md:absolute md:left-9 md:top-1 md:mb-0"
                />
                <FeatureCard
                  feature={feature}
                  className="rounded-2xl border border-[#E8E2D3] bg-[#FBF8F1] p-5 transition-colors hover:bg-[#FFF4D6] sm:p-7"
                  iconClassName="bg-[#FFF4D6] text-[#927000]"
                />
              </div>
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
        <div className="relative grid gap-4 md:grid-cols-2 md:gap-8">
          <div
            aria-hidden="true"
            className="absolute left-1/4 right-1/4 top-1/2 hidden border-t border-dashed border-[#D9BF6E]/60 md:block"
          />
          {section.features.map((feature) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              className="relative z-10 rounded-3xl border border-white/10 bg-[#2B2B2B] p-6 transition-colors hover:bg-[#3A3A3A] sm:p-8"
              titleClassName="text-white"
              descriptionClassName="text-white/70"
              iconClassName="bg-[#FFF4D6] text-[#927000]"
            />
          ))}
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
        <div className="space-y-4">
          {section.features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              className={`rounded-2xl border p-5 sm:p-6 ${
                index === 0
                  ? "border-[#E8E2D3] bg-white shadow-sm"
                  : "border-[#E7D99F] bg-[#FFF9E8]"
              }`}
              iconClassName={
                index === 0
                  ? "bg-[#FFF4D6] text-[#927000]"
                  : "bg-white text-[#927000]"
              }
            />
          ))}
        </div>
      </div>
    </section>
  ),

  fees: (section) => (
    <section id={section.id} className="scroll-mt-16 bg-white py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2 md:items-center md:gap-16 md:px-8">
        <FeatureIntro section={section} />
        <div className="relative rounded-[2rem] bg-[#FFF4D6] p-4 sm:p-7">
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 top-0 h-3 -translate-y-1/2 rounded-full bg-white"
          />
          <div className="rounded-2xl border border-dashed border-[#D6C16D] bg-white p-5 sm:p-7">
            <div className="mb-6 flex items-center justify-between border-b border-dashed border-[#E8E2D3] pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#927000]">
                  Fee workspace
                </p>
                <p className="mt-1 font-serif text-lg font-bold text-[#222222]">
                  Digital fee management
                </p>
              </div>
              <WalletCards
                aria-hidden="true"
                className="h-6 w-6 text-[#927000]"
              />
            </div>
            <FeatureCard
              feature={section.features[0]}
              className="rounded-xl bg-[#FBF8F1] p-4 sm:p-5"
              iconClassName="bg-white text-[#927000]"
            />
            <div
              aria-hidden="true"
              className="mt-6 space-y-3 border-t border-dashed border-[#E8E2D3] pt-5"
            >
              <span className="block h-2 w-3/4 rounded-full bg-[#EEE9DD]" />
              <span className="block h-2 w-1/2 rounded-full bg-[#EEE9DD]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  ),

  automation: (section) => (
    <section
      id={section.id}
      className="scroll-mt-16 bg-[#222222] py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 md:mb-12">
          <FeatureIntro section={section} dark centered />
        </div>
        <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
          <div className="flex flex-col items-center rounded-[2rem] border border-white/10 bg-white/[0.04] px-6 py-10 text-center">
            <div className="relative mb-6 flex h-28 w-28 items-center justify-center rounded-full border border-[#F3C844]/40 bg-[#F3C844]/10 text-[#F3C844]">
              <span
                aria-hidden="true"
                className="absolute inset-2 rounded-full border border-[#F3C844]/25"
              />
              <AudioLines aria-hidden="true" className="h-10 w-10" />
            </div>
            <p className="font-serif text-xl font-bold text-white">
              Voice-first workflows
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/65">
              A connected way to support routine school communication.
            </p>
          </div>
          <div className="space-y-3">
            {section.features.map((feature) => (
              <FeatureCard
                key={feature.title}
                feature={feature}
                className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition-colors hover:bg-white/[0.09] sm:p-6"
                titleClassName="text-white"
                descriptionClassName="text-white/70"
                iconClassName="bg-[#F3C844]/10 text-[#F3C844]"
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

      <div id="platform-features" className="scroll-mt-16">
        {FEATURE_SECTIONS.map((section) => (
          <FeatureSectionView key={section.id} section={section} />
        ))}
      </div>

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
