import {
  Bell,
  Bus,
  CalendarDays,
  ChartNoAxesCombined,
  CircleCheck,
  Clock,
  GraduationCap,
  UsersRound,
  Video,
} from "lucide-react";

type IllustrationVariant =
  | "about"
  | "campus"
  | "demo-booking"
  | "school-dashboard"
  | "parent-app";

const labels: Record<IllustrationVariant, string> = {
  about: "Illustration of 8am's purpose, people-first values, and vision for education",
  campus: "Illustration of a modern school campus and bus",
  "demo-booking": "Illustration of booking a personalized 8am school demo",
  "school-dashboard": "Illustration of a school administration dashboard",
  "parent-app": "Illustration of a parent school app with updates",
};

function CampusScene() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 420"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="campus-sky" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#F4E9C9" />
        </linearGradient>
        <linearGradient id="campus-wall" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#EDE6D7" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#campus-sky)" />
      <circle cx="510" cy="78" r="42" fill="#F3C844" opacity=".48" />
      <path d="M0 290c126-48 247-53 365-8 91 35 184 35 275-7v145H0z" fill="#E5D6A9" />
      <path d="M43 348c126-71 252-66 366 0 74 42 150 45 231 17v55H0z" fill="#D6C385" opacity=".7" />
      <path d="M157 175h314v146H157z" fill="url(#campus-wall)" />
      <path d="M132 178l181-96 184 96z" fill="#383632" />
      <path d="M274 119h78v202h-78z" fill="#E8DEC9" />
      <path d="M292 111h43v-42h-43z" fill="#F3C844" />
      <path d="M310 89v-33" stroke="#383632" strokeWidth="5" />
      <path d="M304 56h17" stroke="#383632" strokeWidth="4" />
      <path d="M185 199h54v45h-54zm0 69h54v36h-54zm211-69h47v45h-47zm0 69h47v36h-47z" fill="#D8E5E2" />
      <path d="M290 235h45v86h-45z" fill="#927000" />
      <circle cx="324" cy="279" r="3" fill="#F3C844" />
      <path d="M0 345h640" stroke="#FFF8E7" strokeWidth="5" strokeDasharray="17 15" opacity=".8" />
      <g>
        <rect x="484" y="277" width="112" height="49" rx="10" fill="#F3C844" />
        <rect x="498" y="288" width="50" height="18" rx="4" fill="#FFFDF8" />
        <rect x="555" y="288" width="27" height="18" rx="4" fill="#FFFDF8" />
        <circle cx="508" cy="327" r="9" fill="#34312B" />
        <circle cx="571" cy="327" r="9" fill="#34312B" />
      </g>
      <g fill="#927000">
        <circle cx="95" cy="218" r="34" />
        <circle cx="552" cy="207" r="26" />
        <circle cx="78" cy="278" r="27" />
      </g>
      <g fill="#6F7855">
        <path d="M91 245h8v87h-8z" />
        <path d="M548 229h7v75h-7z" />
        <path d="M74 300h7v55h-7z" />
      </g>
      <g fill="#FFFFFF" opacity=".8">
        <circle cx="83" cy="209" r="7" />
        <circle cx="108" cy="228" r="5" />
        <circle cx="542" cy="201" r="5" />
        <circle cx="564" cy="214" r="4" />
      </g>
    </svg>
  );
}

