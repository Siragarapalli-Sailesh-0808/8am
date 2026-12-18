"use client";

import { m } from "framer-motion";
import {
  Bus,
  CalendarDays,
  ChartNoAxesCombined,
  CircleCheck,
  Clock,
  GraduationCap,
  UsersRound,
  Video,
} from "lucide-react";
import Image from "next/image";
import ParentAppScene from "@/components/ParentAppScene";

type IllustrationVariant =
  | "about"
  | "campus"
  | "demo-booking"
  | "school-dashboard"
  | "parent-app";

const labels: Record<IllustrationVariant, string> = {
  about: "School administrator working with the 8am school platform",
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
      <m.circle
        cx="510"
        cy="78"
        r="42"
        fill="#F3C844"
        animate={{ opacity: [0.42, 0.62, 0.42], scale: [1, 1.06, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />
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
      <m.g
        initial={{ x: 24, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <rect x="484" y="277" width="112" height="49" rx="10" fill="#F3C844" />
        <rect x="498" y="288" width="50" height="18" rx="4" fill="#FFFDF8" />
        <rect x="555" y="288" width="27" height="18" rx="4" fill="#FFFDF8" />
        <circle cx="508" cy="327" r="9" fill="#34312B" />
        <circle cx="571" cy="327" r="9" fill="#34312B" />
      </m.g>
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
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#FBF8F1]">
      <Image
        src="/media/indian-admin.webp"
        alt=""
        fill
        sizes="(max-width: 768px) 90vw, 45vw"
        className="object-cover object-center"
      />
    </div>
  );
}

function SchoolDashboardScene() {
  const departments = [
    {
      title: "Administration",
      subtitle: "Attendance & branches",
      status: "96% Marked",
      pillFill: "#F5F7F1",
      pillText: "#55724C",
      iconBg: "#FFF4D6",
      iconColor: "text-[#927000]",
      Icon: UsersRound,
      x: 52,
      y: 108,
    },
    {
      title: "Finance",
      subtitle: "Term 2 fee collection",
      status: "86% Collected",
      pillFill: "#FFF4D6",
      pillText: "#927000",
      iconBg: "#F3C844",
      iconColor: "text-[#222222]",
      Icon: ChartNoAxesCombined,
      x: 328,
      y: 108,
    },
    {
      title: "Transport",
      subtitle: "6 active bus routes",
      status: "On schedule",
      pillFill: "#F5F7F1",
      pillText: "#55724C",
      iconBg: "#F5F7F1",
      iconColor: "text-[#55724C]",
      Icon: Bus,
      x: 52,
      y: 234,
    },
    {
      title: "Academics",
      subtitle: "Grade Book & LMS",
      status: "14 Units live",
      pillFill: "#FFF4D6",
      pillText: "#927000",
      iconBg: "#222222",
      iconColor: "text-[#F3C844]",
      Icon: GraduationCap,
      x: 328,
      y: 234,
    },
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 420"
      className="absolute inset-0 h-full w-full select-none"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <filter
          id="dash-shadow"
          x="-8%"
          y="-8%"
          width="116%"
          height="120%"
        >
          <feDropShadow
            dx="0"
            dy="12"
            stdDeviation="14"
            floodColor="#222222"
            floodOpacity="0.12"
          />
        </filter>
      </defs>

      <rect width="640" height="420" fill="#F5F1E8" />
      <circle cx="560" cy="56" r="110" fill="#F3C844" fillOpacity="0.22" />
      <circle cx="70" cy="370" r="95" fill="#E0B100" fillOpacity="0.14" />

      <g filter="url(#dash-shadow)">
        <rect
          x="30"
          y="24"
          width="580"
          height="372"
          rx="22"
          fill="#FFFFFF"
          stroke="#E8E2D3"
          strokeWidth="1.5"
        />
      </g>

      {/* Dark charcoal command header */}
      <path
        d="M30 46a22 22 0 0 1 22-22h536a22 22 0 0 1 22 22v42H30V46Z"
        fill="#222222"
      />
      <rect x="52" y="42" width="28" height="28" rx="8" fill="#F3C844" />
      <GraduationCap
        x={58}
        y={48}
        width={16}
        height={16}
        className="text-[#222222]"
        aria-hidden="true"
      />
      <text x="90" y="54" fill="#F3C844" fontSize="9.5" fontWeight="700" letterSpacing="1.6">
        8AM CAMPUS HUB
      </text>
      <text x="90" y="70" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
        Connected school operations
      </text>
      <rect x="498" y="44" width="90" height="24" rx="12" fill="#F3C844" fillOpacity="0.18" />
      <m.circle
        cx="514"
        cy="56"
        r="4"
        fill="#F3C844"
        animate={{ opacity: [1, 0.35, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <text x="524" y="60" fill="#F3C844" fontSize="10" fontWeight="700">
        Live sync
      </text>

      {/* 2x2 Department cards */}
      {departments.map(({ title, subtitle, status, pillFill, pillText, iconBg, iconColor, Icon, x, y }, idx) => (
        <m.g
          key={title}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <rect
            x={x}
            y={y}
            width="260"
            height="110"
            rx="16"
            fill="#FBF8F1"
            stroke="#EAE2D0"
            strokeWidth="1.5"
          />
          <rect x={x + 16} y={y + 16} width="34" height="34" rx="10" fill={iconBg} />
          <Icon
            x={x + 25}
            y={y + 25}
            width={16}
            height={16}
            className={iconColor}
            aria-hidden="true"
          />
          <rect
            x={x + 150}
            y={y + 20}
            width="94"
            height="24"
            rx="12"
            fill={pillFill}
          />
          <text
            x={x + 197}
            y={y + 36}
            textAnchor="middle"
            fill={pillText}
            fontSize="9.5"
            fontWeight="700"
          >
            {status}
          </text>
          <text x={x + 16} y={y + 74} fill="#222222" fontSize="14" fontWeight="800">
            {title}
          </text>
          <text x={x + 16} y={y + 93} fill="#746A55" fontSize="11">
            {subtitle}
          </text>
        </m.g>
      ))}

      {/* Bottom status strip */}
      <rect
        x="52"
        y="358"
        width="536"
        height="24"
        rx="12"
        fill="#F8F6F0"
      />
      <CircleCheck
        x={64}
        y={363}
        width={14}
        height={14}
        className="text-[#55724C]"
        aria-hidden="true"
      />
      <text x="86" y="374" fill="#57534E" fontSize="10.5" fontWeight="600">
        All 10 school modules connected in one place
      </text>
      <text x="574" y="374" textAnchor="end" fill="#927000" fontSize="10" fontWeight="700">
        Updated now
      </text>
    </svg>
  );
}

function DemoBookingScene() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 420"
      className="absolute inset-0 h-full w-full select-none"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <filter
          id="demo-card-shadow"
          x="-12%"
          y="-12%"
          width="124%"
          height="128%"
        >
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="16"
            floodColor="#222222"
            floodOpacity="0.14"
          />
        </filter>
        <filter
          id="demo-pill-shadow"
          x="-15%"
          y="-20%"
          width="130%"
          height="150%"
        >
          <feDropShadow
            dx="0"
            dy="6"
            stdDeviation="8"
            floodColor="#222222"
            floodOpacity="0.12"
          />
        </filter>
      </defs>

      <rect width="640" height="420" fill="#F5F1E8" />
      <circle cx="570" cy="40" r="130" fill="#F3C844" fillOpacity="0.25" />
      <circle cx="80" cy="390" r="120" fill="#DDA77C" fillOpacity="0.2" />

      {/* Rotated backing card */}
      <rect
        x="84"
        y="62"
        width="490"
        height="302"
        rx="32"
        fill="#E6D8B5"
        transform="rotate(-5.5 320 210)"
      />

      {/* Main white booking card */}
      <g filter="url(#demo-card-shadow)">
        <rect
          x="60"
          y="48"
          width="520"
          height="316"
          rx="28"
          fill="#FFFFFF"
          fillOpacity="0.96"
        />
      </g>

      {/* Brand header */}
      <rect x="88" y="74" width="32" height="32" rx="9" fill="#F3C844" />
      <GraduationCap
        x={95}
        y={81}
        width={18}
        height={18}
        className="text-[#222222]"
        aria-hidden="true"
      />
      <text x="130" y="95" fill="#222222" fontSize="14" fontWeight="800">
        8am
      </text>

      {/* Title & Personalized pill */}
      <text x="88" y="144" fill="#222222" fontSize="24" fontWeight="800">
        Book your demo
      </text>
      <rect x="444" y="122" width="108" height="26" rx="13" fill="#FBF8F1" />
      <text
        x="498"
        y="139"
        textAnchor="middle"
        fill="#927000"
        fontSize="10"
        fontWeight="700"
        letterSpacing="1"
      >
        PERSONALIZED
      </text>
      <text x="88" y="170" fill="#746A55" fontSize="13">
        A walkthrough made for your school.
      </text>

      {/* Time slot container */}
      <rect x="88" y="196" width="464" height="134" rx="18" fill="#FBF8F1" />
      <CalendarDays
        x={108}
        y={214}
        width={16}
        height={16}
        className="text-[#927000]"
        aria-hidden="true"
      />
      <text x="132" y="227" fill="#222222" fontSize="12.5" fontWeight="700">
        Choose a time
      </text>
      <Clock
        x={478}
        y={215}
        width={14}
        height={14}
        className="text-[#746A55]"
        aria-hidden="true"
      />
      <text x="497" y="226" fill="#746A55" fontSize="11.5">
        30 min
      </text>

      {/* Morning / Afternoon buttons */}
      <rect x="108" y="250" width="206" height="56" rx="12" fill="#F3C844" />
      <CircleCheck
        x={168}
        y={270}
        width={16}
        height={16}
        className="text-[#222222]"
        aria-hidden="true"
      />
      <text x="192" y="283" fill="#222222" fontSize="13" fontWeight="700">
        Morning
      </text>

      <rect
        x="326"
        y="250"
        width="206"
        height="56"
        rx="12"
        fill="#FFFFFF"
        stroke="#E8E2D3"
        strokeWidth="1.5"
      />
      <text
        x="429"
        y="283"
        textAnchor="middle"
        fill="#57534E"
        fontSize="13"
        fontWeight="600"
      >
        Afternoon
      </text>

      {/* Top-right floating pill */}
      <m.g
        filter="url(#demo-pill-shadow)"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect
          x="442"
          y="28"
          width="148"
          height="34"
          rx="17"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
        <Video
          x={458}
          y={37}
          width={16}
          height={16}
          className="text-[#927000]"
          aria-hidden="true"
        />
        <text x="482" y="49" fill="#57534E" fontSize="11.5" fontWeight="700">
          1:1 walkthrough
        </text>
      </m.g>

      {/* Bottom-left floating pill */}
      <m.g
        filter="url(#demo-pill-shadow)"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect
          x="22"
          y="344"
          width="192"
          height="44"
          rx="22"
          fill="#FFFFFF"
          fillOpacity="0.96"
        />
        <circle cx="46" cy="366" r="15" fill="#FFF4D6" />
        <UsersRound
          x={38}
          y={358}
          width={16}
          height={16}
          className="text-[#927000]"
          aria-hidden="true"
        />
        <text x="68" y="370" fill="#57534E" fontSize="11.5" fontWeight="700">
          Made for your school
        </text>
      </m.g>
    </svg>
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
