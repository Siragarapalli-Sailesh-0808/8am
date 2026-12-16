"use client";

import React, { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Bus, PhoneCall, MessageSquareWarning, GraduationCap, MapPin, Radio, ArrowRight } from "lucide-react";

const DAILY_FLOWS = [
  {
    time: "07:15 AM",
    label: "Fleet & RFID",
    title: "Bus Dispatch, GPS Signal & RFID Boarding",
    desc: "Mapped GPS devices stream live bus coordinates along assigned routes while students tap their registered RFID cards at each stop, updating attendance and parent notifications instantly.",
    highlight: "Device Management ↔ Live Bus Tracking ↔ RFID Identification",
    icon: Bus,
  },
  {
    time: "08:30 AM",
    label: "AI Absentee",
    title: "Absentee Detection & AI Parent Calling",
    desc: "Any student marked absent triggers an automated AI voice call to their linked guardian, records the spoken absence reason, and saves a structured follow-up record for teachers and staff.",
    highlight: "Student Attendance → AI Voice Call → Guardian Follow-Up Log",
    icon: PhoneCall,
  },
  {
    time: "01:45 PM",
    label: "Voice Desk",
    title: "Inbound Voice Call to Complaint Ticket",
    desc: "Parents calling the school helpline speak naturally with 8AM's AI voice desk, which understands the concern and automatically generates a trackable complaint record for school resolution.",
    highlight: "Inbound Parent Call → AI Comprehension → Ticket Created",
    icon: MessageSquareWarning,
  },
  {
    time: "Term End",
    label: "Fees & Promotion",
    title: "Auto-Debit Settlement, LMS & Class Promotion",
    desc: "Pending fee reminders and auto-debits settle tuition cleanly, LMS assessment progress finalizes, and Student Academic Promotion moves batches smoothly to the next class.",
    highlight: "Smart Fee Auto-Debits → LMS Progress → Next Class Rollover",
    icon: GraduationCap,
  },
];

const ROUTE_NODES = [
  { label: "Campus", x: "18%", y: "28%", icon: MapPin, color: "bg-[#222222] text-[#FAC515]" },
  { label: "GPS Bus", x: "66%", y: "22%", icon: Bus, color: "bg-[#FAC515] text-[#222222]" },
  { label: "RFID Tap", x: "32%", y: "66%", icon: Radio, color: "bg-[#B48200] text-white" },
  { label: "AI Voice", x: "74%", y: "68%", icon: PhoneCall, color: "bg-[#222222] text-white" },
];

export default function PlatformHighlights() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const current = DAILY_FLOWS[activeStep];
  const CurrentIcon = current.icon;

  return (
    <section id="workflow" className="bg-[#F8F7F2] py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-2 text-sm font-black tracking-wide text-[#B48200]">
            A Day on 8AM
          </p>
          <h2 className="display-md mb-4 font-black text-[#222222]">
            How Every Workflow Connects Through the Day
          </h2>
        </div>

        {/* Horizontal Interactive Timeline Track */}
        <div className="relative mb-14">
          <div
            aria-hidden
            className="hidden md:block absolute top-6 left-[10%] right-[10%] h-0.5 bg-[#E8E2D3]"
          >
            <div
              className="h-full bg-[#E0B100] transition-all duration-300"
              style={{ width: `${(activeStep / (DAILY_FLOWS.length - 1)) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {DAILY_FLOWS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.time}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className="group relative flex flex-col items-center text-center cursor-pointer focus:outline-none"
                >
                  <div
                    className={`relative z-10 mb-3 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white transition-all duration-200 ${
                      isActive
                        ? "bg-[#222222] text-[#FAC515] scale-110 shadow-lg"
                        : idx < activeStep
                        ? "bg-[#E0B100] text-[#222222]"
                        : "bg-[#F8F7F2] text-stone-500 border-[#E8E2D3] group-hover:bg-[#FFF4D6]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`text-[11px] font-black uppercase tracking-widest ${
                      isActive ? "text-[#B48200]" : "text-stone-400"
                    }`}
                  >
                    {step.time}
                  </span>
                  <span
                    className={`mt-0.5 text-sm font-black ${
                      isActive ? "text-[#222222]" : "text-stone-600"
                    }`}
                  >
                    {step.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Split Stage Below Timeline */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 border-t border-[#E8E2D3] pt-12">
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <m.div
                key={current.time}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.22 }}
              >
                <div className="mb-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#B48200]">
                  <CurrentIcon className="h-4 w-4" />
                  <span>{current.time} · Live Automation</span>
                </div>
                <h3 className="mb-4 text-2xl sm:text-3xl font-black text-[#222222] leading-tight">
                  {current.title}
                </h3>
                <p className="mb-6 text-base font-medium leading-relaxed text-stone-600">
                  {current.desc}
                </p>
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-black text-[#222222] border-b-2 border-[#E0B100] pb-1">
                  <ArrowRight className="h-4 w-4 text-[#B48200]" />
                  <span>{current.highlight}</span>
                </div>
              </m.div>
            </AnimatePresence>
          </div>

          {/* Open Dotted Orbit Illustration */}
          <div className="lg:col-span-6">
            <div className="relative h-64 sm:h-72 w-full">
              <div
                aria-hidden
                className="absolute inset-0 rounded-full opacity-45"
                style={{
                  backgroundImage: "radial-gradient(#B48200 1.4px, transparent 1.4px)",
                  backgroundSize: "20px 20px",
                }}
              />
              <svg viewBox="0 0 400 240" className="relative z-10 h-full w-full" fill="none" aria-hidden="true">
                <path
                  d="M75 75 Q 190 35 265 60 T 295 175"
                  stroke="#222222"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  opacity="0.35"
                />
                <path
                  d="M75 75 Q 100 160 135 175 T 295 175"
                  stroke="#E0B100"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  opacity="0.8"
                />
              </svg>

              {ROUTE_NODES.map((node, idx) => {
                const Icon = node.icon;
                const highlighted = idx === activeStep;
                return (
                  <m.div
                    key={node.label}
                    animate={{
                      y: [0, idx % 2 === 0 ? -5 : 5, 0],
                      scale: highlighted ? 1.12 : 1,
                    }}
                    transition={{
                      y: { duration: 4 + idx, repeat: Infinity, ease: "easeInOut" },
                      scale: { duration: 0.25 },
                    }}
                    style={{ left: node.x, top: node.y }}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1"
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-4 border-white shadow-lg ${
                        node.color
                      } ${highlighted ? "ring-4 ring-[#E0B100]/50" : ""}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-[11px] font-black text-[#222222] shadow-sm border border-[#E8E2D3]">
                      {node.label}
                    </span>
                  </m.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
