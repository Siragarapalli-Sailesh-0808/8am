"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Bus,
  PhoneCall,
  CreditCard,
  BookOpen,
  Building2,
  Radio,
  CheckCircle2,
} from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

const LIVE_FEED = [
  {
    id: "transport",
    badge: "Smart Transportation",
    title: "Bus 04 · Live GPS & RFID Boarding",
    detail: "RFID #4092 verified · Parent arrival update sent",
    icon: Bus,
  },
  {
    id: "ai",
    badge: "Communication & AI",
    title: "AI Absentee Voice Call Completed",
    detail: "Guardian reason logged · Follow-up record saved",
    icon: PhoneCall,
  },
  {
    id: "fees",
    badge: "Smart Fees & Analytics",
    title: "Auto-Debit Settled · Receipt #8AM-904",
    detail: "Pending dues cleared & live dashboard updated",
    icon: CreditCard,
  },
  {
    id: "academics",
    badge: "Academic & Learning",
    title: "LMS Assessment & Class Promotion",
    detail: "Progress synced · Academic year rollover ready",
    icon: BookOpen,
  },
];

function HeroAmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);

    const nodes = Array.from({ length: 18 }, (_, i) => ({
      angle: (i / 18) * Math.PI * 2,
      radiusX: 0.25 + (i % 4) * 0.07,
      radiusY: 0.2 + (i % 3) * 0.06,
      speed: (i % 2 === 0 ? 1 : -1) * (0.00025 + (i % 4) * 0.00008),
      size: 2.2 + (i % 3) * 1.2,
      color: i % 2 === 0 ? "rgba(224, 177, 0, 0.55)" : "rgba(34, 34, 34, 0.16)",
    }));

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.68;
      const cy = height * 0.5;
      [0.22, 0.34].forEach((scale, idx) => {
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          width * scale,
          height * (scale * 0.72),
          (idx === 0 ? 1 : -1) * 0.15 + Math.sin(t * 0.0003) * 0.04,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle =
          idx === 0 ? "rgba(224, 177, 0, 0.24)" : "rgba(34, 34, 34, 0.07)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      nodes.forEach((n) => {
        const a = n.angle + t * n.speed;
        const x = cx + Math.cos(a) * width * n.radiusX;
        const y = cy + Math.sin(a) * height * n.radiusY;
        ctx.beginPath();
        ctx.arc(x, y, n.size, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();
      });

      if (!prefersReduced) {
        t += 16;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
    />
  );
}

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % LIVE_FEED.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const current = LIVE_FEED[activeIndex];
  const FeedIcon = current.icon;

  return (
    <section className="relative overflow-hidden bg-[#F8F7F2] pt-14 pb-20 md:pt-20 md:pb-28 text-[#222222]">
      {/* .w-background-video .home-hero_video ambient background canvas */}
      <div
        data-autoplay="true"
        data-loop="true"
        data-wf-ignore="true"
        className="home-hero_video w-background-video w-background-video-atom pointer-events-none"
      >
        <HeroAmbientCanvas />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
        {/* Desktop: Left Content / Right Animation. Mobile: Stacked Up & Down */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDE: Content */}
          <m.div
            className="lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <m.div
              variants={fadeInUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E8E2D3] bg-white px-4 py-1.5 text-xs font-black text-[#222222] shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#E0B100] animate-pulse" />
              <span>Unified School Operating System</span>
            </m.div>

            <m.h1
              variants={fadeInUp}
              className="display-xl mb-6 font-black leading-[1.02] tracking-[-0.04em] text-[#222222]"
            >
              Run Your Entire School{" "}
              <span className="text-[#D49B00]">on One Platform.</span>
            </m.h1>

            <m.p
              variants={fadeInUp}
              className="mb-8 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg font-medium"
            >
              Centralized school operations, smart LMS learning, AI voice calling, live GPS &amp; RFID
              bus tracking, and automated fee management—built for modern institutions.
            </m.p>

            <m.div
              variants={fadeInUp}
              className="flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row lg:justify-start"
            >
              <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[#222222] px-8 py-4 text-sm font-black text-white shadow-[0_18px_36px_-10px_rgba(34,34,34,0.25)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-black"
              >
                <span>Book a Free Demo</span>
                <ArrowRight className="h-4 w-4 text-[#FAC515]" />
              </Link>
              <a
                href="#features"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#E0B100]/60 bg-[#FFF4D6] px-8 py-4 text-sm font-black text-[#222222] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FCE8B2]"
              >
                <span>Explore Features</span>
              </a>
            </m.div>
          </m.div>

          {/* RIGHT SIDE: 8AM Live Command Animation */}
          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <div className="rounded-[28px] border border-[#E8E2D3] bg-white p-4 sm:p-5 shadow-[0_32px_80px_-20px_rgba(34,34,34,0.14)] space-y-4">
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-[#E8E2D3] pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#222222] text-[11px] font-black text-[#FAC515]">
                    8AM
                  </span>
                  <div>
                    <p className="text-xs font-black text-[#222222]">Live Campus Pulse</p>
                    <p className="text-[10px] font-semibold text-stone-500">Multi-School Command</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4D6] px-2.5 py-1 text-[10px] font-black text-[#B48200]">
                  <Building2 className="h-3 w-3" />
                  All Branches Synced
                </span>
              </div>

              {/* Animated Route Canvas */}
              <div className="relative rounded-2xl bg-[#1C1917] p-4 text-white overflow-hidden">
                <div className="mb-2 flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-[#FAC515]">
                  <span className="inline-flex items-center gap-1.5">
                    <Radio className="h-3 w-3" />
                    GPS &amp; RFID Live Telemetry
                  </span>
                  <span>Bus 04 · On Schedule</span>
                </div>

                <div className="relative h-36 w-full rounded-xl bg-[#11100F] border border-white/10 overflow-hidden p-2">
                  <svg viewBox="0 0 380 130" className="h-full w-full" fill="none" aria-hidden="true">
                    <path
                      d="M0 32 H380 M0 65 H380 M0 98 H380 M76 0 V130 M152 0 V130 M228 0 V130 M304 0 V130"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                    />
                    <path
                      d="M 32 98 C 105 98, 128 30, 205 52 C 268 68, 298 30, 348 36"
                      stroke="rgba(250,197,21,0.28)"
                      strokeWidth="4"
                      strokeDasharray="6 6"
                      strokeLinecap="round"
                    />
                    <m.path
                      d="M 32 98 C 105 98, 128 30, 205 52 C 268 68, 298 30, 348 36"
                      stroke="#FAC515"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0.15 }}
                      animate={{ pathLength: [0.15, 1, 0.15] }}
                      transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <circle cx="32" cy="98" r="5" fill="#FFFFFF" />
                    <circle cx="132" cy="54" r="5" fill="#FAC515" />
                    <circle cx="242" cy="54" r="5" fill="#E0B100" />
                    <circle cx="348" cy="36" r="7" fill="#FAC515" stroke="#222222" strokeWidth="2" />
                  </svg>

                  <m.div
                    aria-hidden
                    animate={{
                      left: ["9%", "34%", "62%", "86%"],
                      top: ["70%", "38%", "40%", "24%"],
                    }}
                    transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 rounded-full bg-[#FAC515] px-2.5 py-1 text-[10px] font-black text-[#222222] shadow-md"
                  >
                    <Bus className="h-3 w-3" />
                    <span>BUS 04</span>
                  </m.div>
                </div>

                {/* Live Rotating Event Strip */}
                <div className="mt-3 min-h-[60px]">
                  <AnimatePresence mode="wait">
                    <m.div
                      key={current.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="flex items-center gap-3 rounded-xl bg-white/10 p-3 border border-white/10"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FAC515] text-[#222222]">
                        <FeedIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-black uppercase tracking-wider text-[#FAC515]">
                          {current.badge}
                        </p>
                        <p className="truncate text-xs font-bold text-white">{current.title}</p>
                        <p className="truncate text-[11px] text-white/70">{current.detail}</p>
                      </div>
                    </m.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Bottom Animated Micro-Row: AI Voice + Smart Fees */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#FFF4D6] p-3.5 border border-[#E0B100]/30 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-[#B48200]">
                      AI Voice Automation
                    </p>
                    <p className="text-xs font-black text-[#222222]">Absentee &amp; Calls</p>
                  </div>
                  <div className="flex items-center gap-1 h-5 shrink-0">
                    {[45, 90, 60, 100, 50].map((h, idx) => (
                      <m.span
                        key={idx}
                        animate={{ height: ["30%", `${h}%`, "35%"] }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: idx * 0.12,
                          ease: "easeInOut",
                        }}
                        className="w-1 rounded-full bg-[#222222]"
                      />
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F8F7F2] p-3.5 border border-[#E8E2D3] flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-[#B48200]">
                      Smart Fees &amp; LMS
                    </p>
                    <p className="text-xs font-black text-[#222222]">Auto-Debits &amp; Reports</p>
                  </div>
                  <CheckCircle2 className="h-5 w-5 text-[#B48200] shrink-0" />
                </div>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
