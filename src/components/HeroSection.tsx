"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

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
    let width = 0;
    let height = 0;

    const setupSize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setupSize();
    window.addEventListener("resize", setupSize);

    // Orbital nodes in THE 8AM gold & charcoal palette
    const nodes = Array.from({ length: 24 }, (_, i) => ({
      angle: (i / 24) * Math.PI * 2,
      ringScale: 0.24 + (i % 4) * 0.08,
      speed: (i % 2 === 0 ? 1 : -1) * (0.00025 + (i % 5) * 0.00008),
      size: 2.5 + (i % 3) * 1.3,
      color: i % 3 === 0 ? "rgba(224, 177, 0, 0.78)" : "rgba(34, 34, 34, 0.26)",
    }));

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Proportional 3D perspective horizon grid (identical feel on mobile & desktop)
      ctx.save();
      ctx.strokeStyle = "rgba(34, 34, 34, 0.08)";
      ctx.lineWidth = 1;
      const horizonY = height * 0.45;
      const vanishX = width * 0.5;
      const topSpread = Math.max(width * 0.055, 22);
      const bottomSpread = Math.max(width * 0.34, 130);

      for (let i = -7; i <= 7; i++) {
        ctx.beginPath();
        ctx.moveTo(vanishX + i * topSpread, horizonY);
        ctx.lineTo(vanishX + i * bottomSpread, height);
        ctx.stroke();
      }
      for (let row = 0; row < 8; row++) {
        const progress = ((row / 8) + ((t * 0.00022) % (1 / 8))) % 1;
        const y = horizonY + Math.pow(progress, 1.8) * (height - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      // Glowing orbital rings centered in 8AM gold & charcoal (scaled consistently on mobile & desktop)
      const cx = width * 0.5;
      const cy = height * 0.44;
      const rxUnit = Math.max(width, 520);
      const ryUnit = Math.max(height, 360);

      [0.24, 0.34, 0.44].forEach((scale, idx) => {
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          rxUnit * scale,
          ryUnit * (scale * 0.65),
          (idx - 1) * 0.14 + Math.sin(t * 0.0003) * 0.04,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle =
          idx === 1 ? "rgba(224, 177, 0, 0.34)" : "rgba(34, 34, 34, 0.10)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // Flowing nodes & connections
      const coords = nodes.map((n) => {
        const a = n.angle + t * n.speed;
        const x = cx + Math.cos(a) * rxUnit * n.ringScale;
        const y = cy + Math.sin(a) * ryUnit * (n.ringScale * 0.72);
        return { x, y, size: n.size, color: n.color };
      });

      coords.forEach((p, idx) => {
        const next = coords[(idx + 3) % coords.length];
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(next.x, next.y);
        ctx.strokeStyle = "rgba(224, 177, 0, 0.15)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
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
      window.removeEventListener("resize", setupSize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 block h-full w-full pointer-events-none"
    />
  );
}

export default function HeroSection() {
  return (
    <section className="bg-[#F8F7F2] pb-3 text-[#222222] md:pb-5">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="relative isolate overflow-hidden rounded-b-[28px] bg-[#F8F7F2] pt-8 pb-16 md:pt-12 md:pb-24">
          {/* .w-background-video .home-hero_video ambient 3D-feel looping 8AM animation */}
          <div
            data-autoplay="true"
            data-loop="true"
            data-wf-ignore="true"
            className="home-hero_video w-background-video w-background-video-atom pointer-events-none"
          >
            <HeroAmbientCanvas />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-b from-[#F8F7F2]/30 via-transparent to-[#F8F7F2]/80"
            />
          </div>

          {/* Warm Gold Ambient Radial Highlight */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[480px] w-[780px] rounded-full bg-[radial-gradient(circle,rgba(224,177,0,0.16),transparent_68%)]"
          />

          <div className="relative z-10 mx-auto max-w-4xl px-5 md:px-8">
            <m.div
              className="flex flex-col items-center text-center"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <m.div
                variants={fadeInUp}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8E2D3] bg-white px-4 py-1.5 text-xs font-bold text-[#222222] shadow-sm"
              >
                <span className="h-2 w-2 rounded-full bg-[#E0B100] animate-pulse" />
                <span>Unified School Operating System</span>
              </m.div>

              <m.h1
                variants={fadeInUp}
                className="mb-5 text-4xl sm:text-5xl lg:text-[48px] font-bold leading-[1.06] tracking-[-0.03em] text-[#222222]"
              >
                Run Your Entire School{" "}
                <span className="text-[#D49B00]">on One Platform.</span>
              </m.h1>

              <m.p
                variants={fadeInUp}
                className="mb-8 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#222222]/80 font-medium"
              >
                Centralized school operations, smart LMS learning, AI voice calling, live GPS &amp; RFID
                bus tracking, and automated fee management—built for modern institutions.
              </m.p>

              <m.div
                variants={fadeInUp}
                className="flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row"
              >
                <Link
                  href="/contact"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#222222] px-7 py-4 text-sm font-bold text-white shadow-[0_14px_28px_-10px_rgba(34,34,34,0.28)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-black"
                >
                  <span>Book a Free Demo</span>
                  <ArrowRight className="h-4 w-4 text-[#FAC515]" />
                </Link>
                <a
                  href="#features"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#E0B100]/60 bg-[#FFF4D6] px-7 py-4 text-sm font-bold text-[#222222] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FCE8B2]"
                >
                  <span>Explore Features</span>
                </a>
              </m.div>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