function AboutUsScene() {
  const values = [
    { Icon: UsersRound, label: "PEOPLE FIRST", position: "left-[5%] top-[21%]" },
    {
      Icon: CircleCheck,
      label: "PURPOSE-LED TECH",
      position: "right-[5%] top-[21%]",
    },
    {
      Icon: ChartNoAxesCombined,
      label: "MEANINGFUL PROGRESS",
      position: "left-1/2 bottom-[7%] -translate-x-1/2",
    },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#FBF8F1]">
      <div className="absolute -right-[8%] -top-[28%] h-[80%] w-[58%] rounded-full bg-[#F3C844]/30 blur-3xl" />
      <div className="absolute -bottom-[28%] -left-[8%] h-[74%] w-[62%] rounded-full bg-[#DDA77C]/20 blur-3xl" />
      <div className="absolute bottom-0 h-[28%] w-full bg-[#EFE4C6]" />
      <div className="absolute left-1/2 top-[18%] h-[65%] w-[65%] -translate-x-1/2 rounded-full border border-dashed border-[#D6C385]/70" />
      <svg
        aria-hidden="true"
        viewBox="0 0 640 420"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M137 112 C180 80 235 95 320 95 C405 95 460 80 503 112 M137 112 C178 250 236 319 320 332 C404 319 462 250 503 112"
          fill="none"
          stroke="#C9AD54"
          strokeDasharray="5 9"
          strokeLinecap="round"
          strokeWidth="2"
        />
        <circle cx="137" cy="112" r="5" fill="#D9A900" />
        <circle cx="503" cy="112" r="5" fill="#D9A900" />
        <circle cx="320" cy="332" r="5" fill="#D9A900" />
      </svg>
      <div className="absolute left-1/2 top-[7%] -translate-x-1/2 rounded-full bg-[#222222] px-3 py-1 text-[8px] font-semibold tracking-[0.18em] text-[#F3C844] sm:px-4 sm:py-1.5 sm:text-[10px]">
        OUR PURPOSE
      </div>
      <div className="absolute left-1/2 top-[39%] flex h-[34%] w-[30%] -translate-x-1/2 flex-col items-center justify-center rounded-[1.5rem] border border-white/80 bg-white/90 shadow-[0_18px_45px_rgba(34,34,34,0.14)] sm:rounded-[2rem]">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3C844] text-[#222222] sm:h-12 sm:w-12">
          <GraduationCap aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" />
        </span>
        <span className="mt-2 font-serif text-sm font-bold text-[#222222] sm:text-lg">
          8am
        </span>
        <span className="text-[7px] font-semibold tracking-[0.14em] text-[#927000] sm:text-[9px]">
          EDUCATION
        </span>
      </div>
      {values.map(({ Icon, label, position }) => (
        <div
          key={label}
          className={`absolute flex items-center gap-1.5 rounded-full border border-white/90 bg-white/95 px-2 py-1.5 shadow-lg sm:gap-2 sm:px-3 sm:py-2 ${position}`}
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000] sm:h-8 sm:w-8">
            <Icon aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </span>
          <span className="whitespace-nowrap text-[7px] font-semibold tracking-[0.08em] text-[#57534E] sm:text-[9px]">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

function SchoolDashboardScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#F5F1E8] p-4 sm:p-6">
      <div className="relative h-full rounded-2xl border border-[#E8E2D3] bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#EEE8DC] px-4 py-3">
          <span className="flex items-center gap-2 text-xs font-bold text-[#222222]">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F3C844]">
              <GraduationCap aria-hidden="true" className="h-4 w-4" />
            </span>
            School workspace
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FBF8F1] text-[10px] font-semibold text-[#74652F]">
            AD
          </span>
        </div>
        <div className="grid h-[calc(100%-3.25rem)] grid-cols-[2.4rem_1fr]">
          <aside className="flex flex-col items-center gap-4 border-r border-[#EEE8DC] bg-[#FBF8F1] py-4">
            {[ChartNoAxesCombined, UsersRound, CalendarDays, Bus].map(
              (Icon, index) => (
                <span
                  key={index}
                  className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                    index === 0 ? "bg-[#F3C844] text-[#222222]" : "text-[#8C8372]"
                  }`}
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
              ),
            )}
          </aside>
          <div className="min-w-0 p-3 sm:p-5">
            <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-[#927000]">
              ADMINISTRATION
            </p>
            <div className="mt-1 flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-[#222222] sm:text-base">
                Today at school
              </p>
              <span className="rounded-full bg-[#FBF8F1] px-2 py-1 text-[9px] text-[#746A55]">
                Overview
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {[
                { label: "Enrolled", value: "1,248" },
                { label: "Staff", value: "86" },
                { label: "Present", value: "94%" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="rounded-xl border border-[#EEE8DC] bg-[#FCFBF8] p-2"
                >
                  <p className="text-[9px] text-[#746A55]">{label}</p>
                  <p className="mt-1 text-sm font-bold text-[#222222]">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-xl border border-[#EEE8DC] p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[10px] font-semibold text-[#222222]">
                  Recent activity
                </p>
                <span className="text-[9px] text-[#927000]">View all</span>
              </div>
              {[
                { Icon: CircleCheck, label: "Attendance updated", time: "09:15" },
                { Icon: CalendarDays, label: "Class schedule ready", time: "08:40" },
                { Icon: Bell, label: "Notice shared with parents", time: "08:10" },
              ].map(({ Icon, label, time }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 border-t border-[#F1EDE5] py-2 first:border-0"
                >
                  <Icon aria-hidden="true" className="h-3.5 w-3.5 text-[#927000]" />
                  <span className="min-w-0 flex-1 truncate text-[9px] text-[#57534E]">
                    {label}
                  </span>
                  <span className="text-[8px] text-[#8C8372]">{time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DemoBookingScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#F5F1E8]">
      <div className="absolute -right-[8%] -top-[14%] h-[58%] w-[58%] rounded-full bg-[#F3C844]/35 blur-3xl" />
      <div className="absolute -bottom-[20%] -left-[10%] h-[54%] w-[62%] rounded-full bg-[#DDA77C]/20 blur-3xl" />
      <div className="absolute left-[13%] top-[15%] h-[72%] w-[78%] -rotate-6 rounded-[2rem] bg-[#E6D8B5]" />
      <div className="absolute left-[9%] top-[11%] h-[76%] w-[82%] rounded-[1.75rem] border border-white/80 bg-white/90 p-3 shadow-[0_24px_60px_rgba(34,34,34,0.16)] sm:p-5">
        <div className="flex items-center">
          <span className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F3C844] text-[#222222]">
              <GraduationCap aria-hidden="true" className="h-4 w-4" />
            </span>
            <span className="text-[10px] font-bold text-[#222222] sm:text-xs">
              8am
            </span>
          </span>
        </div>
        <div className="mt-3">
          <div className="flex items-center justify-between gap-2">
            <p className="font-serif text-sm font-bold leading-tight text-[#222222] sm:text-lg">
              Book your demo
            </p>
            <span className="rounded-full bg-[#FBF8F1] px-2 py-1 text-[8px] font-semibold tracking-wide text-[#927000] sm:text-[9px]">
              PERSONALIZED
            </span>
          </div>
          <p className="mt-1 text-[8px] leading-relaxed text-[#746A55] sm:text-[10px]">
            A walkthrough made for your school.
          </p>
        </div>
        <div className="mt-3 rounded-xl bg-[#FBF8F1] p-2.5 sm:mt-4 sm:p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[9px] font-semibold text-[#222222] sm:text-[10px]">
              <CalendarDays aria-hidden="true" className="h-3.5 w-3.5 text-[#927000]" />
              Choose a time
            </span>
            <span className="flex items-center gap-1 text-[8px] text-[#746A55]">
              <Clock aria-hidden="true" className="h-3 w-3" />
              30 min
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <span className="flex items-center justify-center gap-1 rounded-lg bg-[#F3C844] px-1.5 py-2 text-[8px] font-semibold text-[#222222] sm:text-[9px]">
              <CircleCheck aria-hidden="true" className="h-3 w-3" />
              Morning
            </span>
            <span className="flex items-center justify-center rounded-lg border border-[#E8E2D3] bg-white px-1.5 py-2 text-[8px] font-medium text-[#57534E] sm:text-[9px]">
              Afternoon
            </span>
          </div>
        </div>
      </div>
      <div className="absolute right-[9%] top-[8%] z-10 flex items-center gap-1.5 rounded-full border border-white/80 bg-white/70 px-2.5 py-2 text-[8px] font-semibold text-[#57534E] shadow-lg backdrop-blur-sm sm:gap-2 sm:px-3 sm:text-[9px]">
        <Video aria-hidden="true" className="h-3.5 w-3.5 text-[#927000]" />
        1:1 walkthrough
      </div>
      <div className="absolute bottom-[7%] left-[3%] flex items-center gap-1.5 rounded-full border border-white/80 bg-white/70 px-2 py-1.5 shadow-lg backdrop-blur-sm sm:gap-2 sm:px-3 sm:py-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000] sm:h-8 sm:w-8">
          <UsersRound aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </span>
        <span className="text-[7px] font-semibold text-[#57534E] sm:text-[9px]">
          Made for your school
        </span>
      </div>
    </div>
  );
}

function ParentAppScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#F5F1E8]">
      <div className="absolute -left-10 -top-16 h-48 w-48 rounded-full bg-[#F3C844]/30 blur-2xl" />
      <div className="absolute bottom-0 h-1/3 w-full bg-[#EAE0C7]" />
      <div className="absolute left-[8%] top-[14%] hidden w-[34%] rounded-2xl border border-white bg-white p-4 shadow-lg sm:block">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3C844]/35 text-[#927000]">
          <Bell aria-hidden="true" className="h-4 w-4" />
        </span>
        <p className="mt-3 text-[10px] font-semibold text-[#222222]">School update</p>
        <p className="mt-1 text-[9px] leading-relaxed text-[#746A55]">
          Your child arrived safely this morning.
        </p>
      </div>
      <div className="absolute left-1/2 top-1/2 h-[84%] w-[42%] min-w-[145px] max-w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border-[6px] border-[#302D29] bg-white p-2 shadow-2xl">
        <div className="h-full overflow-hidden rounded-[1.4rem] bg-[#FBF8F1]">
          <div className="flex items-center justify-between bg-white px-3 py-3">
            <span className="text-xs font-bold text-[#222222]">8am</span>
            <span className="h-2 w-2 rounded-full bg-[#E0B100]" />
          </div>
          <div className="p-3">
            <p className="text-[9px] text-[#746A55]">Good morning</p>
            <p className="mt-1 text-xs font-bold text-[#222222]">Your school updates</p>
            <div className="mt-3 rounded-xl bg-[#F3C844] p-3">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold text-[#222222]">Today&apos;s attendance</span>
                <CircleCheck aria-hidden="true" className="h-4 w-4 text-[#222222]" />
              </div>
              <p className="mt-2 text-[9px] text-[#3F3A31]">Present · Checked in at 8:12</p>
            </div>
            <div className="mt-2 rounded-xl border border-[#E8E2D3] bg-white p-3">
              <p className="text-[9px] font-semibold text-[#222222]">Latest announcement</p>
              <p className="mt-1 text-[8px] leading-relaxed text-[#746A55]">
                Parent-teacher meeting this Friday.
              </p>
            </div>
            <div className="mt-2 flex items-center gap-2 rounded-xl border border-[#E8E2D3] bg-white p-2">
              <Bus aria-hidden="true" className="h-4 w-4 text-[#927000]" />
              <span className="text-[8px] text-[#57534E]">Bus is on its way</span>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-[13%] right-[8%] hidden rounded-xl border border-white/80 bg-white/80 px-3 py-2 shadow-lg sm:block">
        <p className="text-[9px] font-semibold text-[#222222]">Always in the loop</p>
        <p className="mt-1 text-[8px] text-[#746A55]">Updates when they matter</p>
      </div>
    </div>
  );
}

export default function SchoolTechIllustration({
  variant,
  className = "",
}: {
  variant: IllustrationVariant;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={labels[variant]}
      className={`relative isolate w-full overflow-hidden ${className}`}
    >
      {variant === "about" && <AboutUsScene />}
      {variant === "campus" && <CampusScene />}
      {variant === "demo-booking" && <DemoBookingScene />}
      {variant === "school-dashboard" && <SchoolDashboardScene />}
      {variant === "parent-app" && <ParentAppScene />}
    </div>
  );
}
