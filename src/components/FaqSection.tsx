"use client";

import React, { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "How does Centralized School Management support multiple campuses?",
    a: "You can manage multiple schools, students, staff, parents, administrators, and daily operations from one unified platform with role-appropriate access.",
  },
  {
    q: "What is included in Smart Academic & Learning Management?",
    a: "It covers admissions, student records, academic promotions, digital learning materials, assignments, assessments, and student progress tracking.",
  },
  {
    q: "How does Communication & AI Automation work?",
    a: "Schools can manage announcements, parent communication, and complaints alongside AI-powered voice calls and automated absentee notifications that record parent responses.",
  },
  {
    q: "How do RFID cards, GPS devices, and bus tracking connect?",
    a: "In Smart Transportation & Tracking, you register GPS devices to buses, assign RFID cards and routes to students, manage drivers, and track buses live in real time.",
  },
  {
    q: "What does Smart Fees & Analytics automate?",
    a: "It handles fee structures, online payments, auto-debits, instant receipts, pending dues, payment reminders, centralized dashboards, and operational reports.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20 md:py-28 px-5 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-3 text-sm font-black tracking-wide text-[#B48200]">FAQs</p>
            <h2 className="display-md mb-4 font-black text-[#222222]">
              Frequently Asked Questions
            </h2>
            <p className="text-base font-medium leading-relaxed text-stone-600">
              Quick answers on school operations, LMS, AI communication, live fleet tracking, and smart fees.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E8E2D3] border-y border-[#E8E2D3]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  >
                    <span
                      className={`text-sm sm:text-base font-black leading-snug transition-colors ${
                        isOpen ? "text-[#B48200]" : "text-[#222222] hover:text-[#B48200]"
                      }`}
                    >
                      {item.q}
                    </span>
                    <span className="shrink-0 text-[#B48200]">
                      {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm font-medium leading-relaxed text-stone-600">
                          {item.a}
                        </p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
