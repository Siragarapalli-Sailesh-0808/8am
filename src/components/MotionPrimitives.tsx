"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";

const subscribeToNothing = () => () => {};
import { m, useInView, useReducedMotion } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Immediate entrance fade-up for above-the-fold hero content. */
export function HeroEntrance({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </m.div>
  );
}

/** Scroll-triggered fade-up reveal that respects reduced-motion preferences. */
export function ScrollReveal({
  children,
  delay = 0,
  y = 18,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.48, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </m.div>
  );
}

const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const staggerItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
};

/** Staggered container for grids and lists revealed on scroll. */
export function StaggerGrid({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <m.div
      id={id}
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.12 }}
      className={className}
    >
      {children}
    </m.div>
  );
}

/** Child item paired with StaggerGrid. */
export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.div variants={staggerItemVariants} className={className}>
      {children}
    </m.div>
  );
}

/** Dual-label vertical text swap micro-interaction on group hover. */
export function SlideLabel({ text }: { text: string }) {
  return (
    <span className="relative inline-flex h-[1.25em] overflow-hidden leading-[1.25]">
      <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-full block transition-transform duration-300 ease-out group-hover:-translate-y-full"
      >
        {text}
      </span>
    </span>
  );
}

/** Animated golden marker underline that draws in left-to-right. */
export function DrawUnderline({
  children,
  delay = 0.25,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <m.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.65, delay, ease: EASE_OUT }}
        style={{ transformOrigin: "0% 50%" }}
        className="absolute bottom-[0.06em] left-0 right-0 z-0 h-[0.14em] rounded-full bg-[#F3C844]"
      />
    </span>
  );
}

/** Smooth viewport-triggered numeric count-up supporting decimals and affixes. */
export function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  durationMs = 1050,
  useLocale = true,
  className = "",
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  useLocale?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const hasMounted = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
  const [current, setCurrent] = useState(to);

  useEffect(() => {
    if (!hasMounted || prefersReducedMotion) return;

    let frameId = 0;
    if (!isInView) {
      frameId = requestAnimationFrame(() => setCurrent(0));
      return () => cancelAnimationFrame(frameId);
    }

    let startTime = 0;

    const tick = (now: number) => {
      if (startTime === 0) {
        startTime = now;
        setCurrent(0);
        frameId = requestAnimationFrame(tick);
        return;
      }

      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(to * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setCurrent(to);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [durationMs, hasMounted, isInView, prefersReducedMotion, to]);

  const value =
    !hasMounted || prefersReducedMotion || !isInView ? to : current;
  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : useLocale
        ? Math.round(value).toLocaleString("en-US")
        : String(Math.round(value));

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/** Draws a horizontal connector rule left-to-right on scroll entry. */
export function LineDraw({
  className = "",
  delay = 0.1,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <m.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.85, delay, ease: EASE_OUT }}
      style={{ transformOrigin: "0% 50%" }}
      className={className}
    />
  );
}

/** Staggered scale-and-reveal wrapper for layered decorative shapes. */
export function LayerReveal({
  children,
  delay = 0,
  className = "",
  style,
}: {
  children?: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <m.div
      aria-hidden={!children ? true : undefined}
      initial={{ opacity: 0, scale: 0.94, x: -12 }}
      whileInView={{ opacity: 1, scale: 1, x: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
      className={className}
      style={style}
    >
      {children}
    </m.div>
  );
}
