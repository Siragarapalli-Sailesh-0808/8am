"use client";
import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import StickyHeader from "@/components/StickyHeader";
import CorePillarsSection from "@/components/CorePillarsSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";

export default function CompanyPage() {
  return (
    <main className="bg-white min-h-screen text-[#222222] overflow-x-clip">
      <StickyHeader />

      <section className="bg-[#1C1917] pt-20 pb-24 md:pt-28 md:pb-32 px-5 md:px-8 text-white text-center">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-4xl"
        >
          <span className="inline-flex rounded-full bg-[#FAC515] px-4 py-1.5 text-xs font-black text-[#222222] mb-6">
            About 8AM
          </span>
          <h1 className="display-xl font-black leading-[1.03] mb-6">
            <span className="text-[#FAC515]">Built for Modern</span>
            <br />
            <span className="text-white">Indian Schools</span>
          </h1>
          <p className="text-base md:text-xl text-white/80 font-medium max-w-2xl mx-auto mb-9 leading-relaxed">
            8AM brings centralized school management, academic learning, AI communication, live transport, and smart fees together in one dependable platform.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#E0B100] px-8 py-4 text-sm font-black text-[#222222] shadow-xl hover:bg-[#FAC515] transition-colors"
          >
            <span>Talk to Our Team</span>
            <ArrowRight size={17} />
          </Link>
        </m.div>
      </section>

      <CorePillarsSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
