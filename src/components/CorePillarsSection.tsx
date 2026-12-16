"use client";

import React, { useState } from "react";
import { Building2, GraduationCap, PhoneCall, Bus, CreditCard } from "lucide-react";

type PetalConfig = {
  id: number;
  titleLine1: string;
  descLines: [string, string, string];
  rimLight: string;
  rimDark: string;
  iconBgHex: string;
  iconStrokeHex: string;
  titleHex: string;
  dotColor: string;
  cx: number;
  cy: number;
  icon: React.ElementType;
};

// Rotated centers of (392, 182) around (400, 400) in 72° steps
const PETALS: PetalConfig[] = [
  {
    id: 1,
    titleLine1: "CENTRALIZED ADMIN",
    descLines: ["Manage multiple schools,", "students, staff, parents", "& daily operations."],
    rimLight: "#FAC515",
    rimDark: "#C99700",
    iconBgHex: "#FFF4D6",
    iconStrokeHex: "#B48200",
    titleHex: "#B48200",
    dotColor: "#E0B100",
    cx: 392,
    cy: 182,
    icon: Building2,
  },
  {
    id: 2,
    titleLine1: "ACADEMICS & LMS",
    descLines: ["Admissions, records,", "promotions, materials,", "quizzes & progress."],
    rimLight: "#F59E0B",
    rimDark: "#B45309",
    iconBgHex: "#FEF3C7",
    iconStrokeHex: "#B45309",
    titleHex: "#B45309",
    dotColor: "#F59E0B",
    cx: 604.8,
    cy: 325,
    icon: GraduationCap,
  },
  {
    id: 3,
    titleLine1: "AI & COMMUNICATION",
    descLines: ["Announcements, parent", "messages, complaints,", "AI calls & absentees."],
    rimLight: "#3A3A3A",
    rimDark: "#171717",
    iconBgHex: "#222222",
    iconStrokeHex: "#FAC515",
    titleHex: "#222222",
    dotColor: "#222222",
    cx: 534.6,
    cy: 571.7,
    icon: PhoneCall,
  },
  {
    id: 4,
    titleLine1: "SMART TRANSPORT",
    descLines: ["Buses, drivers, routes,", "RFID cards, GPS units", "& live bus tracking."],
    rimLight: "#D49B00",
    rimDark: "#8C6200",
    iconBgHex: "#FDF7E7",
    iconStrokeHex: "#8C6200",
    titleHex: "#8C6200",
    dotColor: "#B48200",
    cx: 278.4,
    cy: 581.1,
    icon: Bus,
  },
  {
    id: 5,
    titleLine1: "FEES & ANALYTICS",
    descLines: ["Fee structures, online", "payments, auto-debits,", "dues & live reports."],
    rimLight: "#57534E",
    rimDark: "#292524",
    iconBgHex: "#F4EFE4",
    iconStrokeHex: "#292524",
    titleHex: "#292524",
    dotColor: "#57534E",
    cx: 190.2,
    cy: 340.2,
    icon: CreditCard,
  },
];

// Generous swept-tail blade petal in 800x800 space (rotated 5x by 72° around 400,400)
const PETAL_PATH =
  "M 136 198 C 215 92, 415 58, 502 124 C 546 164, 526 254, 446 282 C 390 258, 344 276, 308 306 C 254 242, 194 212, 136 198 Z";

