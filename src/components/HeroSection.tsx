"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { m, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import {
  DrawUnderline,
  Eyebrow,
  HeroEntrance,
  SlideLabel,
  WordReveal,
} from "@/components/MotionPrimitives";
import { FEATURE_MODULES_LIST } from "@/lib/features";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const circleLeftY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const circleRightY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -16]);

  return (
    <section ref={sectionRef} className="relative bg-white">
      <div className="relative isolate flex min-h-[calc(100dvh-var(--header-height))] items-center justify-center overflow-hidden rounded-b-[28px] bg-[#FBF8F1] text-[#222222]">
        <m.div
          aria-hidden="true"
          style={{ y: circleLeftY }}
          initial={{ opacity: 0, scale: 0.72 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="motion-enter absolute -left-8 bottom-3 h-24 w-24 rounded-full bg-[#F3C844] sm:-left-12 sm:bottom-4 sm:h-40 sm:w-40 lg:bottom-10 lg:left-[-5rem] lg:h-64 lg:w-64"
        >
          <m.span
            className="absolute inset-[-22%] rounded-full bg-[#F3C844] blur-2xl"
            animate={{ opacity: [0.22, 0.5, 0.22] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </m.div>
        <m.div
          aria-hidden="true"
          style={{ y: circleRightY }}
          initial={{ opacity: 0, scale: 0.72 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="motion-enter absolute -right-8 bottom-5 h-24 w-24 rounded-full bg-[#F3C844] sm:-right-12 sm:bottom-8 sm:h-40 sm:w-40 lg:bottom-16 lg:right-[-5rem] lg:h-64 lg:w-64"
        >
          <m.span
            className="absolute inset-[-22%] rounded-full bg-[#F3C844] blur-2xl"
            animate={{ opacity: [0.22, 0.5, 0.22] }}
            transition={{
              duration: 3.4,
              delay: 0.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </m.div>

        <m.figure
          style={{ y: photoY }}
          className="absolute bottom-0 left-0 z-0 h-24 w-[24vw] min-w-[76px] max-w-[104px] sm:h-32 sm:w-[22vw] sm:max-w-[180px] lg:h-48 lg:w-[18vw] lg:max-w-[220px]"
        >
          <m.div
            className="motion-enter relative h-full w-full"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/media/indian-admin.png"
              alt="Institution administrator working at a computer"
              fill
              priority
              sizes="(max-width: 640px) 24vw, (max-width: 1024px) 22vw, 220px"
              className="rounded-t-[999px] object-cover object-[60%_center] grayscale"
            />
          </m.div>
        </m.figure>

        <m.figure
          style={{ y: photoY }}
          className="absolute bottom-0 right-0 z-0 h-24 w-[24vw] min-w-[76px] max-w-[104px] sm:h-32 sm:w-[22vw] sm:max-w-[180px] lg:h-48 lg:w-[18vw] lg:max-w-[220px]"
        >
          <m.div
            className="motion-enter relative h-full w-full"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/media/parent.webp"
              alt="A parent and child sharing a moment"
              fill
              priority
              sizes="(max-width: 640px) 24vw, (max-width: 1024px) 22vw, 220px"
              className="rounded-t-[999px] object-cover object-center grayscale"
            />
          </m.div>
        </m.figure>

        <div className="page-shell relative z-10 flex flex-col items-center pb-36 pt-8 text-center sm:pb-40 sm:pt-10 lg:pb-40 lg:pt-12">
          <Eyebrow
            immediate
            align="center"
            className="mb-4 uppercase text-[#74652F]"
          >
            ONE PLATFORM FOR YOUR INSTITUTION
          </Eyebrow>
          <h1
            className="hero-heading-line mb-5 w-full max-w-none font-serif text-[clamp(1.45rem,6.2vw,1.9rem)] font-bold leading-[1.08] tracking-tight md:text-[clamp(1.85rem,3.35vw,3rem)]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <WordReveal text="Run your institution from" delay={0.1} />{" "}
            <DrawUnderline delay={0.58}>
              <WordReveal text="one simple place." delay={0.34} />
            </DrawUnderline>
          </h1>
          <HeroEntrance delay={0.16}>
            <p className="mb-6 max-w-3xl text-sm leading-relaxed text-[#57534E] sm:text-base md:text-lg">
              {FEATURE_MODULES_LIST} in one connected platform for your institution.
            </p>
          </HeroEntrance>
          <HeroEntrance
            delay={0.22}
            className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <Link
              href="#what-is-8am"
              className="group inline-flex w-full items-center justify-center rounded-lg bg-[#151515] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-[#333333] sm:w-auto"
            >
              <SlideLabel text="Explore 8am" />
            </Link>
            <Link
              href="/demo"
              className="group inline-flex w-full items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-6 py-3 text-base font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000] sm:w-auto"
            >
              <SlideLabel text="Book a Demo" />
            </Link>
          </HeroEntrance>
          <HeroEntrance delay={0.28}>
            <p className="mt-5 text-xs font-medium tracking-wide text-[#746A55] sm:text-sm">
              One clear view for your whole institution.
            </p>
          </HeroEntrance>
        </div>
        <HeroEntrance
          delay={0.34}
          className="absolute bottom-8 left-0 right-0 z-10 mx-auto w-fit sm:bottom-10 lg:bottom-12"
        >
          <Link
            href="#what-is-8am"
            className="inline-flex items-center gap-1 rounded-full border border-[#D8D1C4] bg-[#FBF8F1]/95 px-3 py-1.5 text-[10px] font-semibold tracking-[0.1em] text-[#74652F] shadow-sm transition-colors hover:border-[#927000] hover:text-[#927000] sm:gap-2 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.16em]"
          >
            SWIPE TO EXPLORE
            <m.span
              aria-hidden="true"
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <ChevronDown className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </m.span>
          </Link>
        </HeroEntrance>
      </div>
    </section>
  );
}
