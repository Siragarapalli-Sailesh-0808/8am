"use client";

import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Bell,
  BookOpen,
  BookOpenCheck,
  Bus,
  CalendarCheck,
  ChartNoAxesCombined,
  ClipboardList,
  Clock3,
  ContactRound,
  CreditCard,
  Megaphone,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

function CategoryPill({
  Icon,
  label,
}: {
  Icon?: LucideIcon;
  label: string;
}) {
  return (
    <span className="inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full border border-[#E8E2D3] bg-white px-4 text-xs font-medium tracking-[-0.01em] text-[#222222] shadow-[0_6px_18px_rgba(34,34,34,0.06)] sm:h-12 sm:px-5 sm:text-sm lg:h-[58px] lg:gap-3 lg:px-6 lg:text-base">
      {Icon && (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000] lg:h-9 lg:w-9">
          <Icon aria-hidden="true" className="h-3.5 w-3.5 lg:h-4 lg:w-4" strokeWidth={1.85} />
        </span>
      )}
      <span className="whitespace-nowrap">{label}</span>
    </span>
  );
}

function IconBadge({ Icon, accent = false }: { Icon: LucideIcon; accent?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border shadow-[0_6px_18px_rgba(34,34,34,0.06)] sm:h-12 sm:w-12 lg:h-[58px] lg:w-[58px] ${
        accent
          ? "border-[#E0AB20] bg-[#F3C844] text-[#222222]"
          : "border-[#E8E2D3] bg-white text-[#927000]"
      }`}
    >
      <Icon className="h-4 w-4 lg:h-5 lg:w-5" strokeWidth={1.85} />
    </span>
  );
}

const COMPACT_PILLS: { Icon: LucideIcon; label: string }[] = [
  { Icon: Users, label: "Admissions" },
  { Icon: CreditCard, label: "Fees & Receipts" },
  { Icon: Bus, label: "Transport" },
  { Icon: CalendarCheck, label: "Attendance" },
  { Icon: BookOpenCheck, label: "LMS" },
  { Icon: ChartNoAxesCombined, label: "Grade Book" },
  { Icon: Sparkles, label: "AI Review" },
  { Icon: ClipboardList, label: "Custom Forms" },
];

/**
 * Scroll-scrubbed phone + converging category pills section matching
 * Zenda's 1440px desktop proportions (~374x772 phone, ~124px pills,
 * 4 alternating horizontal screen rows, and ~128px vertical spacing).
 */
export default function SchoolJuggleShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Heading reveal & subtle separation above phone
  const headingOpacity = useTransform(scrollYProgress, [0.06, 0.32], [0.15, 1]);
  const headingY = useTransform(scrollYProgress, [0.06, 0.34], [64, 0]);
  const subtitleOpacity = useTransform(scrollYProgress, [0.14, 0.36], [0, 1]);

  // Row 1 (outermost tilted top cards): spread outward & tilted -> settled inward at 0deg
  const leftRow1X = useTransform(scrollYProgress, [0.08, 0.56], [-110, 24]);
  const leftRow1Rot = useTransform(scrollYProgress, [0.08, 0.52], [-11, 0]);

  const rightRow1X = useTransform(scrollYProgress, [0.08, 0.56], [110, -24]);
  const rightRow1Rot = useTransform(scrollYProgress, [0.08, 0.52], [11, 0]);

  // Rows 2-4: remain horizontal (0deg) and converge smoothly behind the phone bezel
  const leftRow2X = useTransform(scrollYProgress, [0.14, 0.62], [-72, 40]);
  const leftRow3X = useTransform(scrollYProgress, [0.16, 0.64], [-86, 36]);
  const leftRow4X = useTransform(scrollYProgress, [0.18, 0.66], [-72, 46]);

  const rightRow2X = useTransform(scrollYProgress, [0.14, 0.62], [72, -40]);
  const rightRow3X = useTransform(scrollYProgress, [0.16, 0.64], [86, -36]);
  const rightRow4X = useTransform(scrollYProgress, [0.18, 0.66], [72, -46]);

  // 4 inner screen card rows: subtle alternating horizontal scrubbed travel
  const innerRow1X = useTransform(scrollYProgress, [0.16, 0.64], [-58, 0]);
  const innerRow2X = useTransform(scrollYProgress, [0.16, 0.64], [56, 0]);
  const innerRow3X = useTransform(scrollYProgress, [0.22, 0.72], [58, 0]);
  const innerRow4X = useTransform(scrollYProgress, [0.22, 0.74], [-52, 0]);

  const motionOff = Boolean(prefersReducedMotion);

  return (
    <section
      ref={sectionRef}
      id="school-connected-showcase"
      className="w-full scroll-mt-14 overflow-hidden border-b border-[#E8E2D3]/70 bg-white py-12 sm:py-16 lg:py-20"
    >
      {/* Centered Heading Block */}
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <m.h2
          style={{
            fontFamily: "var(--font-serif)",
            ...(motionOff ? {} : { opacity: headingOpacity, y: headingY }),
          }}
          className="text-3xl font-bold leading-tight tracking-tight text-[#222222] sm:text-4xl lg:text-[2.75rem]"
        >
          You run the school—8am connects the rest.
        </m.h2>
        <m.p
          style={motionOff ? undefined : { opacity: subtitleOpacity }}
          className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base lg:text-lg"
        >
          Admissions, fees, transport, learning, and parent updates in one place.
        </m.p>
      </div>

      {/* Center iPhone + 4 Flanking Rows Composition */}
      <div className="relative mx-auto mt-8 flex max-w-6xl items-center justify-center px-4 sm:mt-10 lg:min-h-[490px] lg:px-8">
        {/* Left Flanking Pill Cluster (Behind Phone z-10) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-1/2 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-3.5 pr-[110px] lg:flex"
        >
          <m.div
            style={motionOff ? undefined : { x: leftRow1X, rotate: leftRow1Rot }}
            className="flex items-center justify-end gap-3 pr-24"
          >
            <CategoryPill Icon={Users} label="Admissions" />
          </m.div>

          <m.div
            style={motionOff ? undefined : { x: leftRow2X }}
            className="flex items-center justify-end gap-3 pr-4"
          >
            <CategoryPill Icon={CalendarCheck} label="Attendance" />
            <IconBadge Icon={Bus} accent />
          </m.div>

          <m.div
            style={motionOff ? undefined : { x: leftRow3X }}
            className="flex items-center justify-end gap-3 pr-10"
          >
            <IconBadge Icon={Bell} />
            <CategoryPill Icon={Bus} label="Transport" />
          </m.div>

          <m.div
            style={motionOff ? undefined : { x: leftRow4X }}
            className="flex items-center justify-end gap-3 pr-2"
          >
            <CategoryPill Icon={ContactRound} label="HR & Payroll" />
            <IconBadge Icon={BookOpen} />
            <CategoryPill Icon={BookOpenCheck} label="LMS" />
          </m.div>
        </div>

        {/* Right Flanking Pill Cluster (Behind Phone z-10) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 right-0 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-3.5 pl-[110px] lg:flex"
        >
          <m.div
            style={motionOff ? undefined : { x: rightRow1X, rotate: rightRow1Rot }}
            className="flex items-center justify-start gap-3 pl-20"
          >
            <CategoryPill Icon={CreditCard} label="Fees & Receipts" />
          </m.div>

          <m.div
            style={motionOff ? undefined : { x: rightRow2X }}
            className="flex items-center justify-start gap-3 pl-4"
          >
            <IconBadge Icon={Sparkles} accent />
            <CategoryPill Icon={Megaphone} label="Communication" />
          </m.div>

          <m.div
            style={motionOff ? undefined : { x: rightRow3X }}
            className="flex items-center justify-start gap-3 pl-10"
          >
            <CategoryPill Icon={ChartNoAxesCombined} label="Grade Book" />
            <IconBadge Icon={Clock3} />
          </m.div>

          <m.div
            style={motionOff ? undefined : { x: rightRow4X }}
            className="flex items-center justify-start gap-3 pl-2"
          >
            <CategoryPill Icon={Sparkles} label="AI Review" />
            <CategoryPill Icon={ClipboardList} label="Custom Forms" />
          </m.div>
        </div>

        {/* Center iPhone Frame (Foreground z-20 — compact sleek proportions) */}
        <div
          role="img"
          aria-label="8am connected mobile experience showing fees, transport, attendance, and grades"
          className="relative z-20 h-[430px] w-[216px] shrink-0 rounded-[34px] border-[2px] border-[#9C968A] bg-[#151515] p-[8px] shadow-[0_24px_60px_rgba(34,34,34,0.18)] sm:h-[480px] sm:w-[240px] sm:rounded-[38px] sm:p-[9px] lg:h-[528px] lg:w-[264px] lg:rounded-[42px] lg:p-[10px]"
        >
          {/* Inner Clipped Screen */}
          <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[26px] bg-[#FAF8F4] sm:rounded-[29px] lg:rounded-[32px]">
            {/* Top iPhone Notch */}
            <div className="flex shrink-0 justify-center pt-2 lg:pt-2.5">
              <span
                aria-hidden="true"
                className="h-[14px] w-[72px] rounded-full bg-[#151515] sm:h-[16px] sm:w-[82px] lg:h-[18px] lg:w-[92px]"
              />
            </div>

            {/* 4 Compact Scrolling Pill Cards Inside Screen */}
            <div className="flex flex-1 flex-col justify-center gap-2.5 px-2.5 py-3 sm:gap-3 lg:px-3">
              {/* Row 1: slides Left -> Right */}
              <m.div
                style={motionOff ? undefined : { x: innerRow1X }}
                className="flex items-center gap-2"
              >
                <div className="flex h-[58px] w-[138px] shrink-0 flex-col justify-between rounded-2xl bg-gradient-to-br from-[#F3C844] to-[#E0AB20] px-3.5 py-2.5 text-[#222222] sm:h-[66px] sm:w-[154px] sm:px-4 sm:py-3 lg:h-[72px] lg:w-[170px]">
                  <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/85 px-1.5 py-0.5 text-[7.5px] font-bold uppercase tracking-wider text-[#927000] lg:text-[8px]">
                    <CreditCard aria-hidden="true" className="h-2.5 w-2.5" />
                    86% Paid
                  </span>
                  <span className="text-xs font-bold leading-tight tracking-tight sm:text-sm lg:text-[15px]">
                    Fees
                  </span>
                </div>
                <div className="h-[58px] flex-1 rounded-2xl bg-[#EFE7D0] sm:h-[66px] lg:h-[72px]" />
              </m.div>

              {/* Row 2 & 3: alternating slides */}
              <div className="flex flex-col gap-2">
                <m.div
                  style={motionOff ? undefined : { x: innerRow2X }}
                  className="flex items-center justify-end gap-2"
                >
                  <div className="h-[68px] w-[38px] shrink-0 rounded-2xl bg-[#FFF4D6] sm:h-[76px] lg:h-[84px] lg:w-[44px]" />
                  <div className="flex h-[68px] w-[150px] shrink-0 flex-col justify-between rounded-2xl bg-gradient-to-br from-[#2B2720] to-[#151515] px-4 py-2.5 text-white sm:h-[76px] sm:w-[168px] sm:py-3 lg:h-[84px] lg:w-[186px]">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-xs font-bold leading-tight tracking-tight sm:text-sm lg:text-[15px]">
                        Transport
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F3C844] text-[#222222] lg:h-7 lg:w-7">
                        <Bus aria-hidden="true" className="h-3 w-3 lg:h-3.5 lg:w-3.5" />
                      </span>
                    </div>
                    <span className="text-[8.5px] font-medium text-[#F3C844] sm:text-[9.5px] lg:text-[10px]">
                      Live GPS &amp; RFID
                    </span>
                  </div>
                </m.div>

                <m.div
                  style={motionOff ? undefined : { x: innerRow3X }}
                  className="flex items-center justify-end gap-2"
                >
                  <div className="h-[58px] w-[38px] shrink-0 rounded-2xl bg-[#E8DEC3] sm:h-[66px] lg:h-[72px] lg:w-[44px]" />
                  <div className="flex h-[58px] w-[142px] shrink-0 flex-col justify-between rounded-2xl bg-gradient-to-br from-[#E0AB20] to-[#B88912] px-3.5 py-2.5 text-white sm:h-[66px] sm:w-[158px] sm:px-4 sm:py-3 lg:h-[72px] lg:w-[174px]">
                    <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/20 px-1.5 py-0.5 text-[7.5px] font-semibold uppercase tracking-wider text-white lg:text-[8px]">
                      <CalendarCheck aria-hidden="true" className="h-2.5 w-2.5" />
                      94.8% Present
                    </span>
                    <span className="text-xs font-bold leading-tight tracking-tight sm:text-sm lg:text-[15px]">
                      Attendance
                    </span>
                  </div>
                </m.div>
              </div>

              {/* Row 4: bottom pill */}
              <m.div
                style={motionOff ? undefined : { x: innerRow4X }}
                className="flex items-center gap-2"
              >
                <div className="flex h-[56px] w-[134px] shrink-0 flex-col justify-center rounded-2xl border border-[#E8D99F] bg-[#FFF4D6] px-3.5 text-[#222222] sm:h-[62px] sm:w-[148px] sm:px-4 lg:h-[68px] lg:w-[164px]">
                  <span className="text-[7.5px] font-bold uppercase tracking-widest text-[#927000] lg:text-[8px]">
                    Academics
                  </span>
                  <span className="mt-0.5 text-xs font-bold leading-tight tracking-tight sm:text-sm lg:text-[15px]">
                    Grade Book
                  </span>
                </div>
                <div className="h-[56px] flex-1 rounded-2xl bg-[#F3C844]/65 sm:h-[62px] lg:h-[68px]" />
              </m.div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Wrapped Pills on Mobile / Tablet Below Desktop */}
      <div className="mx-auto mt-6 flex max-w-xl flex-wrap items-center justify-center gap-2 px-5 lg:hidden">
        {COMPACT_PILLS.map(({ Icon, label }) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E2D3] bg-white px-3 py-1.5 text-[11px] font-medium text-[#222222] shadow-[0_4px_12px_rgba(34,34,34,0.05)]"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000]">
              <Icon aria-hidden="true" className="h-3 w-3" />
            </span>
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}
