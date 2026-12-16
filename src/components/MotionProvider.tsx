"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

function useScrollReveal(pathname: string) {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const revealDelays = new Map<HTMLElement, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          observer.unobserve(entry.target);

          if (!(entry.target instanceof HTMLElement)) {
            return;
          }

          const element = entry.target;
          element.classList.add("is-visible");

          if (typeof element.animate === "function") {
            element.animate(
              [
                { opacity: 0, translate: "0 1.25rem" },
                { opacity: 1, translate: "0 0" },
              ],
              {
                duration: 650,
                delay: revealDelays.get(element) ?? 0,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              },
            ).onfinish = () => {
              element.style.opacity = "1";
              element.style.translate = "0 0";
            };
          } else {
            element.style.opacity = "1";
            element.style.translate = "0 0";
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    document
      .querySelectorAll<HTMLElement>(
        "main section:not([data-no-scroll-reveal]), main section:not([data-no-scroll-reveal]) article, main > footer",
      )
      .forEach((element) => {
        let delay = 0;

        if (element.matches("article")) {
          const siblings = Array.from(
            element.parentElement?.children ?? [],
          ).filter((sibling) => sibling.matches("article"));
          delay = Math.min(siblings.indexOf(element), 4) * 90;
        }

        revealDelays.set(element, delay);
      });

    document
      .querySelectorAll<HTMLElement>(
        "main section:not([data-no-scroll-reveal]) h1",
      )
      .forEach((heading) => {
        const content = heading.parentElement;
        if (!content) {
          return;
        }

        Array.from(content.children).forEach((child, index) => {
          if (child instanceof HTMLElement) {
            revealDelays.set(child, Math.min(index, 4) * 90);
          }
        });

        Array.from(content.parentElement?.children ?? [])
          .filter(
            (child) => child !== content && !child.hasAttribute("aria-hidden"),
          )
          .forEach((child, index) => {
            if (child instanceof HTMLElement) {
              revealDelays.set(child, 360 + index * 90);
            }
          });
      });

    const revealTargets = Array.from(revealDelays.keys());
    revealTargets.forEach((element) => {
      element.classList.add("scroll-reveal");
      element.style.opacity = "0";
      element.style.translate = "0 1.25rem";
    });

    const frameId = requestAnimationFrame(() => {
      revealTargets.forEach((element) => observer.observe(element));
    });

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [pathname]);
}

// LazyMotion + `m` components ship only the animation features this site uses,
// instead of the full Framer Motion bundle on every page.
// reducedMotion="user" respects the visitor's OS "reduce motion" setting.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  useScrollReveal(usePathname());

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
