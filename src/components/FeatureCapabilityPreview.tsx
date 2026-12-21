"use client";

import { m } from "framer-motion";
import { Bell, BookOpen, Check, FileText, Link2, PhoneCall, Send, UserRound, Users } from "lucide-react";
import { CountUp, ScrollReveal } from "@/components/MotionPrimitives";
import type { FeaturePreviewScene } from "@/lib/featurePageDesigns";

function BusGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 6v6M16 6v6M2 12h20M4 17h16a2 2 0 0 0 2-2V7a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v8a2 2 0 0 0 2 2Z" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}

function WaveformBars({
  heights,
  width,
  height,
  barWidth,
  highlightRange,
  className,
}: {
  heights: number[];
  width: number;
  height: number;
  barWidth: number;
  highlightRange: [number, number];
  className: string;
}) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} aria-hidden="true">
      {heights.map((barHeight, index) => (
        <m.rect
          key={index}
          x={4 + index * 19.5}
          y={(height - barHeight) / 2}
          width={barWidth}
          height={barHeight}
          rx={barWidth / 2}
          fill={
            index >= highlightRange[0] && index <= highlightRange[1]
              ? "#E0B100"
              : "#E5D7AA"
          }
          style={{ transformOrigin: "50% 50%", transformBox: "fill-box" }}
          animate={{ scaleY: [0.82, 1.08, 0.88] }}
          transition={{
            duration: 1.8 + (index % 3) * 0.25,
            repeat: Infinity,
            repeatType: "mirror",
            delay: index * 0.08,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}

function SceneContent({ scene }: { scene: FeaturePreviewScene }) {
  switch (scene.kind) {
    case "overview":
      return (
        <div className="grid gap-x-5 gap-y-5 sm:grid-cols-3">
          {scene.labels.map((label, index) => (
            <div
              key={label}
              className="flex min-h-36 flex-col justify-between border-b border-[#D8D1C4] pb-4 sm:min-h-48"
            >
              <span className="font-serif text-4xl font-light tracking-tight text-[#D8C78D] sm:text-5xl">
                0{index + 1}
              </span>
              <div className="my-4 h-2 bg-[#E8E2D3]">
                <span
                  className="block h-full bg-[#E0B100]"
                  style={{ width: `${72 - index * 14}%` }}
                />
              </div>
              <p className="max-w-40 text-sm font-semibold leading-snug text-[#403B32]">
                {label}
              </p>
            </div>
          ))}
        </div>
      );
    case "network":
      return (
        <svg viewBox="0 0 480 190" className="h-48 w-full" aria-hidden="true">
          <path d="M240 44v46M240 90H100m140 0h140M100 90v35m140-35v35m140-35v35" stroke="#D8C78D" strokeWidth="2" />
          {[100, 240, 380].map((x, index) => (
            <g key={x}>
              {index === 1 && (
                <>
                  <circle cx={x} cy="37" r="23" fill="#F3C844" />
                  <path
                    d={`M${x - 8} 44V31h16v13M${x - 4} 35h2m4 0h2m-8 4h2m4 0h2M${x - 2} 44v-4h4v4`}
                    fill="none"
                    stroke="#927000"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </>
              )}
              <circle cx={x} cy="125" r="5" fill="#927000" />
              <text x={x} y="153" textAnchor="middle" fill="#57534E" fontSize="10">{scene.labels[index]}</text>
            </g>
          ))}
        </svg>
      );
    case "calendar":
      return (
        <div className="mx-auto max-w-[20rem] p-1">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#403B32]">{scene.title}</span>
            <span className="text-[9px] text-[#927000]">Academic year</span>
          </div>
          <div className="mb-2 grid grid-cols-7 gap-1">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
              <span key={`${day}-${index}`} className="text-center text-[8px] font-semibold text-[#8C8372]">{day}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 28 }, (_, index) => (
              <span
                key={index}
                className={`relative flex aspect-square items-center justify-center text-[9px] ${
                  [4, 12, 19, 25].includes(index)
                    ? "font-bold text-[#222222] after:absolute after:bottom-1 after:h-1 after:w-1 after:rounded-full after:bg-[#927000]"
                    : "text-[#746A55]"
                }`}
              >
                {index + 1}
              </span>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {scene.labels.map((label) => (
              <span key={label} className="rounded-full bg-[#FBF8F1] px-2 py-1 text-[8px] text-[#746A55]">{label}</span>
            ))}
          </div>
        </div>
      );
    case "table":
      return (
        <div>
          <div className="grid grid-cols-3 gap-2 border-b border-[#D8D1C4] px-3 py-3">
            {scene.labels.map((label) => (
              <span key={label} className="truncate text-[9px] font-semibold text-[#746A55]">{label}</span>
            ))}
          </div>
          {["Record 01", "Record 02", "Record 03"].map((record, row) => (
            <div key={record} className="grid grid-cols-3 items-center gap-2 border-b border-[#EEE8DC] px-3 py-3 last:border-0">
              <span className="text-[9px] font-medium text-[#403B32]">{record}</span>
              <span className="h-1.5 bg-[#F3F0E8]">
                <span className="block h-full w-3/4 bg-[#D9BF6E]" />
              </span>
              <span className={`justify-self-start rounded-full px-2 py-1 text-[8px] ${row === 1 ? "bg-[#FFF4D6] text-[#927000]" : "bg-[#F5F7F1] text-[#55724C]"}`}>
                {row === 1 ? "Review" : "Ready"}
              </span>
            </div>
          ))}
        </div>
      );
    case "profile": {
      const [facultyLabel, adminLabel, supportLabel] = scene.labels;
      const staffCards = [
        {
          initials: "KR",
          name: "Kavita Rao",
          role: "Science Lead",
          dept: facultyLabel,
          avatarClass: "bg-[#222222] text-[#F3C844]",
          pillClass: "bg-[#FFF4D6] text-[#927000]",
        },
        {
          initials: "SM",
          name: "Suresh Menon",
          role: "Office Admin",
          dept: adminLabel,
          avatarClass: "bg-[#FFF4D6] text-[#927000]",
          pillClass: "bg-[#F8F6F0] text-[#57534E]",
        },
        {
          initials: "NV",
          name: "Neha Verma",
          role: "Lab Support",
          dept: supportLabel,
          avatarClass: "bg-[#F5F7F1] text-[#55724C]",
          pillClass: "bg-[#F5F7F1] text-[#55724C]",
        },
      ];

      return (
        <div className="space-y-3 py-1">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E8E2D3] bg-white px-3.5 py-2.5 shadow-[0_4px_12px_rgba(64,59,50,0.03)]">
            <div className="flex items-center gap-2 text-[9.5px] text-[#746A55]">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#927000]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <span>{scene.title} · Search by name or role</span>
            </div>
            <span className="rounded-full bg-[#FFF4D6] px-2 py-0.5 text-[8px] font-semibold text-[#927000]">
              48 staff
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {staffCards.map((member) => (
              <div
                key={member.name}
                className="flex flex-col items-center rounded-2xl border border-[#E8E2D3] bg-white p-3 text-center shadow-[0_6px_16px_rgba(64,59,50,0.04)] sm:p-3.5"
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-[10px] font-bold ${member.avatarClass}`}
                >
                  {member.initials}
                </span>
                <p className="mt-2.5 truncate text-[10px] font-bold text-[#222222]">
                  {member.name}
                </p>
                <p className="mt-0.5 truncate text-[8px] text-[#746A55]">
                  {member.role}
                </p>
                <span className={`mt-2.5 rounded-full px-2 py-0.5 text-[7.5px] font-semibold ${member.pillClass}`}>
                  {member.dept}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "family": {
      const [student, guardian, classSection] = scene.labels;

      return (
        <div className="mx-auto max-w-[30rem] py-5 sm:py-8">
          <div className="relative grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2 sm:gap-6">
            <span
              aria-hidden="true"
              className="absolute left-[18%] right-[18%] top-8 h-px bg-[#D8C78D] sm:top-10"
            />
            <div className="relative flex min-w-0 flex-col items-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000] ring-8 ring-[#FFF4D6]/40 sm:h-20 sm:w-20">
                <UserRound aria-hidden="true" className="h-7 w-7 sm:h-8 sm:w-8" />
              </span>
              <span className="mt-4 text-xs font-semibold text-[#403B32] sm:text-sm">
                {student}
              </span>
              <span className="mt-1 text-[9px] text-[#8C8372]">Student record</span>
            </div>
            <span className="relative z-10 mt-5 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#927000] shadow-sm sm:mt-7">
              <Link2 aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
            <div className="relative flex min-w-0 flex-col items-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F7F1] text-[#55724C] ring-8 ring-[#F5F7F1]/50 sm:h-20 sm:w-20">
                <UserRound aria-hidden="true" className="h-7 w-7 sm:h-8 sm:w-8" />
              </span>
              <span className="mt-4 text-xs font-semibold text-[#403B32] sm:text-sm">
                {guardian}
              </span>
              <span className="mt-1 text-[9px] text-[#8C8372]">Family contact</span>
            </div>
          </div>
          <div className="mt-7 flex justify-center">
            <span className="inline-flex items-center gap-2 border-b border-[#D8D1C4] px-3 py-2 text-[10px] font-medium text-[#746A55] sm:text-xs">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#E0B100]" />
              {classSection}
            </span>
          </div>
        </div>
      );
    }
    case "fee-plan":
      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-white/80 p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#EEE8DC] pb-4">
            <div>
              <p className="text-[9px] font-semibold tracking-[0.16em] text-[#927000]">
                PLAN BUILDER
              </p>
              <p className="mt-1 text-sm font-bold text-[#403B32]">
                {scene.title}
              </p>
            </div>
            <span className="rounded-full bg-[#F5F7F1] px-2.5 py-1 text-[8px] font-semibold text-[#55724C]">
              Class-based
            </span>
          </div>
          <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,0.8fr)] gap-2 border-b border-[#D8D1C4] pb-2 text-[8px] font-semibold uppercase tracking-wide text-[#746A55] sm:grid-cols-[1.3fr_1fr_1fr] sm:gap-3">
            <span>Fee type</span>
            <span>Plan</span>
            <span>Academic year</span>
          </div>
          <div>
            {scene.labels.map((label) => (
              <div
                key={label}
                className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,0.8fr)] items-center gap-2 border-b border-[#EEE8DC] py-3 last:border-0 sm:grid-cols-[1.3fr_1fr_1fr] sm:gap-3"
              >
                <span className="min-w-0 text-[10px] font-medium text-[#403B32] sm:text-xs">
                  {label}
                </span>
                <span className="flex items-center gap-1 text-[8px] text-[#55724C] sm:text-[9px]">
                  <Check aria-hidden="true" className="h-3 w-3 shrink-0" />
                  Assigned
                </span>
                <span className="flex items-center gap-1 text-[8px] text-[#55724C] sm:text-[9px]">
                  <Check aria-hidden="true" className="h-3 w-3 shrink-0" />
                  Linked
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 border-t border-[#D8D1C4] pt-3 text-center text-[9px] text-[#746A55]">
            Fee types organized by class and academic year
          </div>
        </div>
      );
    case "approval-board": {
      const [requestLabel, reviewLabel, approvedLabel] = scene.labels;
      const stages = [
        {
          label: requestLabel,
          detail: "Logged",
          badgeClass: "bg-[#FFF4D6] text-[#927000]",
        },
        {
          label: reviewLabel,
          detail: "Principal",
          badgeClass: "bg-[#FFF4D6] text-[#927000]",
        },
        {
          label: approvedLabel,
          detail: "Synced",
          badgeClass: "bg-[#222222] text-[#F3C844]",
        },
      ];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-white p-4 shadow-[0_6px_18px_rgba(64,59,50,0.04)] sm:p-5">
          <div className="flex items-center justify-between gap-2 border-b border-[#EEE8DC] pb-3.5">
            <div>
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                {scene.title}
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#222222]">
                Sibling Concession · 15% Tuition Waiver
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F7F1] px-2.5 py-1 text-[8px] font-semibold text-[#55724C]">
              <Check aria-hidden="true" className="h-3 w-3" />
              {approvedLabel}
            </span>
          </div>

          <div className="relative my-4 grid grid-cols-3 gap-2">
            <span
              aria-hidden="true"
              className="absolute left-[16%] right-[16%] top-4 h-0.5 bg-[#E0B100]"
            />
            {stages.map((stage, index) => (
              <div
                key={stage.label}
                className="relative flex flex-col items-center text-center"
              >
                <span
                  className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold shadow-xs ${stage.badgeClass}`}
                >
                  {index === 2 ? (
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                  ) : (
                    `0${index + 1}`
                  )}
                </span>
                <p className="mt-2 text-[10px] font-bold text-[#222222]">
                  {stage.label}
                </p>
                <p className="text-[8px] text-[#746A55]">{stage.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8D79E] bg-[#FFFBF0] px-3.5 py-2.5">
            <span className="text-[9.5px] font-semibold text-[#403B32]">
              Approved concession linked to student fee record
            </span>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[8px] font-bold text-[#927000]">
              Term 2 updated
            </span>
          </div>
        </div>
      );
    }
    case "attendance": {
      const weekdays = ["M", "T", "W", "T", "F", "S", "S"];
      const attendance = [0, 0, 1, 0, 2, 3, 3];
      const statusColors = [
        "bg-[#78916B]",
        "bg-[#E0B100]",
        "bg-[#C98563]",
      ];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-white/80 p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#EEE8DC] pb-4">
            <div>
              <p className="text-[9px] font-semibold tracking-[0.16em] text-[#927000]">
                STAFF ATTENDANCE
              </p>
              <p className="mt-1 text-sm font-bold text-[#403B32]">
                {scene.title}
              </p>
            </div>
            <span className="rounded-full bg-[#F5F7F1] px-2.5 py-1 text-[8px] font-semibold text-[#55724C]">
              Today
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Check-in", time: "08:15 AM" },
              { label: "Check-out", time: "04:10 PM" },
            ].map(({ label, time }) => (
              <div key={label} className="rounded-xl bg-[#F8F6F0] p-3">
                <p className="text-[8px] font-semibold uppercase tracking-wide text-[#746A55]">
                  {label}
                </p>
                <p className="mt-2 text-base font-semibold text-[#403B32] sm:text-lg">
                  {time}
                </p>
                <p className="mt-1 text-[8px] text-[#55724C]">Recorded</p>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-[#EEE8DC] pt-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[10px] font-semibold text-[#403B32]">
                Monthly attendance
              </p>
              <span className="text-[8px] text-[#8C8372]">This month</span>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {weekdays.map((day, index) => (
                <div
                  key={`${day}-${index}`}
                  className="flex flex-col items-center gap-1.5"
                >
                  <span className="text-[8px] text-[#8C8372]">{day}</span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      attendance[index] === 3
                        ? "bg-[#EEE8DC]"
                        : statusColors[attendance[index]]
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#EEE8DC] pt-3">
              {scene.labels.map((label, index) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 text-[8px] text-[#746A55]"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${statusColors[index]}`}
                  />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      );
    }
    case "student-attendance": {
      const [presentLabel, absentLabel, trendLabel] = scene.labels;
      const days = ["M", "T", "W", "T", "F", "M", "T", "W", "T", "F"];
      const states = [0, 0, 0, 1, 0, 0, 0, 0, 1, 0];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-white p-4 shadow-[0_6px_18px_rgba(64,59,50,0.04)] sm:p-5">
          <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-[#EEE8DC] pb-3">
            <div>
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                Daily Register
              </p>
              <p className="text-xs font-bold text-[#222222]">{scene.title}</p>
            </div>
            <span className="rounded-full bg-[#F5F7F1] px-2.5 py-1 text-[8px] font-semibold text-[#55724C]">
              Class 8A · Today
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-[#F5F7F1] px-3 py-2.5">
              <p className="text-[8px] font-semibold text-[#55724C]">
                {presentLabel}
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#222222]">
                <CountUp to={38} durationMs={850} />
              </p>
            </div>
            <div className="rounded-xl bg-[#FDF2EC] px-3 py-2.5">
              <p className="text-[8px] font-semibold text-[#B85D3B]">
                {absentLabel}
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#B85D3B]">
                <CountUp to={2} durationMs={700} />
              </p>
            </div>
            <div className="rounded-xl bg-[#FFF4D6] px-3 py-2.5">
              <p className="truncate text-[8px] font-semibold text-[#927000]">
                {trendLabel}
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#222222]">
                <CountUp to={94.8} decimals={1} suffix="%" durationMs={950} />
              </p>
            </div>
          </div>

          <div className="mt-3 rounded-xl bg-[#F8F6F0] px-3 py-2.5">
            <div className="mb-2 flex items-center justify-between text-[8px]">
              <span className="font-semibold uppercase tracking-wide text-[#746A55]">
                2-week pattern
              </span>
              <span className="text-[#8C8372]">Oct 01 – Oct 12</span>
            </div>
            <div className="grid grid-cols-10 gap-1.5">
              {days.map((day, index) => (
                <div key={`${day}-${index}`} className="flex flex-col items-center gap-1">
                  <span className="text-[7.5px] text-[#8C8372]">{day}</span>
                  <m.span
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{
                      duration: 0.25,
                      delay: 0.08 + index * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`h-2.5 w-2.5 rounded-full ${
                      states[index] === 1 ? "bg-[#D4846A]" : "bg-[#78916B]"
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#F3D3C4] bg-[#FDF7F4] px-3 py-2.5">
            <div className="min-w-0">
              <p className="text-[8.5px] font-bold text-[#B85D3B]">
                Absence alert &amp; note saved
              </p>
              <p className="truncate text-[9px] text-[#57534E]">
                Parent notified · Medical leave note attached
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[7.5px] font-semibold text-[#B85D3B]">
              2 notes
            </span>
          </div>
        </div>
      );
    }
    case "chart": {
      const [collectedLabel, pendingLabel, followUpLabel] = scene.labels;
      const months = [
        { name: "Aug", height: 56, pct: "74%", current: false },
        { name: "Sep", height: 74, pct: "81%", current: false },
        { name: "Oct", height: 92, pct: "86%", current: true },
        { name: "Nov", height: 64, pct: "78%", current: false },
      ];
      const reminders = [
        {
          item: "Tuition Installment · 12 families",
          badge: "Reminder sent",
          badgeClass: "bg-[#F5F7F1] text-[#55724C]",
        },
        {
          item: "Transport Fee · 6 families",
          badge: followUpLabel,
          badgeClass: "bg-[#FFF4D6] text-[#927000]",
        },
      ];

      return (
        <div className="py-1">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                {scene.title}
              </p>
              <p className="text-xs font-bold text-[#222222]">
                <CountUp to={86} suffix="%" durationMs={900} /> {collectedLabel} · 14% {pendingLabel}
              </p>
            </div>
            <div className="flex items-center gap-3 text-[8.5px] text-[#746A55]">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#E0B100]" />
                {collectedLabel}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#E5D7AA]" />
                {pendingLabel}
              </span>
            </div>
          </div>

          <svg viewBox="0 0 360 128" className="h-32 w-full" aria-hidden="true">
            {[24, 58, 92].map((y) => (
              <line key={y} x1="12" y1={y} x2="348" y2={y} stroke="#EEE8DC" strokeWidth="1" />
            ))}
            {months.map((month, index) => {
              const x = 36 + index * 84;
              const y = 104 - month.height;

              return (
                <g key={month.name}>
                  <rect
                    x={x}
                    y={12}
                    width="44"
                    height="92"
                    rx="10"
                    fill="#F8F6F0"
                  />
                  <m.rect
                    x={x}
                    y={y}
                    width="44"
                    height={month.height}
                    rx="10"
                    fill={month.current ? "#E0B100" : "#E8D79E"}
                    style={{ transformOrigin: "50% 100%", transformBox: "fill-box" }}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.1 + index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                  <text
                    x={x + 22}
                    y={y - 5}
                    textAnchor="middle"
                    fill={month.current ? "#222222" : "#746A55"}
                    fontSize="9"
                    fontWeight="700"
                  >
                    {month.pct}
                  </text>
                  <text
                    x={x + 22}
                    y="120"
                    textAnchor="middle"
                    fill="#746A55"
                    fontSize="9"
                    fontWeight="600"
                  >
                    {month.name}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="mt-3 space-y-2 border-t border-[#D8D1C4] pt-3">
            {reminders.map((row) => (
              <div
                key={row.item}
                className="flex items-center justify-between gap-2 text-[9.5px]"
              >
                <span className="inline-flex items-center gap-2 font-medium text-[#403B32]">
                  <Bell aria-hidden="true" className="h-3.5 w-3.5 text-[#927000]" />
                  {row.item}
                </span>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[8px] font-semibold ${row.badgeClass}`}>
                  {row.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "schedule":
      return (
        <div>
          <div className="grid grid-cols-4 border-b border-[#D8D1C4]">
            <span className="p-2 text-[8px] text-[#8C8372]">TIME</span>
            {scene.labels.map((label) => <span key={label} className="truncate p-2 text-[8px] font-semibold text-[#746A55]">{label}</span>)}
          </div>
          {["09:00", "10:00", "11:00", "12:00"].map((time, row) => (
            <div key={time} className="grid grid-cols-4 border-b border-[#EEE8DC] last:border-0">
              <span className="p-2 text-[8px] text-[#8C8372]">{time}</span>
              {scene.labels.map((label, column) => (
                <span key={`${label}-${time}`} className={`m-1 border-l-2 p-2 text-[7px] ${row === column ? "border-[#D9BF6E] bg-[#FFF4D6]" : "border-transparent text-[#8C8372]"}`}>
                  {row === column ? label : ""}
                </span>
              ))}
            </div>
          ))}
        </div>
      );
    case "payment":
    case "workflow":
      return (
        <div className="p-2">
          <div className="relative flex items-center justify-between">
            <span aria-hidden="true" className="absolute left-4 right-4 top-4 h-px bg-[#D8C78D]" />
            {scene.labels.map((label, index) => (
              <div key={label} className="relative flex w-1/3 flex-col items-center text-center">
                <span className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-[9px] font-bold ${index === 2 ? "border-[#D8D1C4] bg-white text-[#8C8372]" : "border-[#E0B100] bg-[#FFF4D6] text-[#927000]"}`}>
                  {index === 2 ? "03" : "0" + (index + 1)}
                </span>
                <span className="mt-3 text-[9px] font-medium text-[#57534E]">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-[9px] font-medium tracking-wide text-[#746A55]">A clear path from request to completion</p>
        </div>
      );
    case "map": {
      const fleetRows = [
        { bus: "Bus 01", driver: "R. Sharma", route: scene.labels[0] },
        { bus: "Bus 03", driver: "M. Patel", route: scene.labels[1] },
        { bus: "Bus 04", driver: "A. Verma", route: scene.labels[2] },
      ];

      return (
        <div className="space-y-6 py-1">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                {scene.title}
              </span>
              <span className="text-[8px] font-medium text-[#746A55]">
                3 stops · Daily route
              </span>
            </div>
            <svg viewBox="0 0 480 96" className="h-24 w-full" aria-hidden="true">
              <line x1="56" y1="38" x2="424" y2="38" stroke="#D8C78D" strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" />
              <line x1="56" y1="38" x2="240" y2="38" stroke="#927000" strokeWidth="3" strokeLinecap="round" />
              {[56, 240, 424].map((x, index) => (
                <g key={x}>
                  <circle
                    cx={x}
                    cy="38"
                    r={index === 1 ? "12" : "9"}
                    fill={index === 1 ? "#F3C844" : "#FFFFFF"}
                    stroke={index === 2 ? "#78916B" : "#927000"}
                    strokeWidth="3"
                  />
                  <text
                    x={x}
                    y="38"
                    dy="3"
                    textAnchor="middle"
                    fill="#222222"
                    fontSize="8"
                    fontWeight="700"
                  >
                    {index + 1}
                  </text>
                  <text
                    x={x}
                    y="72"
                    textAnchor="middle"
                    fill="#403B32"
                    fontSize="10"
                    fontWeight="600"
                  >
                    {scene.labels[index]}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="border-t border-[#D8D1C4] pt-4">
            <div className="grid grid-cols-[0.9fr_1.1fr_1fr] gap-2 border-b border-[#D8D1C4] pb-2 text-[8px] font-semibold uppercase tracking-wider text-[#746A55]">
              <span>Bus</span>
              <span>Driver</span>
              <span>Stop focus</span>
            </div>
            {fleetRows.map((row) => (
              <div
                key={row.bus}
                className="grid grid-cols-[0.9fr_1.1fr_1fr] items-center gap-2 border-b border-[#EEE8DC] py-2.5 last:border-0"
              >
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#403B32] sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E0B100]" />
                  {row.bus}
                </span>
                <span className="truncate text-[10px] text-[#57534E] sm:text-xs">
                  {row.driver}
                </span>
                <span className="truncate text-[9px] font-medium text-[#927000] sm:text-[10px]">
                  {row.route}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "tracking": {
      const [vehicleLabel, statusLabel, nextStopLabel] = scene.labels;

      return (
        <div className="grid items-stretch gap-3.5 sm:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-between rounded-2xl border border-[#E2CFA0] bg-gradient-to-br from-[#FFFBF0] via-[#FFF6DC] to-[#FCEED0] p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#927000]">
                  RFID Smart Card
                </p>
                <p className="mt-0.5 text-xs font-bold text-[#403B32]">
                  Boarding &amp; Drop Tap
                </p>
              </div>
              <m.span
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[#927000]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8.5 16.5a5 5 0 0 1 0-9M12 19a8.5 8.5 0 0 1 0-14M15.5 14a2.5 2.5 0 0 1 0-4" />
                </svg>
              </m.span>
            </div>

            <div className="my-4 flex items-center gap-3 rounded-xl bg-white/75 p-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3C844]/35 text-[#927000]">
                <UserRound aria-hidden="true" className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold text-[#403B32]">
                  Student Pass #204
                </p>
                <p className="text-[8px] text-[#746A55]">
                  RFID tag verified
                </p>
              </div>
              <span className="rounded-full bg-[#F5F7F1] px-2 py-0.5 text-[8px] font-semibold text-[#55724C]">
                Synced
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-white/70 px-2.5 py-2">
                <p className="text-[8px] font-medium text-[#8C8372]">Boarded</p>
                <p className="mt-0.5 text-[10px] font-bold text-[#927000]">
                  07:52 AM
                </p>
              </div>
              <div className="rounded-xl bg-white/70 px-2.5 py-2">
                <p className="text-[8px] font-medium text-[#8C8372]">Dropped</p>
                <p className="mt-0.5 text-[10px] font-bold text-[#55724C]">
                  08:26 AM
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-2.5 rounded-2xl border border-[#E8E2D3] bg-[#F8F6F0] p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF4D6] text-[#927000]">
                  <BusGlyph />
                </span>
                <div>
                  <p className="text-[11px] font-bold text-[#403B32]">
                    {vehicleLabel}
                  </p>
                  <p className="text-[8px] text-[#746A55]">{statusLabel}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F7F1] px-2 py-0.5 text-[8px] font-semibold text-[#55724C]">
                <m.span
                  animate={{ scale: [1, 1.35, 1], opacity: [1, 0.45, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  className="h-1.5 w-1.5 rounded-full bg-[#55724C]"
                />
                Live
              </span>
            </div>

            <div className="rounded-xl bg-white p-3">
              <div className="flex items-center justify-between text-[9px]">
                <span className="font-medium text-[#746A55]">{nextStopLabel}</span>
                <span className="font-bold text-[#927000]">4 min</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#EEE8DC]">
                <m.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "0% 50%" }}
                  className="h-full w-2/3 rounded-full bg-[#E0B100]"
                />
              </div>
              <div className="mt-1.5 flex justify-between text-[8px] text-[#8C8372]">
                <span>Departed 07:30</span>
                <span>ETA 08:05</span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5">
              <div>
                <p className="text-[8px] uppercase tracking-wide text-[#8C8372]">
                  Onboard count
                </p>
                <p className="text-[11px] font-bold text-[#403B32]">
                  18 / 20 students
                </p>
              </div>
              <span className="rounded-full bg-[#FFF4D6] px-2 py-0.5 text-[8px] font-semibold text-[#927000]">
                RFID active
              </span>
            </div>
          </div>
        </div>
      );
    }
    case "route-alerts": {
      const [onRouteLabel, nearStopLabel, arrivedLabel] = scene.labels;
      const notifications = [
        {
          title: "Bus 03 is 3 min away",
          body: "Approaching Central Stop — ready for pickup.",
          tag: nearStopLabel,
          time: "Now",
          cardClass: "border-[#E8D79E] bg-[#FFF8E4]",
          iconClass: "bg-[#222222] text-[#F3C844]",
          pillClass: "bg-[#FFF4D6] text-[#927000]",
        },
        {
          title: "Wrong-bus flag",
          body: "Student scanned on Bus 05 instead of Bus 03.",
          tag: onRouteLabel,
          time: "8m ago",
          cardClass: "border-[#F3D3C4] bg-white",
          iconClass: "bg-[#FDF2EC] text-[#B85D3B]",
          pillClass: "bg-[#FDF2EC] text-[#B85D3B]",
        },
        {
          title: "Arrived at School Gate",
          body: "Journey update saved for parents & staff.",
          tag: arrivedLabel,
          time: "Synced",
          cardClass: "border-[#DCE5D0] bg-white",
          iconClass: "bg-[#F5F7F1] text-[#55724C]",
          pillClass: "bg-[#F5F7F1] text-[#55724C]",
        },
      ];

      return (
        <div className="mx-auto w-full max-w-[20.5rem] rounded-[1.75rem] border-[5px] border-[#302D29] bg-white p-2 shadow-[0_18px_40px_rgba(34,34,34,0.12)]">
          <div className="overflow-hidden rounded-[1.25rem] bg-[#FBF8F1] p-3">
            <div className="mb-3 flex items-center justify-between border-b border-[#E8E2D3] pb-2">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#222222] text-[8px] font-bold text-[#F3C844]">
                  8am
                </span>
                <span className="text-[9px] font-bold tracking-wide text-[#222222]">
                  {scene.title}
                </span>
              </div>
              <span className="text-[8px] font-semibold text-[#746A55]">
                07:56 AM
              </span>
            </div>

            <div className="space-y-2">
              {notifications.map((item) => (
                <div
                  key={item.title}
                  className={`rounded-xl border p-2.5 shadow-[0_2px_8px_rgba(64,59,50,0.03)] ${item.cardClass}`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${item.iconClass}`}
                      >
                        <Bell aria-hidden="true" className="h-2.5 w-2.5" />
                      </span>
                      <span className={`rounded-full px-1.5 py-0.5 text-[7px] font-semibold ${item.pillClass}`}>
                        {item.tag}
                      </span>
                    </div>
                    <span className="text-[7.5px] font-medium text-[#8C8372]">
                      {item.time}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[10px] font-bold text-[#222222]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[8.5px] leading-snug text-[#57534E]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }
    case "timeline":
      return (
        <div className="relative space-y-3 border-l border-[#D8C78D] py-2 pl-5">
          {scene.labels.map((label, index) => (
            <div key={label} className="relative flex items-center gap-3 py-2">
              <span className={`absolute -left-[1.65rem] h-3 w-3 shrink-0 rounded-full border-2 border-[#FBF8F1] ${index === 1 ? "bg-[#E0B100]" : "bg-[#D8C78D]"}`} />
              <span className="flex-1 text-[10px] font-medium text-[#403B32]">{label}</span>
              <span className="text-[8px] text-[#8C8372]">{["09:00", "10:30", "12:00"][index]}</span>
            </div>
          ))}
        </div>
      );
    case "message": {
      const [schoolLabel, classLabel, sectionLabel] = scene.labels;
      const audiences = [
        {
          label: schoolLabel,
          scope: "All students & parents",
          count: "1,240",
          active: false,
        },
        {
          label: classLabel,
          scope: "Grade 8 · All sections",
          count: "180",
          active: true,
        },
        {
          label: sectionLabel,
          scope: "Grade 8 · Section B",
          count: "42",
          active: false,
        },
      ];

      return (
        <div className="grid items-stretch gap-2.5 sm:grid-cols-[0.88fr_1.12fr]">
          <div className="flex flex-col justify-between rounded-2xl border border-[#E8E2D3] bg-white/90 p-3">
            <div className="flex items-center justify-between border-b border-[#EEE8DC] pb-2">
              <div>
                <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                  Audience
                </p>
                <p className="text-[11px] font-bold text-[#403B32]">
                  Select scope
                </p>
              </div>
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#FFF4D6] text-[#927000]">
                <Users aria-hidden="true" className="h-3 w-3" />
              </span>
            </div>

            <div className="relative mt-2.5 space-y-1.5 pl-3.5">
              <span
                aria-hidden="true"
                className="absolute bottom-3 left-[0.38rem] top-3 w-px bg-[#D8C78D]"
              />
              {audiences.map((item) => (
                <div
                  key={item.label}
                  className={`relative flex items-center justify-between gap-1.5 rounded-lg border px-2.5 py-1.5 ${
                    item.active
                      ? "border-[#E0B100] bg-[#FFFBF0]"
                      : "border-[#EEE8DC] bg-[#F8F6F0]/70"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[0.85rem] h-2 w-2 rounded-full border border-white ${
                      item.active ? "bg-[#E0B100]" : "bg-[#D8C78D]"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-[9.5px] font-bold text-[#403B32]">
                      {item.label}
                    </p>
                    <p className="truncate text-[7.5px] text-[#746A55]">
                      {item.scope}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-1.5 py-0.5 text-[7.5px] font-semibold ${
                      item.active
                        ? "bg-[#FFF4D6] text-[#927000]"
                        : "bg-white text-[#746A55]"
                    }`}
                  >
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#E8E2D3] bg-white p-3 shadow-[0_6px_18px_rgba(64,59,50,0.04)]">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#EEE8DC] pb-2">
                <div className="min-w-0">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                    {scene.title}
                  </p>
                  <p className="truncate text-[11px] font-bold text-[#403B32]">
                    Science Exhibition Notice
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#F5F7F1] px-2 py-0.5 text-[7.5px] font-semibold text-[#55724C]">
                  Ready
                </span>
              </div>

              <div className="mt-2.5 rounded-xl bg-[#F8F6F0] p-2.5">
                <div className="mb-1.5 flex flex-wrap items-center gap-1">
                  <span className="rounded-full bg-[#FFF4D6] px-2 py-0.5 text-[7.5px] font-semibold text-[#927000]">
                    To: {classLabel}
                  </span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[7.5px] text-[#746A55]">
                    App + Board
                  </span>
                </div>
                <p className="text-[9px] leading-snug text-[#57534E]">
                  Submissions open Monday at 9:00 AM in the main hall. Parents are invited from 2:00 PM.
                </p>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <span className="text-[7.5px] font-medium text-[#8C8372]">
                180 families
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#F3C844] px-2.5 py-1 text-[8.5px] font-bold text-[#222222]">
                <Send aria-hidden="true" className="h-2.5 w-2.5" />
                Publish
              </span>
            </div>
          </div>
        </div>
      );
    }
    case "notification":
      return (
        <div className="space-y-2 py-2">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] font-semibold text-[#403B32]">{scene.title}</span>
            <span className="text-[8px] text-[#8C8372]">Recent</span>
          </div>
          {scene.labels.map((label, index) => (
            <div key={label} className="flex items-center gap-3 border-b border-[#EEE8DC] py-3 last:border-0">
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${index === 2 ? "bg-[#A8C19A]" : "bg-[#E0B100]"}`} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[9px] font-semibold text-[#403B32]">{label}</span>
                <span className="mt-1 block h-1 w-3/4 rounded-full bg-[#EEE8DC]" />
              </span>
              <span className="text-[8px] text-[#8C8372]">{["Now", "1m", "3m"][index]}</span>
            </div>
          ))}
        </div>
      );
    case "sms":
      return (
        <div className="mx-auto w-full max-w-[19rem] rounded-[1.5rem] border-[5px] border-[#302D29] bg-white p-2 shadow-lg">
          <div className="overflow-hidden rounded-[1.1rem] bg-[#F8F6F0]">
            <div className="flex items-center justify-between bg-white px-3 py-2.5">
              <span className="text-[9px] font-bold text-[#403B32]">8am SMS</span>
              <span className="h-2 w-2 rounded-full bg-[#A8C19A]" />
            </div>
            <div className="space-y-2 p-3">
              {scene.labels.map((label, index) => (
                <div key={label} className={`max-w-[85%] rounded-xl px-3 py-2 text-[8px] leading-relaxed ${index === 1 ? "ml-auto bg-[#E3EEDC] text-[#3F5C36]" : "bg-white text-[#57534E]"}`}>
                  {label}
                </div>
              ))}
              <div className="flex items-center gap-2 rounded-full border border-[#EEE8DC] bg-white px-3 py-2">
                <span className="h-1.5 flex-1 rounded-full bg-[#F1EDE5]" />
                <span className="h-4 w-4 rounded-full bg-[#F3C844]" />
              </div>
            </div>
          </div>
        </div>
      );
    case "form": {
      const [studentLabel, requiredLabel, submitLabel] = scene.labels;
      const fields = [
        {
          label: studentLabel,
          placeholder: "Full name, Class & Section",
          tag: "Text",
          required: false,
        },
        {
          label: requiredLabel,
          placeholder: "Consent & emergency contact *",
          tag: "Required",
          required: true,
        },
      ];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-white p-4 shadow-[0_6px_18px_rgba(64,59,50,0.04)] sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#EEE8DC] pb-3">
            <div>
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                School Forms
              </p>
              <p className="text-xs font-bold text-[#222222]">{scene.title}</p>
            </div>
            <div className="flex items-center gap-1">
              {["Text", "Choice", "Consent"].map((type) => (
                <span
                  key={type}
                  className="rounded-full bg-[#F8F6F0] px-2 py-0.5 text-[7.5px] font-medium text-[#746A55]"
                >
                  {type}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {fields.map((field) => (
              <div
                key={field.label}
                className={`rounded-xl border px-3 py-2.5 ${
                  field.required
                    ? "border-[#E8D79E] bg-[#FFFBF0]"
                    : "border-[#EEE8DC] bg-[#FCFBF8]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[8.5px] font-semibold uppercase tracking-wide text-[#746A55]">
                    {field.label}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[7.5px] font-semibold ${
                      field.required
                        ? "bg-[#FFF4D6] text-[#927000]"
                        : "bg-white text-[#8C8372]"
                    }`}
                  >
                    {field.tag}
                  </span>
                </div>
                <p className="mt-1 text-[10px] font-medium text-[#403B32]">
                  {field.placeholder}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-3.5 flex items-center justify-between gap-2">
            <span className="text-[8.5px] text-[#8C8372]">
              Tailored for school processes
            </span>
            <span className="rounded-lg bg-[#222222] px-3.5 py-1.5 text-[8.5px] font-bold text-[#F3C844]">
              {submitLabel}
            </span>
          </div>
        </div>
      );
    }
    case "form-responses": {
      const [submittedLabel, reviewedLabel, completeLabel] = scene.labels;
      const submissions = [
        {
          form: "Field Trip Consent",
          sender: "Meera K. · Gr 5",
          status: submittedLabel,
          pillClass: "bg-[#FFF4D6] text-[#927000]",
        },
        {
          form: "Bus Stop Change",
          sender: "Arjun P. · Gr 3",
          status: reviewedLabel,
          pillClass: "bg-[#F8F6F0] text-[#57534E]",
        },
        {
          form: "Medical Info Update",
          sender: "Sana R. · Gr 7",
          status: completeLabel,
          pillClass: "bg-[#F5F7F1] text-[#55724C]",
        },
        {
          form: "Activity Preference",
          sender: "Kabir M. · Gr 6",
          status: completeLabel,
          pillClass: "bg-[#F5F7F1] text-[#55724C]",
        },
      ];

      return (
        <div className="py-1">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                {scene.title}
              </p>
              <p className="text-xs font-bold text-[#222222]">
                42 responses collected
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <span className="rounded-full bg-[#222222] px-2.5 py-1 text-[8px] font-semibold text-[#F3C844]">
                All
              </span>
              {scene.labels.map((label) => (
                <span
                  key={label}
                  className="rounded-full bg-[#F8F6F0] px-2 py-1 text-[8px] font-medium text-[#746A55]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-[#D8D1C4]">
            <div className="grid grid-cols-[1.2fr_1fr_auto] gap-2 border-b border-[#D8D1C4] py-2 text-[8px] font-semibold uppercase tracking-wider text-[#8C8372]">
              <span>Form</span>
              <span>Respondent</span>
              <span>Status</span>
            </div>
            {submissions.map((item) => (
              <div
                key={item.form}
                className="grid grid-cols-[1.2fr_1fr_auto] items-center gap-2 border-b border-[#EEE8DC] py-2.5 last:border-0"
              >
                <span className="truncate text-[10px] font-semibold text-[#222222]">
                  {item.form}
                </span>
                <span className="truncate text-[9px] text-[#746A55]">
                  {item.sender}
                </span>
                <span className={`rounded-full px-2 py-0.5 text-[8px] font-semibold ${item.pillClass}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "enquiry-form": {
      const [familyLabel, studentLabel, interestLabel] = scene.labels;
      const fields = [
        { label: familyLabel, value: "Meera Kapoor · +91 98••• 4120" },
        { label: studentLabel, value: "Rohan Kapoor · Age 10" },
        { label: interestLabel, value: "Grade 5 · 2026–27" },
      ];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-white p-4 shadow-[0_6px_18px_rgba(64,59,50,0.04)] sm:p-5">
          <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-[#EEE8DC] pb-3">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                Admission Enquiry
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#403B32]">
                {scene.title}
              </p>
            </div>
            <span className="rounded-full bg-[#FFF4D6] px-2.5 py-1 text-[8px] font-semibold text-[#927000]">
              New lead
            </span>
          </div>

          <div className="space-y-2.5">
            {fields.map((field, index) => (
              <div
                key={field.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#EEE8DC] bg-[#FBF8F1]/70 px-3 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-[8px] font-semibold uppercase tracking-wide text-[#8C8372]">
                    {field.label}
                  </p>
                  <p className="mt-0.5 truncate text-[10.5px] font-semibold text-[#403B32]">
                    {field.value}
                  </p>
                </div>
                {index === 2 && (
                  <span className="shrink-0 rounded-full bg-[#FFF4D6] px-2 py-0.5 text-[8px] font-semibold text-[#927000]">
                    Class selected
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-3.5 flex items-center justify-between gap-2 pt-1">
            <span className="text-[8.5px] font-medium text-[#746A55]">
              Contact details linked to admissions
            </span>
            <span className="rounded-lg bg-[#F3C844] px-3.5 py-1.5 text-[9px] font-bold text-[#222222]">
              Save enquiry
            </span>
          </div>
        </div>
      );
    }
    case "enrollment": {
      const [joinedLabel, classLabel, guardianLabel] = scene.labels;
      const details = [
        { label: joinedLabel, value: "04 Oct · Term 1" },
        { label: classLabel, value: "Grade 2 · Sec A" },
        { label: guardianLabel, value: "Priya Nair · +91 98••• 7731" },
      ];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-white p-4 shadow-[0_6px_18px_rgba(64,59,50,0.04)] sm:p-5">
          <div className="flex items-center justify-between gap-3 border-b border-[#EEE8DC] pb-3.5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000]">
                <UserRound aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#222222]">Aanya Nair</p>
                <p className="text-[8.5px] text-[#746A55]">
                  {scene.title} · #2026-114
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#222222] px-2.5 py-1 text-[8px] font-semibold text-[#F3C844]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F3C844]" />
              {joinedLabel}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8D79E] bg-[#FFFBF0] px-3 py-2">
            <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold text-[#927000]">
              <Link2 aria-hidden="true" className="h-3.5 w-3.5" />
              Linked from Enquiry #ENQ-042
            </span>
            <span className="text-[8px] font-medium text-[#746A55]">
              Converted in 4 days
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {details.map((item, index) => (
              <div
                key={item.label}
                className={`rounded-xl bg-[#F8F6F0] px-3 py-2.5 ${
                  index === 2 ? "col-span-2 flex items-center justify-between gap-2" : ""
                }`}
              >
                <div>
                  <p className="text-[8px] font-semibold uppercase tracking-wide text-[#8C8372]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-semibold text-[#403B32]">
                    {item.value}
                  </p>
                </div>
                {index === 2 && (
                  <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[8px] font-semibold text-[#927000]">
                    Follow-up ready
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "ai-calling": {
      const [callPlacedLabel, feedbackLabel, followUpLabel] = scene.labels;
      const waveformHeights = [10, 18, 26, 14, 28, 22, 12, 24, 30, 16, 20, 12, 22, 15];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-[#FBF8F1]/80 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 border-b border-[#E8E2D3] pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#222222] text-[#F3C844]">
                <PhoneCall aria-hidden="true" className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                  AI Voice Call
                </p>
                <p className="text-xs font-bold text-[#222222]">{scene.title}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4D6] px-2.5 py-1 text-[8px] font-semibold text-[#927000]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E0B100]" />
              {callPlacedLabel} · 09:15 AM
            </span>
          </div>

          <div className="mt-3.5 rounded-xl border border-[#EEE8DC] bg-white p-3.5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold text-[#222222]">
                  Absentee Enquiry · Grade 4
                </p>
                <p className="text-[8.5px] text-[#746A55]">
                  Automated call with guardian
                </p>
              </div>
              <span className="rounded-full bg-[#F8F6F0] px-2 py-0.5 text-[8px] font-semibold text-[#57534E]">
                01:12
              </span>
            </div>

            <WaveformBars
              heights={waveformHeights}
              width={280}
              height={38}
              barWidth={6}
              highlightRange={[4, 9]}
              className="my-3 h-9 w-full"
            />

            <p className="rounded-lg bg-[#FFFBF0] px-3 py-2 text-[9px] italic text-[#57534E]">
              &ldquo;Parent confirmed student has a mild fever and will return Thursday.&rdquo;
            </p>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-[#EEE8DC] bg-white px-3 py-2.5">
              <p className="text-[8px] font-semibold uppercase tracking-wide text-[#8C8372]">
                {feedbackLabel}
              </p>
              <p className="mt-0.5 text-[10px] font-bold text-[#55724C]">
                Helpful · 5 / 5
              </p>
            </div>
            <div className="rounded-xl border border-[#EEE8DC] bg-white px-3 py-2.5">
              <p className="text-[8px] font-semibold uppercase tracking-wide text-[#8C8372]">
                {followUpLabel}
              </p>
              <p className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-bold text-[#222222]">
                <Link2 aria-hidden="true" className="h-3 w-3 text-[#927000]" />
                Family record synced
              </p>
            </div>
          </div>
        </div>
      );
    }
    case "pipeline": {
      const steps = [
        {
          label: scene.labels[0],
          count: "12",
          note: "Inquiry logged",
          nodeClass: "border-[#E0B100] bg-[#FFF4D6] text-[#927000]",
          active: false,
          completed: true,
        },
        {
          label: scene.labels[1],
          count: "08",
          note: "Call recorded",
          nodeClass: "border-[#E0B100] bg-[#FFF4D6] text-[#927000]",
          active: false,
          completed: true,
        },
        {
          label: scene.labels[2],
          count: "05",
          note: "Campus visit",
          nodeClass: "border-[#F3C844] bg-[#F3C844] text-[#222222] ring-4 ring-[#FFF4D6]",
          active: true,
          completed: false,
        },
        {
          label: "Joined",
          count: "03",
          note: "Student enrolled",
          nodeClass: "border-[#222222] bg-[#222222] text-[#F3C844]",
          active: false,
          completed: false,
        },
      ];

      return (
        <div className="py-1">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                Enquiry Status
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#222222]">
                {scene.title}
              </p>
            </div>
            <span className="rounded-full border border-[#E8DEC0] bg-[#FFFDF7] px-2.5 py-0.5 text-[8px] font-semibold text-[#927000]">
              28 enquiries
            </span>
          </div>

          <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-2">
            <span
              aria-hidden="true"
              className="hidden sm:block absolute left-[12%] right-[12%] top-[1.125rem] h-0.5 bg-[#E8DEC0]"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute left-[12%] right-[38%] top-[1.125rem] h-0.5 bg-[#E0B100]"
            />
            {steps.map((step, index) => (
              <div
                key={step.label}
                className="relative flex flex-col items-center text-center"
              >
                <span
                  className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 text-[9.5px] font-bold ${step.nodeClass}`}
                >
                  {index === 3 ? (
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                  ) : (
                    step.count
                  )}
                </span>
                <p className="mt-2 text-[10px] font-bold text-[#222222]">
                  {step.label}
                </p>
                <p className="mt-0.5 text-[8px] text-[#746A55]">{step.note}</p>
                {step.active && (
                  <span className="mt-1.5 rounded-full bg-[#FFF4D6] px-2 py-0.5 text-[7.5px] font-semibold text-[#927000]">
                    In progress
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#EEE8DC] pt-3 text-[8.5px]">
            <span className="text-[#746A55]">
              Latest: <strong className="font-semibold text-[#222222]">Nair Family · Grade 2</strong> → <strong className="font-semibold text-[#927000]">Joined</strong>
            </span>
            <span className="rounded-full bg-[#FBF8F1] px-2 py-0.5 text-[8px] font-semibold text-[#403B32]">
              Synced
            </span>
          </div>
        </div>
      );
    }
    case "course": {
      const chapters = [
        {
          unit: scene.labels[0],
          topic: "Matter & Mixtures",
          meta: "PDF · 14 pages",
          badge: "Syllabus",
          active: true,
        },
        {
          unit: scene.labels[1],
          topic: "Motion & Forces",
          meta: "PDF · 18 pages",
          badge: "Chapter PDF",
          active: false,
        },
        {
          unit: scene.labels[2],
          topic: "Diagrams & Lab Notes",
          meta: "3 study files",
          badge: "Organized",
          active: false,
        },
      ];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-white p-4 shadow-[0_6px_18px_rgba(64,59,50,0.04)] sm:p-5">
          <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-[#EEE8DC] pb-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF4D6] text-[#927000]">
                <BookOpen aria-hidden="true" className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                  Syllabus &amp; Chapters
                </p>
                <p className="text-xs font-bold text-[#222222]">{scene.title}</p>
              </div>
            </div>
            <span className="rounded-full bg-[#F5F7F1] px-2.5 py-1 text-[8px] font-semibold text-[#55724C]">
              Grade 7 · Science
            </span>
          </div>

          <div className="space-y-2">
            {chapters.map((chapter) => (
              <div
                key={chapter.unit}
                className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 ${
                  chapter.active
                    ? "border-[#E8D79E] bg-[#FFFBF0]"
                    : "border-[#EEE8DC] bg-[#F8F6F0]/60"
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-[#927000]">
                    <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-bold text-[#222222]">
                      {chapter.unit}: {chapter.topic}
                    </p>
                    <p className="text-[8px] text-[#746A55]">{chapter.meta}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[8px] font-semibold text-[#927000]">
                  {chapter.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "lesson-plan": {
      const stages = [
        {
          step: "01",
          title: scene.labels[0],
          detail: "Objectives & syllabus slides",
          time: "10 min",
          highlight: false,
        },
        {
          step: "02",
          title: scene.labels[1],
          detail: "Guided classroom activity",
          time: "25 min",
          highlight: true,
        },
        {
          step: "03",
          title: scene.labels[2],
          detail: "Recap & key takeaways",
          time: "10 min",
          highlight: false,
        },
      ];

      return (
        <div className="py-1">
          <div className="mb-3.5 flex items-center justify-between gap-2">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                {scene.title}
              </p>
              <p className="text-xs font-bold text-[#222222]">
                Week 06 · Ecosystems Unit
              </p>
            </div>
            <span className="rounded-full bg-[#FFF4D6] px-2.5 py-1 text-[8px] font-semibold text-[#927000]">
              45 min session
            </span>
          </div>

          <div className="space-y-2.5 border-l-2 border-[#E8D79E] pl-4">
            {stages.map((stage) => (
              <div
                key={stage.step}
                className={`relative flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 ${
                  stage.highlight
                    ? "border-[#E0B100] bg-[#FFFBF0]"
                    : "border-[#EEE8DC] bg-[#F8F6F0]/70"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[1.35rem] h-3 w-3 rounded-full border-2 border-white ${
                    stage.highlight ? "bg-[#E0B100]" : "bg-[#D8C78D]"
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-[10.5px] font-bold text-[#222222]">
                    {stage.step} · {stage.title}
                  </p>
                  <p className="text-[8.5px] text-[#746A55]">{stage.detail}</p>
                </div>
                <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[8px] font-semibold text-[#57534E]">
                  {stage.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "homework": {
      const [assignedLabel, submittedLabel, reviewedLabel] = scene.labels;
      const submissions = [
        {
          student: "Aarav Mehta",
          file: "Fractions_Sheet.pdf",
          status: submittedLabel,
          pillClass: "bg-[#FFF4D6] text-[#927000]",
        },
        {
          student: "Diya Kulkarni",
          file: "Fractions_Sheet.pdf",
          status: reviewedLabel,
          pillClass: "bg-[#F5F7F1] text-[#55724C]",
        },
        {
          student: "4 remaining students",
          file: "Due Friday · 5:00 PM",
          status: assignedLabel,
          pillClass: "bg-[#F8F6F0] text-[#746A55]",
        },
      ];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-white p-4 shadow-[0_6px_18px_rgba(64,59,50,0.04)] sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                Digital Assignment
              </p>
              <p className="text-xs font-bold text-[#222222]">{scene.title}</p>
            </div>
            <span className="rounded-full bg-[#222222] px-2.5 py-1 text-[8px] font-semibold text-[#F3C844]">
              26 / 30 {submittedLabel}
            </span>
          </div>

          <div className="my-3 h-2 overflow-hidden rounded-full bg-[#F3F0E8]">
            <div className="h-full w-[86%] rounded-full bg-[#E0B100]" />
          </div>

          <div className="space-y-2">
            {submissions.map((item) => (
              <div
                key={item.student}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#EEE8DC] bg-[#FCFBF8] px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-bold text-[#222222]">
                    {item.student}
                  </p>
                  <p className="truncate text-[8px] text-[#746A55]">
                    {item.file}
                  </p>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[8px] font-semibold ${item.pillClass}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "quiz": {
      const [questionLabel, responseLabel, scoreLabel] = scene.labels;
      const options = [
        { text: "Oxygen", selected: false },
        { text: "Carbon dioxide", selected: true },
        { text: "Nitrogen", selected: false },
      ];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-[#FBF8F1]/80 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 border-b border-[#E8E2D3] pb-3">
            <div>
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                Worksheet &amp; Quiz
              </p>
              <p className="text-xs font-bold text-[#222222]">{scene.title}</p>
            </div>
            <span className="rounded-full bg-white px-2.5 py-1 text-[8px] font-semibold text-[#746A55]">
              {questionLabel} 2 of 5
            </span>
          </div>

          <div className="mt-3 rounded-xl border border-[#EEE8DC] bg-white p-3.5">
            <p className="text-[10.5px] font-bold leading-snug text-[#222222]">
              Which gas do plants absorb during photosynthesis?
            </p>
            <div className="mt-2.5 space-y-1.5">
              {options.map((opt) => (
                <div
                  key={opt.text}
                  className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 ${
                    opt.selected
                      ? "border-[#E0B100] bg-[#FFFBF0]"
                      : "border-[#EEE8DC] bg-[#FCFBF8]"
                  }`}
                >
                  <span className="text-[9.5px] font-medium text-[#403B32]">
                    {opt.text}
                  </span>
                  {opt.selected ? (
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#F3C844] text-[#222222]">
                      <Check aria-hidden="true" className="h-2.5 w-2.5" />
                    </span>
                  ) : (
                    <span className="h-3.5 w-3.5 rounded-full border border-[#D8D1C4]" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-white px-3 py-2">
              <p className="text-[8px] text-[#8C8372]">{responseLabel}</p>
              <p className="text-[10px] font-bold text-[#55724C]">
                Recorded automatically
              </p>
            </div>
            <div className="rounded-xl bg-white px-3 py-2">
              <p className="text-[8px] text-[#8C8372]">{scoreLabel}</p>
              <p className="text-[10px] font-bold text-[#927000]">
                4 / 5 · 80%
              </p>
            </div>
          </div>
        </div>
      );
    }
    case "english-progress": {
      const [chaptersLabel, practiceLabel, completedLabel] = scene.labels;
      const bars = [12, 20, 14, 24, 18, 26, 16, 22, 14];

      return (
        <div className="grid items-stretch gap-3 sm:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[#E8E2D3] bg-white p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                Syllabus
              </p>
              <span className="rounded-full bg-[#F5F7F1] px-2 py-0.5 text-[8px] font-semibold text-[#55724C]">
                {completedLabel}
              </span>
            </div>

            <div className="my-3 flex items-center gap-3.5">
              <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0" aria-hidden="true">
                <circle cx="32" cy="32" r="25" fill="none" stroke="#EEE8DC" strokeWidth="7" />
                <m.circle
                  cx="32"
                  cy="32"
                  r="25"
                  fill="none"
                  stroke="#E0B100"
                  strokeWidth="7"
                  strokeDasharray="122 157"
                  strokeLinecap="round"
                  transform="rotate(-90 32 32)"
                  initial={{ strokeDashoffset: 122 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                />
                <text x="32" y="35" textAnchor="middle" fill="#222222" fontSize="12" fontWeight="700">
                  78%
                </text>
              </svg>
              <div>
                <p className="text-xs font-bold text-[#222222]">11 of 14</p>
                <p className="text-[8.5px] text-[#746A55]">
                  {chaptersLabel} finished
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-[#F8F6F0] px-2.5 py-1.5 text-[8px] font-medium text-[#57534E]">
              Term 2 syllabus on schedule
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#E2CFA0] bg-gradient-to-br from-[#FFFBF0] to-[#FFF4D6] p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                English {practiceLabel}
              </p>
              <span className="rounded-full bg-white px-2 py-0.5 text-[8px] font-semibold text-[#927000]">
                Daily session
              </span>
            </div>

            <div className="my-3 rounded-xl bg-white/85 p-3">
              <p className="text-[10px] font-bold text-[#222222]">
                Reading &amp; Speaking
              </p>
              <WaveformBars
                heights={bars}
                width={180}
                height={32}
                barWidth={7}
                highlightRange={[3, 6]}
                className="my-2 h-7 w-full"
              />
              <p className="text-[8px] text-[#746A55]">
                Pronunciation &amp; fluency check
              </p>
            </div>

            <div className="flex items-center justify-between text-[8.5px] font-semibold text-[#403B32]">
              <span>15 min session</span>
              <span className="rounded-full bg-[#222222] px-2 py-0.5 text-[7.5px] text-[#F3C844]">
                5-day streak
              </span>
            </div>
          </div>
        </div>
      );
    }
    case "exam-setup": {
      const [subjectLabel, examLabel, marksLabel] = scene.labels;
      const rows = [
        { subject: "Mathematics", exam: "Mid-Term", max: "100", pass: "35" },
        { subject: "Science", exam: "Mid-Term", max: "100", pass: "35" },
        { subject: "English", exam: "Unit Test", max: "50", pass: "18" },
      ];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-white p-4 shadow-[0_6px_18px_rgba(64,59,50,0.04)] sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#EEE8DC] pb-3">
            <div>
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                Exam Configuration
              </p>
              <p className="text-xs font-bold text-[#222222]">{scene.title}</p>
            </div>
            <span className="rounded-full bg-[#FFF4D6] px-2.5 py-1 text-[8px] font-semibold text-[#927000]">
              Term 1
            </span>
          </div>

          <div className="grid grid-cols-[1.2fr_1fr_0.6fr_0.6fr] gap-2 border-b border-[#D8D1C4] pb-2 text-[8px] font-semibold uppercase tracking-wide text-[#746A55]">
            <span>{subjectLabel}</span>
            <span>{examLabel}</span>
            <span>Max {marksLabel}</span>
            <span>Pass</span>
          </div>

          <div>
            {rows.map((row) => (
              <div
                key={row.subject}
                className="grid grid-cols-[1.2fr_1fr_0.6fr_0.6fr] items-center gap-2 border-b border-[#EEE8DC] py-2.5 last:border-0"
              >
                <span className="truncate text-[10px] font-bold text-[#222222]">
                  {row.subject}
                </span>
                <span className="truncate text-[9px] text-[#746A55]">
                  {row.exam}
                </span>
                <span className="text-[9.5px] font-semibold text-[#403B32]">
                  {row.max}
                </span>
                <span className="inline-flex w-fit rounded-full bg-[#F5F7F1] px-2 py-0.5 text-[8px] font-semibold text-[#55724C]">
                  {row.pass}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "exam-components": {
      const components = [
        {
          label: scene.labels[0],
          scored: "62",
          max: "70",
          weight: "70% weight",
          topBorder: "border-t-[#E0B100]",
          scoreColor: "text-[#927000]",
        },
        {
          label: scene.labels[1],
          scored: "14",
          max: "15",
          weight: "15% weight",
          topBorder: "border-t-[#F3C844]",
          scoreColor: "text-[#927000]",
        },
        {
          label: scene.labels[2],
          scored: "13",
          max: "15",
          weight: "15% weight",
          topBorder: "border-t-[#55724C]",
          scoreColor: "text-[#55724C]",
        },
      ];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-[#FBF8F1]/80 p-4 sm:p-5">
          <div className="mb-3.5 flex items-center justify-between gap-2">
            <div>
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                {scene.title}
              </p>
              <p className="text-xs font-bold text-[#222222]">
                Physics · Mid-Term Exam
              </p>
            </div>
            <span className="rounded-full bg-white px-2.5 py-1 text-[8px] font-semibold text-[#746A55]">
              100 Max Marks
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {components.map((comp) => (
              <div
                key={comp.label}
                className={`rounded-xl border border-[#EEE8DC] border-t-[3px] ${comp.topBorder} bg-white p-3`}
              >
                <p className="truncate text-[9px] font-bold text-[#222222]">
                  {comp.label}
                </p>
                <p className="mt-2 flex items-baseline gap-0.5">
                  <span className={`text-lg font-bold leading-none ${comp.scoreColor}`}>
                    {comp.scored}
                  </span>
                  <span className="text-[9px] font-medium text-[#8C8372]">
                    /{comp.max}
                  </span>
                </p>
                <p className="mt-2 text-[8px] text-[#746A55]">{comp.weight}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#222222] px-3.5 py-2.5 text-white">
            <span className="text-[9px] font-medium text-white/80">
              Combined components (62 + 14 + 13)
            </span>
            <span className="text-[10px] font-bold text-[#F3C844]">
              89 / 100 Total
            </span>
          </div>
        </div>
      );
    }
    case "result-summary": {
      const [totalLabel, percentLabel, gradeLabel] = scene.labels;
      const subjectMarks = [
        { subject: "Mathematics", marks: "94 / 100", grade: "A+" },
        { subject: "Science", marks: "89 / 100", grade: "A" },
        { subject: "English", marks: "86 / 100", grade: "A" },
      ];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-white p-4 shadow-[0_6px_18px_rgba(64,59,50,0.04)] sm:p-5">
          <div className="grid items-center gap-4 border-b border-[#EEE8DC] pb-4 sm:grid-cols-[0.85fr_1.15fr]">
            <div className="flex flex-col items-center rounded-xl bg-[#FFFBF0] p-3.5 text-center">
              <svg viewBox="0 0 88 88" className="h-20 w-20" aria-hidden="true">
                <circle cx="44" cy="44" r="35" fill="none" stroke="#EFE6CA" strokeWidth="7" />
                <m.circle
                  cx="44"
                  cy="44"
                  r="35"
                  fill="none"
                  stroke="#E0B100"
                  strokeWidth="7"
                  strokeDasharray="196 220"
                  strokeLinecap="round"
                  transform="rotate(-90 44 44)"
                  initial={{ strokeDashoffset: 196 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                />
                <text x="44" y="42" textAnchor="middle" fill="#222222" fontSize="14" fontWeight="700">
                  89.2%
                </text>
                <text x="44" y="55" textAnchor="middle" fill="#927000" fontSize="8" fontWeight="600">
                  {percentLabel}
                </text>
              </svg>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="rounded-full bg-[#222222] px-2.5 py-0.5 text-[8px] font-bold text-[#F3C844]">
                  {gradeLabel}: A
                </span>
                <span className="rounded-full bg-white px-2 py-0.5 text-[8px] font-semibold text-[#57534E]">
                  {totalLabel}: <CountUp to={446} durationMs={950} useLocale={false} />
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                  {scene.title}
                </p>
                <span className="text-[8px] font-semibold text-[#55724C]">
                  All subjects cleared
                </span>
              </div>
              {subjectMarks.map((row) => (
                <div
                  key={row.subject}
                  className="flex items-center justify-between rounded-lg bg-[#F8F6F0] px-3 py-2"
                >
                  <span className="text-[9.5px] font-semibold text-[#222222]">
                    {row.subject}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-medium text-[#746A55]">
                      {row.marks}
                    </span>
                    <span className="rounded-full bg-[#FFF4D6] px-2 py-0.5 text-[8px] font-bold text-[#927000]">
                      {row.grade}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3.5 border-l-2 border-[#E0B100] pl-3">
            <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-[#927000]">
              Remark
            </p>
            <p className="mt-0.5 text-[9.5px] italic leading-relaxed text-[#57534E]">
              &ldquo;Consistent performance across theory and practical work.&rdquo;
            </p>
          </div>
        </div>
      );
    }
    case "report-card": {
      const [scaleLabel, remarksLabel, termLabel] = scene.labels;
      const bands = [
        { grade: "A", range: "90–100%", active: true },
        { grade: "B", range: "75–89%", active: false },
        { grade: "C", range: "60–74%", active: false },
      ];

      return (
        <div className="mx-auto max-w-[31rem] overflow-hidden rounded-2xl border border-[#E8E2D3] bg-white shadow-[0_10px_26px_rgba(64,59,50,0.06)]">
          <div className="flex items-center justify-between gap-2 bg-[#222222] px-4 py-3 text-white">
            <div>
              <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#F3C844]">
                {termLabel} 1 · Official
              </p>
              <p className="text-xs font-bold text-white">{scene.title}</p>
            </div>
            <span className="rounded-full bg-[#F3C844] px-2.5 py-1 text-[8px] font-bold text-[#222222]">
              Overall: Grade A
            </span>
          </div>

          <div className="space-y-3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEE8DC] pb-3">
              <div>
                <p className="text-[11px] font-bold text-[#222222]">
                  Aanya Nair · Class 8A
                </p>
                <p className="text-[8.5px] text-[#746A55]">
                  Roll No. 04 · Academic Year 2026–27
                </p>
              </div>
              <span className="rounded-full bg-[#F5F7F1] px-2.5 py-1 text-[8px] font-semibold text-[#55724C]">
                Attendance: 96%
              </span>
            </div>

            <div>
              <p className="mb-1.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-[#8C8372]">
                {scaleLabel}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {bands.map((band) => (
                  <div
                    key={band.grade}
                    className={`rounded-lg border px-2.5 py-1.5 text-center ${
                      band.active
                        ? "border-[#E0B100] bg-[#FFF4D6]"
                        : "border-[#EEE8DC] bg-[#FBF8F1]/60"
                    }`}
                  >
                    <p className="text-[10px] font-bold text-[#222222]">
                      {band.grade}
                    </p>
                    <p className="text-[7.5px] text-[#746A55]">{band.range}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F8F6F0] px-3 py-2.5">
              <div className="min-w-0">
                <p className="text-[8px] font-semibold uppercase tracking-wide text-[#8C8372]">
                  {remarksLabel}
                </p>
                <p className="truncate text-[9.5px] font-semibold text-[#403B32]">
                  All 5 subjects cleared with distinction
                </p>
              </div>
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5F7F1] text-[#55724C]">
                <Check aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      );
    }
    case "ranking": {
      const [topLabel, avgLabel, posLabel] = scene.labels;
      const podium = [
        {
          rank: "#2",
          name: "Rohan V.",
          score: "94.0%",
          heightClass: "h-16",
          blockClass: "border border-[#E8E2D3] bg-white text-[#222222]",
          badgeClass: "bg-[#FFF4D6] text-[#927000]",
        },
        {
          rank: "#1",
          name: "Ananya S.",
          score: "96.4%",
          heightClass: "h-24",
          blockClass: "bg-[#222222] text-white shadow-[0_8px_20px_rgba(34,34,34,0.12)]",
          badgeClass: "bg-[#F3C844] text-[#222222]",
        },
        {
          rank: "#3",
          name: "Kabir M.",
          score: "91.8%",
          heightClass: "h-12",
          blockClass: "border border-[#E8E2D3] bg-[#F8F6F0] text-[#403B32]",
          badgeClass: "bg-white text-[#746A55]",
        },
      ];

      return (
        <div className="py-1">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                {topLabel}
              </p>
              <p className="text-xs font-bold text-[#222222]">{scene.title}</p>
            </div>
            <span className="rounded-full bg-[#FFF4D6] px-2.5 py-1 text-[8px] font-semibold text-[#927000]">
              Class 8A · Term 1
            </span>
          </div>

          <div className="grid grid-cols-3 items-end gap-2.5 pt-2">
            {podium.map((entry) => (
              <div key={entry.rank} className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-[#222222]">
                  {entry.name}
                </span>
                <span className="mb-2 text-[8.5px] font-semibold text-[#927000]">
                  {entry.score}
                </span>
                <div
                  className={`flex w-full flex-col items-center justify-between rounded-t-2xl p-2.5 ${entry.heightClass} ${entry.blockClass}`}
                >
                  <span
                    className={`rounded-full px-2 py-0.5 text-[8px] font-bold ${entry.badgeClass}`}
                  >
                    {entry.rank}
                  </span>
                  <span className="text-[7.5px] uppercase tracking-wider opacity-70">
                    {posLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5 border-t border-[#D8D1C4] pt-3">
            <div className="rounded-xl bg-white/90 px-3 py-2">
              <p className="text-[8px] uppercase tracking-wide text-[#8C8372]">
                {avgLabel}
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#222222]">82.4%</p>
            </div>
            <div className="rounded-xl bg-white/90 px-3 py-2">
              <p className="text-[8px] uppercase tracking-wide text-[#8C8372]">
                Pass rate
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#55724C]">
                98% · 44 / 45
              </p>
            </div>
          </div>
        </div>
      );
    }
    case "paper-review": {
      const [questionLabel, answerLabel, reviewLabel] = scene.labels;

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-white p-4 shadow-[0_6px_18px_rgba(64,59,50,0.04)] sm:p-5">
          <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-[#EEE8DC] pb-3">
            <div>
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                AI Paper Correction
              </p>
              <p className="text-xs font-bold text-[#222222]">{scene.title}</p>
            </div>
            <span className="rounded-full bg-[#F5F7F1] px-2.5 py-1 text-[8px] font-semibold text-[#55724C]">
              Educator review
            </span>
          </div>

          <div className="space-y-2.5 rounded-xl bg-[#F8F6F0] p-3.5">
            <div>
              <p className="text-[8px] font-semibold uppercase tracking-wide text-[#8C8372]">
                {questionLabel} 03
              </p>
              <p className="mt-0.5 text-[10px] font-bold text-[#222222]">
                Explain how plants convert light energy into food.
              </p>
            </div>
            <div className="rounded-lg border border-[#EEE8DC] bg-white p-2.5">
              <p className="text-[8px] font-semibold uppercase tracking-wide text-[#8C8372]">
                Student {answerLabel}
              </p>
              <p className="mt-0.5 text-[9.5px] leading-relaxed text-[#57534E]">
                Chlorophyll absorbs sunlight to convert water and carbon dioxide into glucose.
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#E8D79E] bg-[#FFFBF0] px-3.5 py-2.5">
            <div className="min-w-0">
              <p className="text-[8px] font-semibold uppercase tracking-wide text-[#927000]">
                AI {reviewLabel}
              </p>
              <p className="truncate text-[9.5px] font-semibold text-[#403B32]">
                Key concepts present · Suggested 4 / 4
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#222222] px-2.5 py-1 text-[8px] font-bold text-[#F3C844]">
              <Check aria-hidden="true" className="h-3 w-3" />
              Approve
            </span>
          </div>
        </div>
      );
    }
    case "document": {
      const [receiptLabel, cashLabel, upiLabel] = scene.labels;

      return (
        <div className="grid items-stretch gap-3 sm:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[#E8DEC0] bg-[#FFFDF7] p-4">
            <div className="flex items-center justify-between border-b border-dashed border-[#D8C78D] pb-2.5">
              <span className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                Invoice
              </span>
              <span className="text-[8.5px] font-bold text-[#403B32]">
                #INV-1042
              </span>
            </div>

            <div className="my-3 space-y-2 text-[9.5px]">
              <div className="flex items-center justify-between">
                <span className="text-[#57534E]">Tuition Fee</span>
                <span className="font-semibold text-[#222222]">Term 2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#57534E]">Transport Fee</span>
                <span className="font-semibold text-[#222222]">Term 2</span>
              </div>
              <div className="flex items-center justify-between border-t border-[#EEE8DC] pt-2">
                <span className="font-semibold text-[#403B32]">Status</span>
                <span className="rounded-full bg-[#FFF4D6] px-2 py-0.5 text-[8px] font-bold text-[#927000]">
                  Settled
                </span>
              </div>
            </div>

            <p className="text-[8px] text-[#8C8372]">
              Billed to parent account · Class 8A
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#E8E2D3] bg-white p-4 shadow-[0_8px_20px_rgba(64,59,50,0.05)]">
            <div className="flex items-center justify-between border-b border-dashed border-[#D8D1C4] pb-2.5">
              <span className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#55724C]">
                {receiptLabel}
              </span>
              <span className="rounded-full bg-[#F5F7F1] px-2 py-0.5 text-[8px] font-bold text-[#55724C]">
                #RCPT-884
              </span>
            </div>

            <div className="my-3 flex flex-col items-center py-1 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7F1] text-[#55724C] ring-4 ring-[#F5F7F1]/60">
                <Check aria-hidden="true" className="h-5 w-5" />
              </span>
              <p className="mt-2 text-xs font-bold text-[#222222]">
                {scene.title}
              </p>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="rounded-full bg-[#FFF4D6] px-2.5 py-0.5 text-[8px] font-semibold text-[#927000]">
                  {upiLabel}
                </span>
                <span className="rounded-full bg-[#F8F6F0] px-2.5 py-0.5 text-[8px] font-semibold text-[#57534E]">
                  {cashLabel}
                </span>
              </div>
            </div>

            <p className="text-center text-[8px] font-medium text-[#8C8372]">
              Payment trail recorded · 14 Oct
            </p>
          </div>
        </div>
      );
    }
  }
}

export default function FeatureCapabilityPreview({
  label,
  scene,
  className = "",
}: {
  label: string;
  scene: FeaturePreviewScene;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${scene.title} visual for ${label}`}
      data-preview-kind={scene.kind}
      className={`relative mx-auto w-full min-w-0 max-w-[34rem] ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute -right-3 top-[8%] h-24 w-24 rounded-full bg-[#F3C844]/25 blur-2xl sm:h-32 sm:w-32"
      />
      <ScrollReveal y={20} className="relative px-2 py-4 sm:px-4 sm:py-6">
        <SceneContent scene={scene} />
      </ScrollReveal>
    </div>
  );
}
