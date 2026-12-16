"use client";
import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";
import StickyHeader from "@/components/StickyHeader";
import CorePillarsSection from "@/components/CorePillarsSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function SchoolsPage() {
  return (
    <main className="w-full bg-white text-[#222222]">
      <StickyHeader />

      <section className="bg-[#1C1917] pt-20 pb-24 md:pt-28 md:pb-32 px-5 md:px-8 text-white text-center">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-4xl"
        >
          <span className="inline-flex items-center rounded-full bg-[#FAC515] px-4 py-1.5 text-xs font-black text-[#222222] mb-6">
            For Schools &amp; Leadership
          </span>
          <h1 className="display-xl font-black leading-[1.03] mb-6">
            <span className="text-[#FAC515]">Centralized School</span>
            <br />
            <span className="text-white">Management &amp; Ops</span>
          </h1>
          <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-8 font-medium leading-relaxed">
            Run multiple campuses, academics, AI parent communication, live transport, and smart fees with real-time reporting in one place.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#E0B100] px-8 py-4 text-sm font-black text-[#222222] shadow-xl hover:bg-[#FAC515] transition-colors"
          >
            <span>Book a Free Demo</span>
            <ArrowRight size={18} />
          </Link>
        </m.div>
      </section>

      <CorePillarsSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