export default function CorePillarsSection() {
  const [activeId, setActiveId] = useState<number>(1);

  return (
    <section
      id="features"
      className="bg-white border-t border-[#E8E2D3] py-12 md:py-16 px-3 sm:px-5 md:px-8 scroll-mt-20"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <header className="mx-auto mb-4 sm:mb-6 md:mb-8 max-w-2xl text-center">
          <p className="mb-1.5 text-xs sm:text-sm font-black tracking-wide text-[#B48200]">
            Platform Capabilities
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#222222]">
            Five Core Pillars. One Calm System.
          </h2>
        </header>

        {/* UNIFIED RESPONSIVE 5-PETAL RADIAL INFOGRAPHIC (Same look on Mobile & Desktop) */}
        <div className="relative mx-auto w-full max-w-[420px] sm:max-w-[480px] md:max-w-[540px] aspect-square select-none">
          <svg
            viewBox="40 40 720 720"
            className="h-full w-full overflow-visible"
            role="img"
            aria-label="Five core pillars of 8AM school management platform"
          >
            <defs>
              <filter id="petalShadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#222222" floodOpacity="0.13" />
              </filter>
              <filter id="petalShadowActive" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#B48200" floodOpacity="0.26" />
              </filter>
              <linearGradient id="hubRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FAC515" />
                <stop offset="100%" stopColor="#B48200" />
              </linearGradient>
              {PETALS.map((p, idx) => (
                <linearGradient
                  key={p.id}
                  id={`rimGrad-${idx}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor={p.rimLight} />
                  <stop offset="100%" stopColor={p.rimDark} />
                </linearGradient>
              ))}
            </defs>

            {/* 5 Swept Petals */}
            {PETALS.map((petal, idx) => {
              const isActive = petal.id === activeId;
              return (
                <g
                  key={petal.id}
                  transform={`rotate(${idx * 72} 400 400)`}
                  filter={isActive ? "url(#petalShadowActive)" : "url(#petalShadow)"}
                  className="cursor-pointer"
                  onClick={() => setActiveId(petal.id)}
                  onMouseEnter={() => setActiveId(petal.id)}
                >
                  <path
                    d={PETAL_PATH}
                    fill={`url(#rimGrad-${idx})`}
                    stroke={`url(#rimGrad-${idx})`}
                    strokeWidth={isActive ? 16 : 13}
                    strokeLinejoin="round"
                  />
                  <path
                    d={PETAL_PATH}
                    fill={isActive ? "#FFFDF7" : "#FFFFFF"}
                    stroke="#E8E2D3"
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}

            {/* Center 3D Hub Ring */}
            <g filter="url(#petalShadow)">
              <circle cx="400" cy="400" r="112" fill="url(#hubRingGrad)" />
              <circle cx="400" cy="400" r="98" fill="#FFFFFF" />
            </g>

            {/* Center Hub Typography */}
            <text
              x="400"
              y="390"
              textAnchor="middle"
              fontSize="26"
              fontWeight="900"
              fill="#D49B00"
              letterSpacing="-0.5"
            >
              5 PILLARS
            </text>
            <text
              x="400"
              y="414"
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="900"
              fill="#222222"
              letterSpacing="3"
            >
              8AM PLATFORM
            </text>
            {PETALS.map((p, idx) => (
              <circle
                key={p.id}
                cx={368 + idx * 16}
                cy={436}
                r={p.id === activeId ? 5 : 4}
                fill={p.dotColor}
                opacity={p.id === activeId ? 1 : 0.7}
              />
            ))}

            {/* Upright Vector Text + Icons Strictly Inside Each Petal */}
            {PETALS.map((petal) => {
              const Icon = petal.icon;
              return (
                <g
                  key={`label-${petal.id}`}
                  className="cursor-pointer"
                  onClick={() => setActiveId(petal.id)}
                  onMouseEnter={() => setActiveId(petal.id)}
                >
                  <circle
                    cx={petal.cx}
                    cy={petal.cy - 36}
                    r="16"
                    fill={petal.iconBgHex}
                  />
                  <Icon
                    x={petal.cx - 8}
                    y={petal.cy - 44}
                    width={16}
                    height={16}
                    color={petal.iconStrokeHex}
                  />
                  <text
                    x={petal.cx}
                    y={petal.cy - 4}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="900"
                    fill={petal.titleHex}
                    letterSpacing="0.3"
                  >
                    {petal.titleLine1}
                  </text>
                  <text
                    x={petal.cx}
                    y={petal.cy + 14}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fill="#57534E"
                  >
                    <tspan x={petal.cx} dy="0">
                      {petal.descLines[0]}
                    </tspan>
                    <tspan x={petal.cx} dy="15">
                      {petal.descLines[1]}
                    </tspan>
                    <tspan x={petal.cx} dy="15">
                      {petal.descLines[2]}
                    </tspan>
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
