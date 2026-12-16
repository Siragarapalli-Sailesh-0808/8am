"use client";

import React from "react";
import { m } from "framer-motion";
import { Bus, PhoneCall, MessageSquareWarning, GraduationCap } from "lucide-react";

const DAILY_FLOWS = [
  {
    time: "07:15 AM",
    label: "Smart Transport",
    title: "Bus Dispatch, GPS Signal & RFID Boarding",
    desc: "GPS devices stream live bus locations along assigned routes while students tap RFID cards at stops, updating attendance and parent alerts instantly.",
    signal: "GPS + RFID Synced",
    icon: Bus,
  },
  {
    time: "08:30 AM",
    label: "AI Automation",
    title: "Absentee Detection & AI Parent Calling",
    desc: "Absent students trigger an automated AI voice call to linked guardians, capturing the spoken reason and logging follow-up records automatically.",
    signal: "AI Call Logged",
    icon: PhoneCall,
  },
  {
    time: "01:45 PM",
    label: "Parent Desk",
    title: "Inbound Voice Call to Complaint Ticket",
    desc: "Parents calling in speak naturally with 8AM's AI voice desk, which understands the issue and files a trackable complaint record for school staff.",
    signal: "Ticket Auto-Created",
    icon: MessageSquareWarning,
  },
  {
    time: "Term End",
    label: "Fees & Academics",
    title: "Auto-Debit Settlement, LMS & Class Promotion",
    desc: "Fee reminders and auto-debits settle dues cleanly, LMS assessments finalize, and Student Academic Promotion advances classes to the next year.",
    signal: "Rollover Complete",
    icon: GraduationCap,
  },
];

export default function PlatformHighlights() {
  return (
    <section
      id="workflow"
      className="bg-[#1C1917] text-white py-16 md:py-24 px-5 md:px-8 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Editorial Header */}
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="mb-2 text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-[#FAC515]">
              A Day on 8AM
            </p>
            <h2 className="display-md font-black text-white">
              From Morning Boarding to Term Promotion
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base font-medium text-white/70">
            See how every campus operation runs in sync from the first bus pickup to year-end rollover.
          </p>
        </div>

        {/* Chronological Time-Ledger View (Zero Card Boxes) */}
        <div className="divide-y divide-white/15 border-y border-white/15">
          {DAILY_FLOWS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <m.div
                key={step.time}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-center md:gap-8 transition-colors hover:bg-white/[0.03] px-2 sm:px-4"
              >
                {/* Col 1: Time & Icon */}
                <div className="md:col-span-3 flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FAC515] text-[#1C1917] transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-black text-[#FAC515] leading-none">
                      {step.time}
                    </p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-white/60">
                      {step.label}
                    </p>
                  </div>
                </div>

                {/* Col 2: Title & Summary */}
                <div className="md:col-span-6">
                  <h3 className="text-lg sm:text-xl font-black text-white mb-1.5 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-white/75">
                    {step.desc}
                  </p>
                </div>

                {/* Col 3: Live Outcome Indicator */}
                <div className="md:col-span-3 flex md:justify-end">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-black text-[#FAC515]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FAC515]" />
                    {step.signal}
                  </span>
                </div>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
