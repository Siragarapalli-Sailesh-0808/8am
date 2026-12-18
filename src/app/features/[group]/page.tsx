import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  BookOpenCheck,
  Building2,
  Bus,
  ChartNoAxesCombined,
  CheckCircle2,
  ContactRound,
  GraduationCap,
  MapPinned,
  Megaphone,
  MessageSquareWarning,
  PhoneCall,
  ShieldCheck,
  UsersRound,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import StickyHeader from "@/components/StickyHeader";
import { FEATURE_GROUPS } from "@/lib/features";

type FeatureGroupPageProps = {
  params: Promise<{ group: string }>;
};

const getFeatureGroup = (id: string) =>
  FEATURE_GROUPS.find((featureGroup) => featureGroup.id === id);

type FeatureGroupDetails = {
  heading: string;
  description: string;
  steps: {
    title: string;
    description: string;
    Icon: LucideIcon;
  }[];
};

const FEATURE_GROUP_DETAILS: Record<string, FeatureGroupDetails> = {
  "school-operations": {
    heading: "Keep school operations organized.",
    description:
      "Bring school setup, secure access, and daily activity into one clear workflow for your team.",
    steps: [
      {
        title: "Set up your school",
        description:
          "Keep school, branch, and administrator details together in one place.",
        Icon: Building2,
      },
      {
        title: "Manage access",
        description:
          "Give team members access that matches their responsibilities.",
        Icon: ShieldCheck,
      },
      {
        title: "Review activity",
        description:
          "Use dashboard reports to review important school activity.",
        Icon: ChartNoAxesCombined,
      },
    ],
  },
  "student-management": {
    heading: "Keep student information connected.",
    description:
      "Bring student, staff, and parent records together with the learning information schools use day to day.",
    steps: [
      {
        title: "Maintain records",
        description:
          "Keep admissions, student details, and academic records together.",
        Icon: GraduationCap,
      },
      {
        title: "Connect people",
        description:
          "Manage staff and parent details alongside student information.",
        Icon: UsersRound,
      },
      {
        title: "Follow progress",
        description:
          "Share learning updates and support student academic progression.",
        Icon: BookOpenCheck,
      },
    ],
  },
  communication: {
    heading: "Make school communication clearer.",
    description:
      "Give your school a consistent way to share information with families and follow up on their concerns.",
    steps: [
      {
        title: "Share updates",
        description:
          "Send school announcements and transport notices to parents.",
        Icon: Megaphone,
      },
      {
        title: "Receive concerns",
        description:
          "Give parents a clear way to raise questions or complaints.",
        Icon: MessageSquareWarning,
      },
      {
        title: "Track follow-up",
        description:
          "Keep concerns visible while your team works toward resolution.",
        Icon: CheckCircle2,
      },
    ],
  },
  transportation: {
    heading: "Coordinate journeys from route to arrival.",
    description:
      "Organize transport details, follow bus journeys, and keep the supporting cards and devices connected.",
    steps: [
      {
        title: "Organize routes",
        description:
          "Manage buses, drivers, stops, and student assignments.",
        Icon: Bus,
      },
      {
        title: "Follow bus journeys",
        description:
          "See bus locations and follow trips while they are in progress.",
        Icon: MapPinned,
      },
      {
        title: "Connect devices",
        description:
          "Manage student RFID cards and GPS devices used by transport teams.",
        Icon: ContactRound,
      },
    ],
  },
  "smart-technology": {
    heading: "Simplify routine work with connected tools.",
    description:
      "Bring fee tasks and automated calls together to help teams follow up on routine school activity.",
    steps: [
      {
        title: "Manage fee tasks",
        description:
          "Set fees, record payments, issue receipts, and follow dues.",
        Icon: WalletCards,
      },
      {
        title: "Automate calls",
        description:
          "Use calls for reminders, attendance updates, and communication.",
        Icon: PhoneCall,
      },
      {
        title: "Follow up clearly",
        description:
          "Keep call outcomes and complaint follow-ups connected to the work.",
        Icon: AudioLines,
      },
    ],
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURE_GROUPS.map(({ id }) => ({ group: id }));
}

export async function generateMetadata({
  params,
}: FeatureGroupPageProps): Promise<Metadata> {
  const { group: id } = await params;
  const featureGroup = getFeatureGroup(id);

  if (!featureGroup) {
    notFound();
  }

  return {
    title: featureGroup.title,
    description: featureGroup.description,
  };
}

export default async function FeatureGroupPage({
  params,
}: FeatureGroupPageProps) {
  const { group: id } = await params;
  const featureGroup = getFeatureGroup(id);

  if (!featureGroup) {
    notFound();
  }

  const details = FEATURE_GROUP_DETAILS[featureGroup.id];
  if (!details) {
    throw new Error(`Missing feature group details: ${featureGroup.id}`);
  }

  return (
    <main className="w-full">
      <StickyHeader />
      <article>
        <section className="home-warm-background bg-[#FBF8F1] py-10 md:py-14">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Link
              href="/features"
              className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#746A55] transition-colors hover:text-[#927000]"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              All features
            </Link>
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              PLATFORM CAPABILITY
            </p>
            <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight text-[#222222] sm:text-5xl">
              {featureGroup.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base md:text-lg">
              {featureGroup.description}
            </p>
          </div>
        </section>

        <section className="bg-white py-10 md:py-14">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="mb-9 max-w-2xl">
              <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
                INCLUDED FEATURES
              </p>
              <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
                What this area includes
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {featureGroup.features.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-xl border border-[#E8E2D3] bg-white p-4 sm:p-5"
                >
                  <span
                    aria-hidden="true"
                    className="mb-4 block h-1 w-10 rounded-full bg-[#F3C844]"
                  />
                  <h3 className="font-serif text-lg font-bold text-[#222222]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="home-warm-background bg-[#FBF8F1] py-10 md:py-14">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
              <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
                HOW IT WORKS
              </p>
              <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
                {details.heading}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
                {details.description}
              </p>
            </div>

            <svg
              role="img"
              aria-label={`${featureGroup.title} workflow connecting three steps`}
              viewBox="0 0 600 90"
              className="mx-auto mb-3 hidden h-20 w-full max-w-3xl sm:block"
            >
              <path
                d="M100 34 H500"
                fill="none"
                stroke="#D8D1C4"
                strokeDasharray="5 7"
                strokeWidth="2"
              />
              {details.steps.map((step, index) => {
                const x = 100 + index * 200;
                return (
                  <g key={step.title}>
                    <circle
                      cx={x}
                      cy="34"
                      r="24"
                      fill="#FFF4D6"
                      stroke="#E0B100"
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y="39"
                      textAnchor="middle"
                      fill="#74652F"
                      fontSize="14"
                      fontWeight="700"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="grid gap-4 sm:grid-cols-3">
              {details.steps.map(({ title, description, Icon }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-[#E8E2D3] bg-white p-5 shadow-[0_12px_30px_rgba(34,34,34,0.04)] sm:p-6"
                >
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#927000]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#222222]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/features"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#222222] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4A4538]"
              >
                Explore all features
                <ArrowRight aria-hidden="true" className="h-4 w-4 text-[#F3C844]" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-5 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
              >
                Contact us
              </Link>
            </div>
          </div>
        </section>
      </article>
      <Footer />
    </main>
  );
}
