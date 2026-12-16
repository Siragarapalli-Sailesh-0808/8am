"use client";
import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowRight, MessageCircle, CheckCircle2, Sparkles } from "lucide-react";
import { DEMO_WHATSAPP } from "@/lib/site";

export const FinalCTA = () => {
  return (
    <section className="relative bg-gradient-to-b from-white via-white to-[#1C1917] pt-10 pb-12 px-5 md:px-8">
      <div className="mx-auto max-w-6xl">
        <m.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[32px] md:rounded-[40px] bg-gradient-to-br from-[#FDE68A] via-[#FCD34D] to-[#E0B100] p-8 sm:p-12 md:p-14 text-[#222222] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)]"
        >
          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1 text-[11px] font-black uppercase tracking-wider text-[#222222]">
                <Sparkles className="h-3.5 w-3.5 text-[#B48200]" />
                <span>Seamless Setup · Complete School OS</span>
              </div>

              <h2 className="display-md mb-4 font-black leading-[1.04] text-[#222222]">
                Transform Your School&apos;s Operations Today!
              </h2>

              <p className="mx-auto lg:mx-0 mb-8 max-w-xl text-base font-semibold leading-relaxed text-[#222222]/80">
                Unify multi-branch administration, smart fees &amp; auto-debits, LMS, AI voice calling, RFID, and live bus tracking on one modern platform.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#222222] px-7 py-4 text-sm font-black text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-black"
                >
                  <span>Get Started Today</span>
                  <ArrowRight size={17} className="text-[#FAC515]" />
                </Link>
                <a
                  href={DEMO_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-black text-[#222222] shadow-md transition-colors hover:bg-[#F8F7F2]"
                >
                  <MessageCircle size={17} className="text-[#25D366]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white/95 p-6 shadow-xl border border-white space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-[#B48200]">
                    Seamless Rollout
                  </span>
                  <span className="rounded-full bg-[#FFF4D6] px-2.5 py-0.5 text-[10px] font-black text-[#222222]">
                    Fast Onboarding
                  </span>
                </div>
                <div className="space-y-2.5">
                  {[
                    "Branches, Roles, Students & Staff Imported",
                    "Buses, GPS Devices & RFID Cards Mapped",
                    "Smart Fee Mandates & AI Voice Activated",
                  ].map((step) => (
                    <div
                      key={step}
                      className="flex items-center gap-2.5 rounded-xl bg-[#F8F7F2] px-3.5 py-2.5 text-xs font-bold text-[#222222]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B48200]" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
};

export default FinalCTA;
