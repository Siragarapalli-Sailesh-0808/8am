"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";

const subscribeToNothing = () => () => {};
import { m, useInView, useReducedMotion } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Replay entrance motion on scroll, without fading content that is still on screen. */
export const REPLAY_VIEWPORT = {
  once: false,
  amount: "some" as const,
  margin: "80px 0px 80px 0px" as const,
};

/** Word-by-word headline reveal, matching the hero heading. */
export function WordReveal({
  text,
  delay = 0.1,
  stagger = 0.055,
  className = "",
  trigger = "load",
}: {
  text: string;
  delay?: number;
  stagger?: number;
  className?: string;
  trigger?: "load" | "view";
}) {
  const words = text.split(" ").filter(Boolean);

  return (
    <span className={className}>
      {words.map((word, index) => {
        const transition = {
          duration: 0.5,
          delay: delay + index * stagger,
          ease: EASE_OUT,
        };
        const wordMotion = {
          hidden: { y: "110%", opacity: 0 },
          visible: { y: "0%", opacity: 1 },
        };

        return (
          <m.span
            key={`${word}-${index}`}
            className="motion-word inline-block overflow-hidden pb-[0.08em] align-bottom"
            initial="hidden"
            {...(trigger === "view"
              ? {
                  whileInView: "visible",
                  viewport: REPLAY_VIEWPORT,
                }
              : { animate: "visible" })}
          >
            <m.span
              className="motion-enter inline-block"
              variants={wordMotion}
              transition={transition}
            >
              {word}
            </m.span>
            {index < words.length - 1 ? "\u00A0" : null}
          </m.span>
        );
      })}
    </span>
  );
}

/** Section label that slides in on entry. */
export function Eyebrow({
  children,
  className = "",
  immediate = false,
  align = "start",
}: {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  align?: "start" | "center";
}) {
  const viewProps = immediate
    ? {
        initial: { opacity: 0, x: -10 },
        animate: { opacity: 1, x: 0 },
      }
    : {
        initial: { opacity: 0, x: -10 },
        whileInView: { opacity: 1, x: 0 },
        viewport: REPLAY_VIEWPORT,
      };

  return (
    <m.p
      {...viewProps}
      transition={{ duration: 0.48, ease: EASE_OUT }}
      className={`motion-enter text-xs font-semibold tracking-[0.2em] sm:text-sm ${
        align === "center" ? "text-center" : ""
      } ${className}`}
    >
      {children}
    </m.p>
  );
}

/** One-pass gold highlight across a CTA button when it enters view. */
export function CtaShine() {
  return (
    <m.span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.7 }}
    >
      <m.span
        variants={{
          hidden: { x: "-130%" },
          show: {
            x: "230%",
            transition: { duration: 0.95, delay: 0.2, ease: EASE_OUT },
          },
        }}
        className="absolute inset-y-[-30%] left-0 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
      />
    </m.span>
  );
}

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
      className={`motion-enter ${className}`}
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
      viewport={REPLAY_VIEWPORT}
      transition={{ duration: 0.48, delay, ease: EASE_OUT }}
      className={`motion-enter ${className}`}
    >
      {children}
    </m.div>
  );
}

const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export type CardFrom = "left" | "right" | "up";

const CARD_SLIDE = 32;
const MOBILE_CARD_QUERY = "(max-width: 767px)";

function cardItemVariants(from: CardFrom) {
  const hidden =
    from === "left"
      ? { opacity: 0, x: -CARD_SLIDE, y: 0 }
      : from === "right"
        ? { opacity: 0, x: CARD_SLIDE, y: 0 }
        : { opacity: 0, x: 0, y: 20 };

  return {
    hidden,
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.52, ease: EASE_OUT },
    },
  };
}

function useResolvedCardFrom(from: CardFrom): CardFrom {
  const [isMobile, setIsMobile] = useState(true);

  useLayoutEffect(() => {
    const media = window.matchMedia(MOBILE_CARD_QUERY);
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return isMobile ? "up" : from;
}

/** Scroll-triggered slide-in for a single block, such as feature text or a preview. */
export function SlideReveal({
  children,
  from = "up",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  from?: CardFrom;
  delay?: number;
  className?: string;
}) {
  const resolved = useResolvedCardFrom(from);
  const base = cardItemVariants(resolved);
  const variants = {
    hidden: base.hidden,
    visible: {
      ...base.visible,
      transition: { duration: 0.52, ease: EASE_OUT, delay },
    },
  };

  return (
    <m.div
      key={resolved}
      initial="hidden"
      whileInView="visible"
      viewport={REPLAY_VIEWPORT}
      variants={variants}
      className={`motion-enter ${className}`}
    >
      {children}
    </m.div>
  );
}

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
      viewport={REPLAY_VIEWPORT}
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
  from = "up",
}: {
  children: ReactNode;
  className?: string;
  from?: CardFrom;
}) {
  const resolved = useResolvedCardFrom(from);

  return (
    <m.div
      key={resolved}
      variants={cardItemVariants(resolved)}
      className={`motion-enter ${className}`}
    >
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
        viewport={REPLAY_VIEWPORT}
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
  const isInView = useInView(ref, REPLAY_VIEWPORT);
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
      viewport={REPLAY_VIEWPORT}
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
      viewport={REPLAY_VIEWPORT}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
      className={`motion-enter ${className}`}
      style={style}
    >
      {children}
    </m.div>
  );
}
