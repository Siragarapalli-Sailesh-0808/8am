import {
  ArrowRight,
  AudioLines,
  CalendarX,
  CheckCircle2,
  Clock3,
  MessageSquareWarning,
  PhoneCall,
  ShieldCheck,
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
    label: "AI-POWERED CALLING",
    title: "Make Routine School Calls More Efficient.",
    description:
      "Use automated calls to share routine reminders and updates, helping schools reach parents through timely voice communication.",
    points: [
      "Make calls for reminders and school updates.",
      "Support complaint follow-up through voice communication.",
      "Reduce repeated manual calling for routine messages.",
    ],
    Icon: PhoneCall,
    previewTitle: "Automated calls",
    previewItems: [
      "School reminders",
      "Updates for parents",
      "Complaint follow-up",
      "Less repeated manual calling",
    ],
  },
  {
    label: "AI-BASED ABSENTEE MANAGEMENT",
    title: "Follow Up When Students Are Absent.",
    description:
      "Follow up on student absences by calling parents and recording the reason shared with the school.",
    points: [
      "Contact parents when a student is marked absent.",
      "Collect and record the reason for the absence.",
      "Keep attendance follow-up connected to school records.",
    ],
    Icon: CalendarX,
    previewTitle: "Absence follow-up",
    previewItems: [
      "Student marked absent",
      "Parent contact",
      "Reason for absence",
      "Attendance record updated",
    ],
  },
  {
    label: "AUTOMATED COMPLAINT HANDLING",
    title: "Give Every Parent Concern a Clear Follow-Up.",
    description:
      "Use AI calls to understand parent complaints and create follow-up records for the school team.",
    points: [
      "Capture complaint details through an automated call.",
      "Create a record for the school team to follow up.",
      "Keep complaint communication and next steps organized.",
    ],
    Icon: MessageSquareWarning,
    previewTitle: "Complaint follow-up",
    previewItems: [
      "Capture complaint details",
      "Create a follow-up record",
      "Organize communication",
      "Keep next steps visible",
    ],
  },
];

const AUTOMATION_HIGHLIGHTS: {
  title: string;
  description: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "Timely Reminders",
    description:
      "Share routine reminders and school updates through automated calls.",
    Icon: Clock3,
  },
  {
    title: "Attendance Follow-Up",
    description:
      "Reach parents about student absences and record the reason shared.",
    Icon: CalendarX,
  },
  {
    title: "Organized Responses",
    description:
      "Keep absence and complaint follow-up connected to school records.",
    Icon: ShieldCheck,
  },
  {
    title: "More Time for School Teams",
    description:
      "Reduce repeated manual calls for routine messages and follow-up.",
    Icon: UsersRound,
  },
];

function SmartTechnologyDashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[34rem] pb-6">
      <div
        aria-hidden="true"
        className="absolute -right-4 top-[8%] h-28 w-28 rounded-full bg-[#F3C844]/30 blur-2xl sm:h-40 sm:w-40"
      />
      <div className="relative rounded-[1.4rem] border-[7px] border-[#302D29] bg-[#302D29] p-1 shadow-[0_28px_70px_rgba(34,34,34,0.22)]">
        <div
          role="img"
          aria-label="8am smart technology dashboard preview for automated calls, attendance follow-up, and complaints"
          className="aspect-[16/10] overflow-hidden rounded-[0.8rem] bg-[#FCFBF8]"
        >
          <div className="flex items-center justify-between border-b border-[#EEE8DC] bg-white px-3 py-2.5 sm:px-5 sm:py-3">
            <span className="flex items-center gap-2 text-[10px] font-bold text-[#222222] sm:text-xs">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F3C844]">
                <AudioLines aria-hidden="true" className="h-4 w-4" />
              </span>
              8am Smart Call Desk
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FBF8F1] text-[9px] font-semibold text-[#74652F]">
              AI
            </span>
          </div>
          <div className="grid h-[calc(100%-3.25rem)] grid-cols-[2.4rem_1fr]">
            <aside
              aria-hidden="true"
              className="flex flex-col items-center gap-4 border-r border-[#EEE8DC] bg-[#FBF8F1] py-4 text-[#8C8372]"
            >
              {[AudioLines, PhoneCall, CalendarX, MessageSquareWarning].map(
                (Icon, index) => (
                  <span
                    key={index}
                    className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                      index === 0 ? "bg-[#F3C844] text-[#222222]" : ""
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                ),
              )}
            </aside>
            <div className="min-w-0 p-3 sm:p-5">
              <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-[#927000]">
                INTELLIGENT SCHOOL AUTOMATION
              </p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#222222] sm:text-base">
                  Call follow-up
                </p>
                <span className="rounded-full bg-[#FFF4D6] px-2 py-1 text-[8px] font-semibold text-[#74652F] sm:text-[9px]">
                  ORGANIZED
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { label: "Reminders", Icon: PhoneCall },
                  { label: "Absences", Icon: CalendarX },
                  { label: "Complaints", Icon: MessageSquareWarning },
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
                      Follow-up
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-xl border border-[#EEE8DC] bg-white p-2.5 sm:p-3">
                <div className="mb-1.5 flex items-center justify-between">
                  <p className="text-[9px] font-semibold text-[#222222] sm:text-[10px]">
                    School call activity
                  </p>
                  <span className="text-[8px] text-[#927000]">Overview</span>
                </div>
                {[
                  { label: "Reminder and school update", Icon: PhoneCall },
                  { label: "Student absence follow-up", Icon: CalendarX },
                  {
                    label: "Parent complaint follow-up",
                    Icon: MessageSquareWarning,
                  },
                ].map(({ label, Icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 border-t border-[#F1EDE5] py-1.5 first:border-0"
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[#927000]"
                    />
                    <span className="min-w-0 flex-1 truncate text-[8px] text-[#57534E] sm:text-[9px]">
                      {label}
                    </span>
                    <CheckCircle2
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[#927000]"
                    />
                  </div>
                ))}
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
          <PhoneCall aria-hidden="true" className="h-4 w-4" />
        </span>
        <span>
          <span className="block text-[9px] font-semibold text-[#222222] sm:text-[10px]">
            Routine reminders
          </span>
          <span className="mt-0.5 block text-[8px] text-[#746A55] sm:text-[9px]">
            Timely parent calls
          </span>
        </span>
      </div>
      <div className="absolute -right-1 bottom-[13%] flex items-center gap-2 rounded-xl border border-white bg-white/95 px-3 py-2 shadow-lg sm:-right-4 sm:gap-3 sm:px-4 sm:py-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF4D6] text-[#927000]">
          <MessageSquareWarning
            aria-hidden="true"
            className="h-4 w-4"
          />
        </span>
        <span>
          <span className="block text-[9px] font-semibold text-[#222222] sm:text-[10px]">
            Parent concerns
          </span>
          <span className="mt-0.5 block text-[8px] text-[#746A55] sm:text-[9px]">
            Follow-up organized
          </span>
        </span>
      </div>
    </div>
  );
}

export default function SmartTechnologyFeaturePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#FBF8F1] home-warm-background">
        <div className="relative mx-auto grid min-h-[calc(100svh-3.5rem)] max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-8 md:px-8 md:py-14">
          <div className="relative z-10">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              SMART SCHOOL TECHNOLOGY
            </p>
            <h1 className="max-w-xl font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl lg:text-6xl">
              Smarter Follow-Up. More Time for School Teams.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Use AI-powered calling for reminders, student absence follow-up,
              and complaint handling. Keep routine calls organized and parents
              informed.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#smart-technology-intro"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
              >
                Explore Smart Technology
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
              Timely Calls. Organized Follow-Up.
            </p>
          </div>
          <SmartTechnologyDashboardPreview />
        </div>
      </section>

      <section
        id="smart-technology-intro"
        className="scroll-mt-20 bg-white py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              INTELLIGENT SCHOOL AUTOMATION
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              Helpful Calls for Everyday School Communication.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Schools make routine calls to share updates, follow up on
              absences, and respond to parent concerns. 8am helps organize these
              follow-ups through automated voice communication.
            </p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {AUTOMATION_HIGHLIGHTS.slice(0, 3).map(({ Icon, ...highlight }) => (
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
          id={`smart-technology-capability-${index + 1}`}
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

      <section className="home-warm-background bg-[#FBF8F1] py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              CONNECTED FOLLOW-UP
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              Keep School Follow-Up Clear and Organized.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Bring routine calls, attendance responses, and complaint
              follow-up into a connected experience for school teams.
            </p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AUTOMATION_HIGHLIGHTS.map(({ Icon, ...highlight }) => (
              <article
                key={highlight.title}
                className="rounded-2xl border border-[#E8E2D3] bg-white p-5"
              >
                <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#927000]">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <h3 className="font-serif text-base font-bold text-[#222222]">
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
            SIMPLIFY SCHOOL FOLLOW-UP
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Make Everyday School Follow-Up Easier with 8am.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Connect reminders, student absence follow-up, and complaint
            handling through one organized voice communication experience.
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
