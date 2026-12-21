"use client";

import { m } from "framer-motion";
import { Bell, Bus, CircleCheck } from "lucide-react";
import { REPLAY_VIEWPORT } from "@/components/MotionPrimitives";

export default function ParentAppScene() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 420"
      className="absolute inset-0 h-full w-full select-none"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <filter
          id="parent-card-shadow"
          x="-12%"
          y="-12%"
          width="124%"
          height="128%"
        >
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="10"
            floodColor="#222222"
            floodOpacity="0.1"
          />
        </filter>
        <filter
          id="parent-phone-shadow"
          x="-15%"
          y="-10%"
          width="130%"
          height="124%"
        >
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="14"
            floodColor="#222222"
            floodOpacity="0.18"
          />
        </filter>
      </defs>

      <rect width="640" height="420" fill="#F5F1E8" />
      <circle cx="72" cy="54" r="110" fill="#F3C844" fillOpacity="0.22" />
      <rect y="280" width="640" height="140" fill="#EAE0C7" />

      {/* Left floating update card */}
      <m.g
        filter="url(#parent-card-shadow)"
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={REPLAY_VIEWPORT}
        animate={{ y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.15 },
          x: { duration: 0.5, delay: 0.15 },
          y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <rect
          x="32"
          y="58"
          width="174"
          height="128"
          rx="18"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
        <circle cx="68" cy="92" r="18" fill="#FFF4D6" />
        <Bell
          x={60}
          y={84}
          width={16}
          height={16}
          className="text-[#927000]"
          aria-hidden="true"
        />
        <text
          x="50"
          y="132"
          fill="#222222"
          fontSize="12.5"
          fontWeight="700"
        >
          Institution update
        </text>
        <text x="50" y="151" fill="#746A55" fontSize="10.5">
          Your child arrived safely
        </text>
        <text x="50" y="166" fill="#746A55" fontSize="10.5">
          this morning.
        </text>
      </m.g>

      {/* Center phone */}
      <m.g
        filter="url(#parent-phone-shadow)"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REPLAY_VIEWPORT}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <rect
          x="224"
          y="18"
          width="192"
          height="384"
          rx="32"
          fill="#FFFFFF"
          stroke="#302D29"
          strokeWidth="7"
        />
        <rect x="234" y="28" width="172" height="364" rx="23" fill="#FBF8F1" />

        {/* Phone top bar */}
        <path
          d="M234 51a23 23 0 0 1 23-23h126a23 23 0 0 1 23 23v18H234V51Z"
          fill="#FFFFFF"
        />
        <text
          x="252"
          y="53"
          fill="#222222"
          fontSize="13.5"
          fontWeight="800"
        >
          8am
        </text>
        <circle cx="386" cy="49" r="4.5" fill="#E0B100" />

        {/* Greeting */}
        <text x="250" y="88" fill="#746A55" fontSize="10.5">
          Good morning
        </text>
        <text
          x="250"
          y="108"
          fill="#222222"
          fontSize="12.5"
          fontWeight="700"
        >
          Your institution updates
        </text>

        {/* Attendance card */}
        <rect x="248" y="124" width="144" height="76" rx="13" fill="#F3C844" />
        <text
          x="258"
          y="146"
          fill="#222222"
          fontSize="9.5"
          fontWeight="700"
        >
          Today&apos;s attendance
        </text>
        <CircleCheck
          x={369}
          y={135}
          width={14}
          height={14}
          className="text-[#222222]"
          aria-hidden="true"
        />
        <text x="258" y="178" fill="#3F3A31" fontSize="9" fontWeight="600">
          Present · Checked in 8:12
        </text>

        {/* Announcement card */}
        <rect
          x="248"
          y="210"
          width="144"
          height="74"
          rx="13"
          fill="#FFFFFF"
          stroke="#E8E2D3"
          strokeWidth="1.2"
        />
        <text
          x="258"
          y="232"
          fill="#222222"
          fontSize="9.5"
          fontWeight="700"
        >
          Latest announcement
        </text>
        <text x="260" y="252" fill="#746A55" fontSize="9.5">
          Parent-teacher meeting
        </text>
        <text x="260" y="266" fill="#746A55" fontSize="9.5">
          this Friday.
        </text>

        {/* Bus status row */}
        <rect
          x="248"
          y="294"
          width="144"
          height="46"
          rx="13"
          fill="#FFFFFF"
          stroke="#E8E2D3"
          strokeWidth="1.2"
        />
        <Bus
          x={260}
          y={309}
          width={16}
          height={16}
          className="text-[#927000]"
          aria-hidden="true"
        />
        <text x="284" y="321" fill="#57534E" fontSize="10" fontWeight="600">
          Bus is on its way
        </text>

        {/* Bottom home indicator */}
        <rect x="296" y="372" width="48" height="4" rx="2" fill="#D8D1C4" />
      </m.g>

      {/* Right floating card */}
      <m.g
        filter="url(#parent-card-shadow)"
        initial={{ opacity: 0, x: 12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={REPLAY_VIEWPORT}
        animate={{ y: [0, 6, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.25 },
          x: { duration: 0.5, delay: 0.25 },
          y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <rect
          x="434"
          y="272"
          width="174"
          height="70"
          rx="16"
          fill="#FFFFFF"
          fillOpacity="0.96"
        />
        <text
          x="450"
          y="300"
          fill="#222222"
          fontSize="12"
          fontWeight="700"
        >
          Always in the loop
        </text>
        <text x="450" y="320" fill="#746A55" fontSize="10">
          Updates when they matter
        </text>
      </m.g>
    </svg>
  );
}
