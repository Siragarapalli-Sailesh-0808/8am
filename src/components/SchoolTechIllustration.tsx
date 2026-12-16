import {
  Bell,
  BookOpenCheck,
  Bus,
  CalendarDays,
  ChartNoAxesCombined,
  CircleCheck,
  GraduationCap,
  UsersRound,
} from "lucide-react";

type IllustrationVariant =
  | "family"
  | "campus"
  | "community"
  | "operations"
  | "school-dashboard"
  | "parent-app"
  | "demo";

const labels: Record<IllustrationVariant, string> = {
  family: "Illustration of a parent and child connected to their school",
  campus: "Illustration of a modern school campus and bus",
  community: "Illustration of a connected school community",
  operations: "Illustration of connected school management tools",
  "school-dashboard": "Illustration of a school administration dashboard",
  "parent-app": "Illustration of a parent school app with updates",
  demo: "Illustration of a personalized 8am product demonstration",
};

function FamilyPortrait() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 520"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="360" height="520" fill="#FBF8F1" />
      <circle cx="282" cy="112" r="79" fill="#F3C844" opacity=".35" />
      <path d="M0 399c76-42 181-51 360 4v117H0z" fill="#F3E9CB" />
      <path d="M41 520c10-111 58-164 140-164s127 53 138 164" fill="#C68C62" />
      <path d="M95 378c28-33 56-46 85-46 32 0 61 14 84 46l22 142H71z" fill="#927000" />
      <path d="M110 240h45v60c-11 17-34 17-45 0z" fill="#D99D70" />
      <ellipse cx="132" cy="193" rx="55" ry="66" fill="#E8B58B" />
      <path d="M76 189c-2-58 20-91 62-91 39 0 61 26 58 79-24-5-40-21-51-45-14 25-39 42-69 45z" fill="#332A25" />
      <path d="M113 194h4m33 0h4" stroke="#3B3028" strokeWidth="4" strokeLinecap="round" />
      <path d="M119 217c8 7 17 7 25 0" fill="none" stroke="#9D5E4E" strokeWidth="3" strokeLinecap="round" />
      <path d="M212 327c18-21 38-31 60-31 42 0 66 34 71 91v70H189z" fill="#F3C844" />
      <path d="M234 218h34v44c-8 12-26 12-34 0z" fill="#D99D70" />
      <ellipse cx="251" cy="184" rx="39" ry="47" fill="#E8B58B" />
      <path d="M212 184c-3-39 12-63 42-63 29 0 43 19 39 54-15-2-31-13-41-29-8 20-21 32-40 38z" fill="#4B3830" />
      <path d="M237 185h3m24 0h3" stroke="#3B3028" strokeWidth="3" strokeLinecap="round" />
      <path d="M240 203c6 5 13 5 19 0" fill="none" stroke="#9D5E4E" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="142" y="306" width="92" height="16" rx="8" fill="#FFF9E9" opacity=".8" />
      <circle cx="302" cy="76" r="7" fill="#E0B100" opacity=".8" />
    </svg>
  );
}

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

function CommunityScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#FBF8F1]">
      <div className="absolute -right-10 -top-14 h-52 w-52 rounded-full bg-[#F3C844]/25 blur-2xl" />
      <div className="absolute bottom-0 h-1/3 w-full bg-[#EFE4C6]" />
      <div className="absolute left-[12%] top-[22%] h-[56%] w-[76%] rounded-3xl border border-white bg-white/90 p-4 shadow-xl sm:p-6">
        <div className="flex items-center justify-between border-b border-[#EEE8DC] pb-3">
          <span className="flex items-center gap-2 text-xs font-bold text-[#222222] sm:text-sm">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F3C844]">
              <GraduationCap aria-hidden="true" className="h-4 w-4" />
            </span>
            Connected community
          </span>
          <span className="h-2 w-2 rounded-full bg-[#E0B100]" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { Icon: UsersRound, label: "Families" },
            { Icon: BookOpenCheck, label: "Learning" },
            { Icon: Bus, label: "Transport" },
          ].map(({ Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 rounded-xl bg-[#FBF8F1] px-2 py-3 text-center"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3C844]/35 text-[#74652F]">
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <span className="text-[9px] font-medium text-[#57534E] sm:text-[10px]">
                {label}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#222222] px-3 py-2.5 text-white">
          <CircleCheck aria-hidden="true" className="h-4 w-4 text-[#F3C844]" />
          <span className="text-[9px] sm:text-[10px]">
            One platform, working together
          </span>
        </div>
      </div>
      <div className="absolute bottom-[11%] left-[6%] flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#FBF8F1] bg-[#DDA77C] shadow-md sm:h-16 sm:w-16">
        <UsersRound aria-hidden="true" className="h-6 w-6 text-white sm:h-8 sm:w-8" />
      </div>
      <div className="absolute bottom-[10%] right-[7%] flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#FBF8F1] bg-[#927000] shadow-md sm:h-16 sm:w-16">
        <GraduationCap aria-hidden="true" className="h-6 w-6 text-white sm:h-8 sm:w-8" />
      </div>
    </div>
  );
}

function OperationsScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#F8F5EC] p-4 sm:p-7">
      <div className="absolute -right-14 -top-16 h-48 w-48 rounded-full bg-[#F3C844]/30 blur-2xl" />
      <div className="relative h-full rounded-2xl border border-white bg-white p-4 shadow-xl sm:p-6">
        <div className="flex items-center justify-between border-b border-[#EEE8DC] pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3C844] text-[#222222]">
              <GraduationCap aria-hidden="true" className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-xs font-bold text-[#222222]">8am</span>
              <span className="block text-[9px] text-[#746A55]">SCHOOL OPERATIONS</span>
            </span>
          </div>
          <span className="rounded-full bg-[#FBF8F1] px-3 py-1 text-[9px] font-semibold text-[#74652F]">
            CONNECTED
          </span>
        </div>
        <div className="mt-4 grid h-[calc(100%-3.5rem)] grid-cols-2 gap-3">
          {[
            { Icon: UsersRound, label: "People", detail: "Students & staff" },
            { Icon: ChartNoAxesCombined, label: "Insights", detail: "Reports & trends" },
            { Icon: Bus, label: "Transport", detail: "Routes & tracking" },
            { Icon: BookOpenCheck, label: "Learning", detail: "Classes & progress" },
          ].map(({ Icon, label, detail }, index) => (
            <div
              key={label}
              className={`flex flex-col justify-between rounded-2xl border p-3 sm:p-4 ${
                index === 0
                  ? "border-[#E8D891] bg-[#FFF9E9]"
                  : "border-[#EEE8DC] bg-[#FCFBF8]"
              }`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#927000] shadow-sm">
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-xs font-semibold text-[#222222] sm:text-sm">
                  {label}
                </span>
                <span className="mt-1 block text-[9px] text-[#746A55] sm:text-[10px]">
                  {detail}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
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

function DemoScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#F5F1E8] p-4 sm:p-7">
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#F3C844]/30 blur-2xl" />
      <div className="relative grid h-full grid-cols-[1.1fr_0.9fr] overflow-hidden rounded-2xl border border-white bg-white shadow-xl">
        <div className="flex flex-col justify-between bg-[#222222] p-4 text-white sm:p-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3C844] text-[#222222]">
                <GraduationCap aria-hidden="true" className="h-4 w-4" />
              </span>
              <span className="text-xs font-bold">8am</span>
            </div>
            <p className="mt-8 text-[9px] font-semibold tracking-[0.14em] text-[#F3C844]">
              PERSONALIZED WALKTHROUGH
            </p>
            <p className="mt-2 text-base font-bold leading-tight sm:text-2xl">
              See your school&apos;s next step.
            </p>
            <p className="mt-2 text-[9px] leading-relaxed text-white/70 sm:text-xs">
              Explore the tools that fit your institution.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-white/10 p-3">
            <CalendarDays aria-hidden="true" className="h-4 w-4 text-[#F3C844]" />
            <span className="text-[9px] text-white/85 sm:text-[10px]">
              Choose a time with our team
            </span>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-3 bg-[#FCFBF8] p-3 sm:p-5">
          <div className="rounded-xl border border-[#EEE8DC] bg-white p-3">
            <p className="text-[9px] font-semibold text-[#222222] sm:text-xs">
              Your demo agenda
            </p>
            {[
              "Platform walkthrough",
              "Your requirements",
              "Questions with our team",
            ].map((item, index) => (
              <div key={item} className="mt-3 flex items-center gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF4D6] text-[8px] font-semibold text-[#927000]">
                  {index + 1}
                </span>
                <span className="text-[8px] leading-tight text-[#57534E] sm:text-[9px]">
                  {item}
                </span>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-[#F3C844] p-3">
            <p className="text-[9px] font-semibold text-[#222222]">Made for your school</p>
            <p className="mt-1 text-[8px] text-[#3F3A31]">A focused, personal session</p>
          </div>
        </div>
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
      {variant === "family" && <FamilyPortrait />}
      {variant === "campus" && <CampusScene />}
      {variant === "community" && <CommunityScene />}
      {variant === "operations" && <OperationsScene />}
      {variant === "school-dashboard" && <SchoolDashboardScene />}
      {variant === "parent-app" && <ParentAppScene />}
      {variant === "demo" && <DemoScene />}
    </div>
  );
}
