import {
  ArrowRight,
  Bus,
  CheckCircle2,
  CreditCard,
  MapPinned,
  Router,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import FeatureCapabilityPreview from "@/components/FeatureCapabilityPreview";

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
    label: "TRANSPORT OPERATIONS",
    title: "Organize Every Part of Your School Transport.",
    description:
      "Manage your school's transportation information in one place and keep daily transport operations organized.",
    points: [
      "Manage school buses.",
      "Maintain driver information.",
      "Create and manage routes and stops.",
      "Assign students to buses.",
      "Keep transportation records organized.",
    ],
    Icon: Bus,
    previewTitle: "Transport operations",
    previewItems: [
      "School buses",
      "Driver information",
      "Routes and stops",
      "Student-to-bus assignments",
      "Transportation records",
    ],
  },
  {
    label: "LIVE BUS TRACKING",
    title: "Know Where Every School Bus Is.",
    description:
      "Monitor school bus locations through real-time GPS tracking and get better visibility into ongoing journeys.",
    points: [
      "View live bus locations.",
      "Monitor bus journeys.",
      "Track buses through GPS devices.",
      "Access transportation location information.",
    ],
    Icon: MapPinned,
    previewTitle: "Live journey tracking",
    previewItems: [
      "Live bus locations",
      "Journey monitoring",
      "GPS device tracking",
      "Transportation location information",
    ],
  },
  {
    label: "RFID MANAGEMENT",
    title: "Smarter Student Identification.",
    description:
      "Manage RFID cards assigned to students and maintain their card information through a centralized system.",
    points: [
      "Register RFID cards.",
      "Assign cards to students.",
      "Manage card information.",
      "Maintain organized card records.",
    ],
    Icon: CreditCard,
    previewTitle: "Student RFID cards",
    previewItems: [
      "Registered RFID cards",
      "Student card assignments",
      "Card information",
      "Organized card records",
    ],
  },
  {
    label: "DEVICE MANAGEMENT",
    title: "Keep Your Tracking Devices Connected.",
    description:
      "Manage GPS tracking devices and connect them with the appropriate school buses.",
    points: [
      "Register GPS devices.",
      "Map devices to buses.",
      "Maintain device information.",
      "Manage device-to-bus associations.",
    ],
    Icon: Router,
    previewTitle: "GPS device connections",
    previewItems: [
      "Registered GPS devices",
      "Devices mapped to buses",
      "Device information",
      "Device-to-bus associations",
    ],
  },
];

const TRANSPORT_HIGHLIGHTS: {
  title: string;
  description: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "Organized Transport Operations",
    description:
      "Keep buses, drivers, routes, stops, and student assignments together.",
    Icon: Bus,
  },
  {
    title: "Better Journey Visibility",
    description:
      "Follow school bus locations and monitor journeys as they progress.",
    Icon: MapPinned,
  },
  {
    title: "Connected Tracking Devices",
    description:
      "Connect GPS devices and RFID cards with school transportation.",
    Icon: Router,
  },
];

function TransportationDashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[34rem] pb-6">
      <div
        aria-hidden="true"
        className="absolute -right-4 top-[8%] h-28 w-28 rounded-full bg-[#F3C844]/30 blur-2xl sm:h-40 sm:w-40"
      />
      <div className="relative rounded-[1.4rem] border-[7px] border-[#302D29] bg-[#302D29] p-1 shadow-[0_28px_70px_rgba(34,34,34,0.22)]">
        <div
          role="img"
          aria-label="8am transportation dashboard preview with bus routes, GPS tracking, RFID cards, and devices"
          className="aspect-[16/10] overflow-hidden rounded-[0.8rem] bg-[#FCFBF8]"
        >
          <div className="flex items-center justify-between border-b border-[#EEE8DC] bg-white px-3 py-2.5 sm:px-5 sm:py-3">
            <span className="flex items-center gap-2 text-[10px] font-bold text-[#222222] sm:text-xs">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F3C844]">
                <Bus aria-hidden="true" className="h-4 w-4" />
              </span>
              8am Transport Desk
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FBF8F1] text-[9px] font-semibold text-[#74652F]">
              TR
            </span>
          </div>
          <div className="grid h-[calc(100%-3.25rem)] grid-cols-[2.4rem_1fr]">
            <aside
              aria-hidden="true"
              className="flex flex-col items-center gap-4 border-r border-[#EEE8DC] bg-[#FBF8F1] py-4 text-[#8C8372]"
            >
              {[Bus, MapPinned, CreditCard, Router].map((Icon, index) => (
                <span
                  key={index}
                  className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                    index === 0 ? "bg-[#F3C844] text-[#222222]" : ""
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              ))}
            </aside>
            <div className="min-w-0 p-3 sm:p-5">
              <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-[#927000]">
                TRANSPORT OPERATIONS
              </p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#222222] sm:text-base">
                  Journey overview
                </p>
                <span className="rounded-full bg-[#FFF4D6] px-2 py-1 text-[8px] font-semibold text-[#74652F] sm:text-[9px]">
                  CONNECTED
                </span>
              </div>
              <div className="relative mt-3 flex h-[4.5rem] items-center justify-between overflow-hidden rounded-xl border border-[#EEE8DC] bg-white px-5 sm:h-20 sm:px-8">
                <span
                  aria-hidden="true"
                  className="absolute left-[18%] right-[18%] top-1/2 border-t-2 border-dashed border-[#D8C57C]"
                />
                <span className="relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#E0B100] bg-white">
                  <span className="h-2 w-2 rounded-full bg-[#E0B100]" />
                </span>
                <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3C844] text-[#222222] shadow-sm">
                  <Bus aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#E0B100] text-white">
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { label: "Routes", Icon: MapPinned },
                  { label: "RFID cards", Icon: CreditCard },
                  { label: "GPS devices", Icon: Router },
                ].map(({ label, Icon }) => (
                  <div
                    key={label}
                    className="min-w-0 rounded-xl border border-[#EEE8DC] bg-white p-2 sm:p-3"
                  >
                    <Icon
                      aria-hidden="true"
                      className="mb-2 h-4 w-4 text-[#927000]"
                    />
                    <p className="truncate text-[8px] font-medium text-[#57534E] sm:text-[10px]">
                      {label}
                    </p>
                    <p className="mt-1 truncate text-[8px] text-[#8C8372] sm:text-[9px]">
                      Connected
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#EEE8DC] bg-white px-2.5 py-2 sm:px-3">
                <UsersRound
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-[#927000]"
                />
                <span className="min-w-0 flex-1 truncate text-[8px] text-[#57534E] sm:text-[9px]">
                  Buses, drivers, stops, and student assignments
                </span>
                <CheckCircle2
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-[#927000]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="relative mx-auto h-3 w-[108%] rounded-b-2xl bg-gradient-to-b from-[#D8D8D8] to-[#858585] shadow-md after:absolute after:left-[38%] after:top-0 after:h-1 after:w-[24%] after:rounded-b-lg after:bg-[#A9A9A9]"
      />
      <div className="absolute -left-1 top-[12%] flex items-center gap-2 rounded-xl border border-white bg-white/95 px-3 py-2 shadow-lg sm:-left-5 sm:gap-3 sm:px-4 sm:py-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF4D6] text-[#927000]">
          <MapPinned aria-hidden="true" className="h-4 w-4" />
        </span>
        <span>
          <span className="block text-[9px] font-semibold text-[#222222] sm:text-[10px]">
            GPS tracking
          </span>
          <span className="mt-0.5 block text-[8px] text-[#746A55] sm:text-[9px]">
            Connected journeys
          </span>
        </span>
      </div>
      <div className="absolute -right-1 bottom-[13%] flex items-center gap-2 rounded-xl border border-white bg-white/95 px-3 py-2 shadow-lg sm:-right-4 sm:gap-3 sm:px-4 sm:py-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF4D6] text-[#927000]">
          <CreditCard aria-hidden="true" className="h-4 w-4" />
        </span>
        <span>
          <span className="block text-[9px] font-semibold text-[#222222] sm:text-[10px]">
            RFID cards
          </span>
          <span className="mt-0.5 block text-[8px] text-[#746A55] sm:text-[9px]">
            Student identification
          </span>
        </span>
      </div>
    </div>
  );
}

export default function TransportationFeaturePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#FBF8F1] home-warm-background">
        <div className="relative mx-auto grid min-h-[calc(100svh-3.5rem)] max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-8 md:px-8 md:py-14">
          <div className="relative z-10">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              SMART SCHOOL TRANSPORTATION
            </p>
            <h1 className="max-w-xl font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl lg:text-6xl">
              Smarter Transportation. Better Connected Journeys.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Manage school transportation through a connected digital
              platform. Organize buses, monitor journeys, and keep
              transportation information accessible.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#transportation-intro"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
              >
                Explore Transportation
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
              Organized Transport. Connected Journeys.
            </p>
          </div>
          <TransportationDashboardPreview />
        </div>
      </section>

      <section
        id="transportation-intro"
        className="scroll-mt-20 bg-white py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              CONNECTED TRANSPORTATION
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              Bringing School Transportation Together.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Managing school transportation involves coordinating buses,
              drivers, routes, students, and tracking devices. 8am brings these
              activities into one organized platform.
            </p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {TRANSPORT_HIGHLIGHTS.map(({ Icon, ...highlight }) => (
              <article
                key={highlight.title}
                className="rounded-2xl border border-[#E8E2D3] bg-[#FCFBF8] p-5 sm:p-6"
              >
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#927000]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="font-serif text-lg font-bold text-[#222222]">
                  {highlight.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  {highlight.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {CAPABILITIES.map(({ Icon, ...capability }, index) => (
        <section
          key={capability.label}
          id={`transportation-capability-${index + 1}`}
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
            TRANSFORM SCHOOL TRANSPORTATION
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Make School Transportation Smarter with 8am.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Bring bus management, live tracking, RFID cards, and GPS devices
            together through one connected platform.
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
