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
import { REPLAY_VIEWPORT } from "@/components/MotionPrimitives";
import ParentAppScene from "@/components/ParentAppScene";

type IllustrationVariant = "demo-booking" | "institution-dashboard" | "parent-app";

const labels: Record<IllustrationVariant, string> = {
  "demo-booking": "Illustration of booking a personalized 8am institution demo",
  "institution-dashboard": "Illustration of an institution administration dashboard",
  "parent-app": "Illustration of a parent institution app with updates",
};

function InstitutionDashboardScene() {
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
        Connected institution operations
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
          viewport={REPLAY_VIEWPORT}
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
        All 10 institution modules connected in one place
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
        A walkthrough made for your institution.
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
          Made for your institution
        </text>
      </m.g>
    </svg>
  );
}

export default function InstitutionTechIllustration({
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
      {variant === "demo-booking" && <DemoBookingScene />}
      {variant === "institution-dashboard" && <InstitutionDashboardScene />}
      {variant === "parent-app" && <ParentAppScene />}
    </div>
  );
}
