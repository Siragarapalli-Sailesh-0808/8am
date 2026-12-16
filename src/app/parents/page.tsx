"use client";
import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";
import StickyHeader from "@/components/StickyHeader";
import FaqSection from "@/components/FaqSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const PARENT_BENEFITS = [
  {
    title: "Real-Time Bus Tracking",
    desc: "Follow your child's school bus live and receive instant RFID boarding updates.",
  },
  {
    title: "Announcements & AI Voice Alerts",
    desc: "Receive school circulars, absentee check-ins, and effortless complaint support.",
  },
  {
    title: "Smart Fees & Learning Progress",
    desc: "Pay fees online or via auto-debit, download receipts, and track LMS assignments.",
  },
];

export default function ParentsPage() {
  return (
    <main className="min-h-screen bg-white text-[#222222] overflow-x-clip">
      <StickyHeader />

      <section className="bg-[#F8F7F2] border-b border-[#E8E2D3] pt-20 pb-20 md:pt-28 md:pb-28 px-5 md:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-flex rounded-full bg-[#FFF4D6] border border-[#E0B100]/40 px-4 py-1.5 text-xs font-black text-[#B48200] mb-6">
              For Parents &amp; Guardians
            </span>
            <h1 className="display-xl font-black leading-[1.03] mb-6">
              <span className="text-[#D49B00]">Stay Connected</span>{" "}
              <span className="text-[#222222]">to Every School Day</span>
            </h1>
            <p className="text-base md:text-lg text-stone-600 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
              Live bus tracking, instant school updates, smart fee receipts, and academic progress in one calm experience.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#222222] px-8 py-4 text-sm font-black text-white shadow-xl hover:bg-black transition-colors"
            >
              <span>Recommend 8AM to Your School</span>
              <ArrowRight size={18} className="text-[#FAC515]" />
            </Link>
          </m.div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[#DFD8C8] text-left border-t border-[#DFD8C8] pt-10">
            {PARENT_BENEFITS.map((item, idx) => (
              <div key={item.title} className={idx > 0 ? "md:pl-8" : "md:pr-8"}>
                <h2 className="text-lg font-black text-[#222222] mb-2">{item.title}</h2>
                <p className="text-sm font-medium text-stone-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
