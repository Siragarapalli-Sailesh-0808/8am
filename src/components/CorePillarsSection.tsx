"use client";

import React, { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import {
  Building2,
  GraduationCap,
  PhoneCall,
  Bus,
  CreditCard,
  CheckCircle2,
  Cpu,
  Radio,
  BookOpen,
  BarChart3,
  Megaphone,
} from "lucide-react";
import { CORE_FEATURES } from "@/lib/features";

const ICONS = [Building2, GraduationCap, PhoneCall, Bus, CreditCard];

function FeaturePreview({ activeId }: { activeId: number }) {
  if (activeId === 1) {
    return (
      <div className="rounded-3xl bg-[#F8F7F2] p-6 sm:p-8 border border-[#E8E2D3] space-y-5">
        <div className="flex items-center justify-between border-b border-[#DFD8C8] pb-4">
          <div>
            <p className="text-sm font-black text-[#222222]">Multi-School Command</p>
            <p className="text-xs font-medium text-stone-500">Centralized School Management</p>
          </div>
          <span className="rounded-full bg-[#222222] px-3 py-1 text-[10px] font-black text-[#FAC515]">
            Unified Control
          </span>
        </div>

        <div className="divide-y divide-[#DFD8C8]">
          {[
            { role: "Schools & Branches", detail: "Manage multiple campuses from one login" },
            { role: "Students & Parents", detail: "Linked family and student directory" },
            { role: "Staff & Administrators", detail: "Role-scoped daily operations" },
          ].map((row) => (
            <div key={row.role} className="py-3 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black text-[#222222]">{row.role}</p>
                <p className="text-[11px] font-medium text-stone-500">{row.detail}</p>
              </div>
              <CheckCircle2 className="h-4 w-4 text-[#B48200] shrink-0" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeId === 2) {
    return (
      <div className="rounded-3xl bg-[#FFF4D6] p-6 sm:p-8 border border-[#E0B100]/40 space-y-5">
        <div className="flex items-center justify-between border-b border-[#E0B100]/25 pb-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-[#222222]" />
            <p className="text-sm font-black text-[#222222]">Academics &amp; LMS Hub</p>
          </div>
          <span className="rounded-full bg-white px-3 py-1 text-[10px] font-black text-[#B48200]">
            Synced
          </span>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl bg-white p-4 border border-[#E8E2D3]">
            <p className="text-xs font-black text-[#222222]">Admissions &amp; Student Records</p>
            <p className="mt-1 text-[11px] font-medium text-stone-600">
              Track enrollment, academic history, and automatic class promotions each year.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-4 border border-[#E8E2D3]">
            <p className="text-xs font-black text-[#222222]">Digital Learning &amp; Assessments</p>
            <p className="mt-1 text-[11px] font-medium text-stone-600">
              Publish study materials, assignments, assessments, and monitor learning progress.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (activeId === 3) {
    return (
      <div className="rounded-3xl bg-[#222222] p-6 sm:p-8 text-white shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <span className="text-xs font-black uppercase tracking-wider text-[#FAC515]">
            Communication &amp; AI Automation
          </span>
          <PhoneCall className="h-4 w-4 text-[#FAC515]" />
        </div>

        <div className="rounded-2xl bg-white/10 p-4 border border-white/10">
          <p className="text-[10px] font-black uppercase tracking-wider text-[#FAC515] mb-1">
            Automated Absentee Voice Call
          </p>
          <p className="text-xs font-semibold text-white/90 leading-relaxed">
            AI automatically calls parents when students are absent, logs the reason, and updates follow-up records.
          </p>
        </div>

        <div className="flex items-start gap-3 pt-1">
          <Megaphone className="h-4 w-4 text-[#FAC515] shrink-0 mt-0.5" />
          <p className="text-xs text-white/80 leading-relaxed">
            Centralize school announcements, parent messages, and AI-assisted complaint tracking in one queue.
          </p>
        </div>
      </div>
    );
  }

  if (activeId === 4) {
    return (
      <div className="rounded-3xl bg-[#1C1917] p-6 sm:p-8 text-white shadow-xl space-y-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <span className="text-xs font-black uppercase tracking-wider text-[#FAC515]">
            Fleet, Hardware &amp; Live Tracking
          </span>
          <span className="rounded-full bg-[#FAC515] px-2.5 py-0.5 text-[10px] font-black text-[#222222]">
            LIVE
          </span>
        </div>

        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold">Buses, Drivers &amp; Routes</span>
            <span className="text-[#FAC515] font-semibold">Student Assignments Active</span>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <span className="inline-flex items-center gap-2 font-bold">
              <Cpu className="h-4 w-4 text-[#FAC515]" /> GPS Device #G-204
            </span>
            <span className="text-white/75">Mapped to Bus 04</span>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <span className="inline-flex items-center gap-2 font-bold">
              <Radio className="h-4 w-4 text-[#FAC515]" /> RFID Student Cards
            </span>
            <span className="text-white/75">Real-Time Boarding</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-[#F8F7F2] p-6 sm:p-8 border border-[#E8E2D3] space-y-5">
      <div className="flex items-center justify-between border-b border-[#DFD8C8] pb-4">
        <div>
          <p className="text-sm font-black text-[#222222]">Smart Fees &amp; Analytics</p>
          <p className="text-xs font-medium text-stone-500">Fee Structures, Auto-Debits &amp; Reports</p>
        </div>
        <BarChart3 className="h-5 w-5 text-[#B48200]" />
      </div>

      <div className="divide-y divide-[#DFD8C8] text-xs">
        <div className="py-3 flex items-center justify-between">
          <span className="font-black text-[#222222]">Online Payments &amp; Auto-Debits</span>
          <span className="font-bold text-[#B48200]">Instant Receipts</span>
        </div>
        <div className="py-3 flex items-center justify-between">
          <span className="font-black text-[#222222]">Pending Dues &amp; Reminders</span>
          <span className="font-bold text-[#B48200]">Automated Alerts</span>
        </div>
        <div className="py-3 flex items-center justify-between">
          <span className="font-black text-[#222222]">Dashboards &amp; Reports</span>
          <span className="font-bold text-[#B48200]">Live Operations</span>
        </div>
      </div>
    </div>
  );
}

export default function CorePillarsSection() {
  const [activeId, setActiveId] = useState<number>(1);
  const activeFeature = CORE_FEATURES.find((f) => f.id === activeId) ?? CORE_FEATURES[0];

  return (
    <section
      id="features"
      className="bg-white border-t border-[#E8E2D3] py-20 md:py-28 px-5 md:px-8 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 md:mb-16 max-w-2xl">
          <p className="mb-2 text-sm font-black tracking-wide text-[#B48200]">
            Platform Capabilities
          </p>
          <h2 className="display-lg mb-4 font-black text-[#222222]">
            Five Core Pillars. One Calm System.
          </h2>
          <p className="text-base md:text-lg font-medium text-stone-600">
            Select any pillar to inspect how 8AM unifies school administration, academics, AI automation, transport, and finance.
          </p>
        </header>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Clean Hairline Interactive List of ONLY the 5 Features */}
          <div className="lg:col-span-7 divide-y divide-[#E8E2D3] border-y border-[#E8E2D3]">
            {CORE_FEATURES.map((feature, idx) => {
              const Icon = ICONS[idx] ?? Building2;
              const isActive = feature.id === activeId;
              return (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => setActiveId(feature.id)}
                  className={`w-full text-left py-6 px-3 sm:px-5 transition-colors flex items-start gap-4 cursor-pointer ${
                    isActive ? "bg-[#FDF7E7]" : "hover:bg-[#F8F7F2]"
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? "bg-[#222222] text-[#FAC515]"
                        : "bg-[#FFF4D6] text-[#B48200]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <h3 className="text-lg font-black text-[#222222] leading-snug">
                        {feature.id}. {feature.title}
                      </h3>
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#B48200]">
                        {feature.tag}
                      </span>
                    </div>
                    <p className="text-sm font-medium leading-relaxed text-stone-600">
                      {feature.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Interactive Preview for Selected Feature */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <m.div
                key={activeFeature.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
              >
                <FeaturePreview activeId={activeFeature.id} />
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
