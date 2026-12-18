import { Check, Link2, UserRound } from "lucide-react";
import type { FeaturePreviewScene } from "@/lib/featurePageDesigns";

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
    case "profile":
      return (
        <div className="grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col items-center justify-center p-4 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-lg font-bold text-[#927000]">8A</span>
            <span className="mt-3 text-xs font-semibold text-[#403B32]">{scene.title}</span>
            <span className="mt-1 rounded-full bg-white px-2 py-1 text-[8px] text-[#746A55]">Active record</span>
          </div>
          <div className="space-y-2 p-4">
            {scene.labels.map((label, index) => (
              <div key={label} className="border-b border-[#D8D1C4] pb-2 last:border-0">
                <span className="text-[8px] font-semibold uppercase tracking-wide text-[#927000]">{label}</span>
                <span className={`mt-1 block h-1.5 rounded-full bg-[#F3F0E8] ${index === 0 ? "w-5/6" : index === 1 ? "w-2/3" : "w-1/2"}`} />
              </div>
            ))}
          </div>
        </div>
      );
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
      const statuses = ["Submitted", "In review", "Approved"];
      const descriptions = [
        "Request details recorded",
        "Routed for approval",
        "Approval saved with fee records",
      ];

      return (
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-[#E8E2D3] bg-white/80 p-4 sm:p-5">
          <div className="mb-2 flex items-center justify-between gap-3 border-b border-[#EEE8DC] pb-4">
            <div>
              <p className="text-[9px] font-semibold tracking-[0.16em] text-[#927000]">
                CONCESSION RECORD
              </p>
              <p className="mt-1 text-sm font-bold text-[#403B32]">
                {scene.title}
              </p>
            </div>
            <span className="rounded-full bg-[#F5F7F1] px-2.5 py-1 text-[8px] font-semibold text-[#55724C]">
              Tracked
            </span>
          </div>
          {scene.labels.map((label, index) => (
            <div
              key={label}
              className="flex items-center gap-3 border-b border-[#EEE8DC] py-3 last:border-0"
            >
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                  index === 2
                    ? "bg-[#78916B]"
                    : index === 1
                      ? "bg-[#E0B100]"
                      : "bg-[#D8C78D]"
                }`}
              />
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-semibold text-[#403B32] sm:text-xs">
                  {label}
                </span>
                <span className="mt-0.5 block text-[8px] text-[#8C8372] sm:text-[9px]">
                  {descriptions[index]}
                </span>
              </span>
              <span className="rounded-full bg-[#F8F6F0] px-2 py-1 text-[8px] font-medium text-[#746A55]">
                {statuses[index]}
              </span>
            </div>
          ))}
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
    case "chart":
      return (
        <div className="p-1">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-wide text-[#927000]">Overview</p>
              <p className="mt-1 text-sm font-bold text-[#403B32]">{scene.title}</p>
            </div>
            <span className="rounded-full bg-[#F5F7F1] px-2.5 py-1 text-[8px] font-semibold text-[#55724C]">This term</span>
          </div>
          <svg viewBox="0 0 480 160" className="h-36 w-full" aria-hidden="true">
            {[35, 75, 115].map((y) => <path key={y} d={`M40 ${y}H460`} stroke="#F1EDE5" />)}
            {[0, 1, 2, 3, 4].map((index) => {
              const height = [54, 82, 64, 112, 91][index];
              return <rect key={index} x={72 + index * 78} y={132 - height} width="34" height={height} rx="8" fill={index === 3 ? "#E0B100" : "#F3D978"} />;
            })}
            <path d="M72 96l78-20 78 13 78-48 78 18" fill="none" stroke="#927000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="flex justify-between gap-2">
            {scene.labels.map((label) => <span key={label} className="truncate text-[8px] text-[#746A55]">{label}</span>)}
          </div>
        </div>
      );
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
    case "map":
    case "tracking":
      return (
        <div>
          <div className="flex items-center justify-between px-1 py-2">
            <span className="text-[10px] font-semibold text-[#403B32]">{scene.title}</span>
            <span className="rounded-full bg-[#F5F7F1] px-2 py-1 text-[8px] text-[#55724C]">{scene.kind === "map" ? "Route plan" : "Live view"}</span>
          </div>
          <svg viewBox="0 0 480 210" className="h-48 w-full" aria-hidden="true">
            <path d="M-10 42C80 80 114 28 198 61s115 62 302 4M-20 168c101-57 181-42 250-4s120 43 280-20" fill="none" stroke="#E1E7D7" strokeWidth="13" />
            <path d="M52 157C101 131 113 68 202 86s110 56 221-25" fill="none" stroke="#927000" strokeWidth="4" strokeDasharray={scene.kind === "tracking" ? "0" : "8 8"} strokeLinecap="round" />
            {[{ x: 52, y: 157 }, { x: 202, y: 86 }, { x: 423, y: 61 }].map((point, index) => (
              <g key={point.x}>
                <circle cx={point.x} cy={point.y} r="12" fill="#FFFFFF" stroke="#D9BF6E" strokeWidth="3" />
                <circle cx={point.x} cy={point.y} r="4" fill="#927000" />
                <text x={point.x} y={point.y + 28} textAnchor="middle" fill="#57534E" fontSize="9">{scene.labels[index]}</text>
              </g>
            ))}
            {scene.kind === "tracking" && <circle cx="284" cy="104" r="11" fill="#F3C844" stroke="#FFFFFF" strokeWidth="4" />}
          </svg>
        </div>
      );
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
    case "message":
      return (
        <div className="relative px-1 py-2">
          <div className="flex items-center justify-between border-b border-[#D8D1C4] pb-3">
            <div>
              <p className="text-[8px] font-semibold uppercase tracking-wide text-[#927000]">New announcement</p>
              <p className="mt-1 text-xs font-bold text-[#403B32]">{scene.title}</p>
            </div>
            <span className="rounded-full bg-[#F5F7F1] px-2 py-1 text-[8px] text-[#55724C]">Draft</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {scene.labels.map((label) => (
              <span key={label} className="rounded-full bg-[#FFF4D6] px-2.5 py-1 text-[8px] text-[#74652F]">{label}</span>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            <span className="block h-1.5 w-4/5 rounded-full bg-[#D8D1C4]" />
            <span className="block h-1.5 w-full rounded-full bg-[#E8E2D3]" />
            <span className="block h-1.5 w-2/3 rounded-full bg-[#E8E2D3]" />
          </div>
          <div className="mt-3 flex justify-end">
            <span className="rounded-md bg-[#F3C844] px-3 py-1.5 text-[8px] font-semibold text-[#222222]">Send notice</span>
          </div>
        </div>
      );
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
        <div className="mx-auto max-w-[19rem] rounded-[1.5rem] border-[5px] border-[#302D29] bg-white p-2 shadow-lg">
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
    case "form":
      return (
        <div className="p-1">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] font-semibold text-[#403B32]">{scene.title}</span>
            <span className="text-[8px] text-[#927000]">Edit form</span>
          </div>
          <div className="space-y-2">
            {scene.labels.map((label, index) => (
              <div key={label} className="border-b border-[#D8D1C4] px-1 py-2">
                <span className="text-[8px] font-medium text-[#746A55]">{label}</span>
                {index === 2 ? <span className="ml-2 inline-block h-3 w-3 rounded border border-[#D8D1C4] align-middle" /> : <span className="mt-1 block h-1.5 w-2/3 rounded-full bg-[#F3F0E8]" />}
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-end">
            <span className="rounded-md bg-[#F3C844] px-4 py-2 text-[8px] font-semibold text-[#222222]">Save</span>
          </div>
        </div>
      );
    case "pipeline":
      return (
        <div className="grid grid-cols-3 gap-4">
          {scene.labels.map((label, index) => (
            <div key={label} className="border-t-2 border-[#D9BF6E] pt-2">
              <div className="mb-3 flex items-center justify-between">
                <span className="truncate text-[8px] font-semibold text-[#57534E]">{label}</span>
                <span className="text-[8px] text-[#927000]">{index + 2}</span>
              </div>
              {[0, 1].map((card) => (
                <div key={card} className="mb-3 border-b border-[#D8D1C4] pb-2 last:mb-0">
                  <span className="block h-1.5 w-4/5 rounded-full bg-[#D8C78D]" />
                  <span className="mt-2 block h-1 w-1/2 rounded-full bg-[#EEE8DC]" />
                </div>
              ))}
            </div>
          ))}
        </div>
      );
    case "course":
      return (
        <div>
          <div className="border-b border-[#D8D1C4] px-1 py-3">
            <p className="text-[8px] font-semibold uppercase tracking-wide text-[#927000]">Learning library</p>
            <p className="mt-1 text-xs font-bold text-[#403B32]">{scene.title}</p>
          </div>
          {scene.labels.map((label, index) => (
            <div key={label} className="flex items-center gap-3 border-b border-[#EEE8DC] px-1 py-3 last:border-0">
              <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[8px] ${index === 0 ? "bg-[#F3C844] text-[#222222]" : "bg-[#F3F0E8] text-[#746A55]"}`}>{index + 1}</span>
              <span className="flex-1 text-[9px] font-medium text-[#403B32]">{label}</span>
              <span className="h-1.5 w-12 rounded-full bg-[#EEE8DC]"><span className={`block h-full rounded-full bg-[#D9BF6E] ${index === 0 ? "w-full" : index === 1 ? "w-2/3" : "w-1/3"}`} /></span>
            </div>
          ))}
        </div>
      );
    case "quiz":
      return (
        <div className="p-1">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-semibold uppercase tracking-wide text-[#927000]">Practice</span>
            <span className="rounded-full bg-[#F8F6F0] px-2 py-1 text-[8px] text-[#746A55]">Question 1 of 5</span>
          </div>
          <p className="my-4 text-xs font-semibold text-[#403B32]">{scene.title}</p>
          {scene.labels.map((label, index) => (
            <div key={label} className={`mb-2 flex items-center gap-2 rounded-lg border px-3 py-2 last:mb-0 ${index === 1 ? "border-[#D9BF6E] bg-[#FFF9E8]" : "border-[#EEE8DC] bg-[#FCFBF8]"}`}>
              <span className="h-3 w-3 rounded-full border border-[#D8D1C4]" />
              <span className="text-[9px] text-[#57534E]">{label}</span>
            </div>
          ))}
        </div>
      );
    case "ranking":
      return (
        <div>
          <div className="grid grid-cols-[2rem_1fr_4rem] gap-2 border-b border-[#D8D1C4] px-3 py-3 text-[8px] font-semibold text-[#746A55]">
            <span>#</span><span>{scene.title}</span><span>Result</span>
          </div>
          {scene.labels.map((label, index) => (
            <div key={label} className="grid grid-cols-[2rem_1fr_4rem] items-center gap-2 border-b border-[#EEE8DC] px-3 py-3 last:border-0">
              <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[8px] font-bold ${index === 0 ? "bg-[#F3C844] text-[#222222]" : "bg-[#F3F0E8] text-[#746A55]"}`}>{index + 1}</span>
              <span className="text-[9px] text-[#403B32]">{label}</span>
              <span className="h-1.5 rounded-full bg-[#EEE8DC]"><span className={`block h-full rounded-full bg-[#D9BF6E] ${index === 0 ? "w-full" : index === 1 ? "w-3/4" : "w-1/2"}`} /></span>
            </div>
          ))}
        </div>
      );
    case "document":
      return (
        <div className="grid gap-3 sm:grid-cols-[1fr_0.8fr]">
          <div className="border-l-2 border-[#D9BF6E] py-2 pl-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[9px] font-semibold uppercase tracking-wide text-[#927000]">8AM RECORD</span>
              <span className="text-[8px] text-[#8C8372]">PDF</span>
            </div>
            <p className="text-xs font-bold text-[#403B32]">{scene.title}</p>
            {[0, 1, 2, 3, 4].map((line) => (
              <span key={line} className={`mt-3 block h-1.5 rounded-full ${line === 2 ? "w-2/3 bg-[#F3D978]" : line === 4 ? "w-1/2 bg-[#F3F0E8]" : "w-full bg-[#F3F0E8]"}`} />
            ))}
          </div>
          <div className="flex flex-col justify-center gap-2 border-l border-[#D8D1C4] pl-4">
            {scene.labels.map((label) => (
              <span key={label} className="flex items-center gap-2 rounded-lg bg-white/80 px-3 py-2 text-[9px] font-medium text-[#57534E]">
                <span className="h-2 w-2 rounded-full bg-[#E0B100]" />{label}
              </span>
            ))}
          </div>
        </div>
      );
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
      className={`relative mx-auto w-full max-w-[34rem] ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute -right-3 top-[8%] h-24 w-24 rounded-full bg-[#F3C844]/25 blur-2xl sm:h-32 sm:w-32"
      />
      <div className="relative px-1 py-3 sm:px-3 sm:py-5">
        <SceneContent scene={scene} />
      </div>
    </div>
  );
}
