"use client";
import React, { useState, useEffect } from "react";
import { m, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { EMAIL, PHONE_DISPLAY, PHONE_NUMBER, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";
import { FEATURE_MODULES } from "@/lib/features";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Institutions", href: "/institutions" },
  { name: "Parents", href: "/parents" },
  { name: "Features", href: "/features" },
  { name: "About Us", href: "/company" },
];
const contactLink = { name: "Contact Us", href: "/contact" };
const featureMenuItems = FEATURE_MODULES;
const featureMenuColumns = [
  featureMenuItems.slice(0, 5),
  featureMenuItems.slice(5),
];

export default function StickyHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFeaturesMenuOpen, setIsFeaturesMenuOpen] = useState(false);
  const [isMobileFeaturesOpen, setIsMobileFeaturesOpen] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (isMenuOpen || isFeaturesMenuOpen || latest <= 80) {
      setIsHeaderHidden(false);
      return;
    }
    setIsHeaderHidden(latest > previous);
  });

  useEffect(() => {
    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (navigation?.type === "reload") {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        setIsMobileFeaturesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isFeaturesMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsFeaturesMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFeaturesMenuOpen]);

  return (
    <>
      <m.header
        initial={false}
        animate={{ y: isHeaderHidden ? -64 : 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-[100] w-full bg-[#FBF8F1]/95 backdrop-blur-md"
      >
        <m.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="motion-enter relative mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5 md:px-8"
          onMouseLeave={() => setIsFeaturesMenuOpen(false)}
          onBlur={(event) => {
            const nextTarget = event.relatedTarget;
            if (
              !(nextTarget instanceof Element) ||
              !nextTarget.closest(
                "[data-features-menu-trigger], [data-features-menu-panel]",
              )
            ) {
              setIsFeaturesMenuOpen(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") setIsFeaturesMenuOpen(false);
          }}
        >
          <Link
            href="/"
            aria-label="8AM home"
            onMouseEnter={() => setIsFeaturesMenuOpen(false)}
            className="flex shrink-0 items-center"
          >
            <Image
              src="/media/logo-horizontal.webp"
              alt="8AM"
              width={576}
              height={176}
              preload
              className="h-7 w-auto md:h-8"
            />
          </Link>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Main"
          >
            {navLinks.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href === "/features" && pathname.startsWith("/features/"));
              const isFeatureLink = item.name === "Features";
              return (
                <React.Fragment key={item.name}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    aria-expanded={
                      isFeatureLink ? isFeaturesMenuOpen : undefined
                    }
                    aria-controls={
                      isFeatureLink ? "features-mega-menu" : undefined
                    }
                    data-features-menu-trigger={
                      isFeatureLink ? "" : undefined
                    }
                    onMouseEnter={() =>
                      setIsFeaturesMenuOpen(isFeatureLink)
                    }
                    onFocus={() => setIsFeaturesMenuOpen(isFeatureLink)}
                    onClick={() => {
                      if (isFeatureLink) setIsFeaturesMenuOpen(false);
                    }}
                    className={`group relative px-2 py-1 text-xs font-medium transition-colors ${
                      isActive
                        ? "text-[#927000]"
                        : "text-[#3F3A31]/80 hover:text-[#927000]"
                    }`}
                  >
                    <span>{item.name}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-2 -bottom-0.5 h-[2px] origin-left rounded-full bg-[#E0B100] transition-transform duration-300 ease-out ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                  {isFeatureLink && (
                    <AnimatePresence>
                      {isFeaturesMenuOpen && (
                        <m.div
                          id="features-mega-menu"
                          role="region"
                          aria-label="Feature modules menu"
                          data-features-menu-panel=""
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-1/2 top-full z-[110] w-[calc(100vw-2rem)] max-w-[22rem] max-h-[calc(100vh-5rem)] -translate-x-1/2 overflow-y-auto rounded-xl border border-[#E8E2D3] bg-white shadow-[0_16px_40px_rgba(34,34,34,0.14)] overscroll-contain"
                        >
                          <div className="grid grid-cols-2 gap-0 p-0.5">
                            {featureMenuColumns.map((column) => (
                              <div
                                key={column[0].id}
                                className="flex min-w-0 flex-col"
                              >
                                {column.map((feature) => (
                                  <Link
                                    key={feature.id}
                                    href={`/features/${feature.id}`}
                                    onClick={() =>
                                      setIsFeaturesMenuOpen(false)
                                    }
                                    className="group flex min-w-0 items-center justify-between gap-1 rounded-md px-1.5 py-1 transition-colors hover:bg-[#FBF8F1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#927000]"
                                  >
                                    <span className="min-w-0 text-[10px] font-semibold leading-snug text-[#222222] group-hover:text-[#927000]">
                                      {feature.title}
                                    </span>
                                    <ArrowUpRight
                                      aria-hidden="true"
                                      className="h-3 w-3 shrink-0 text-[#927000] opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    />
                                  </Link>
                                ))}
                              </div>
                            ))}
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          <div
            className="hidden items-center gap-1.5 md:flex"
            onMouseEnter={() => setIsFeaturesMenuOpen(false)}
          >
            <Link
              href={contactLink.href}
              aria-current={pathname === contactLink.href ? "page" : undefined}
              className={`rounded-md border border-[#D8D1C4] px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-[#927000] hover:text-[#927000] ${
                pathname === contactLink.href ? "text-[#927000]" : "text-[#3F3A31]"
              }`}
            >
              {contactLink.name}
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-md border border-[#D8D1C4] px-2 py-1.5 text-xs font-medium text-[#3F3A31] transition-colors hover:border-[#25D366] hover:text-[#128C7E] lg:inline-flex"
            >
              WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsMenuOpen((open) => {
                if (open) setIsMobileFeaturesOpen(false);
                return !open;
              });
            }}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/60 md:hidden"
          >
            <span className="relative block h-4 w-4" aria-hidden="true">
              <m.span
                animate={
                  isMenuOpen
                    ? { y: 7, rotate: 45 }
                    : { y: 0, rotate: 0 }
                }
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 top-0 block h-[2px] w-4 origin-center rounded-full bg-[#222222]"
              />
              <m.span
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.16 }}
                className="absolute left-0 top-[7px] block h-[2px] w-4 rounded-full bg-[#222222]"
              />
              <m.span
                animate={
                  isMenuOpen
                    ? { y: -7, rotate: -45 }
                    : { y: 0, rotate: 0 }
                }
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-0 left-0 block h-[2px] w-4 origin-center rounded-full bg-[#222222]"
              />
            </span>
          </button>
        </m.div>
      </m.header>

      <AnimatePresence>
        {isMenuOpen && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[95] overflow-y-auto bg-[#FBF8F1] md:hidden"
          >
            <nav className="mx-auto flex min-h-full w-full max-w-sm flex-col items-center justify-center gap-5 px-6 pb-10 pt-20 text-center">
              {[...navLinks, contactLink].map((link, i) => {
                const isFeatureLink = link.name === "Features";
                return (
                <m.div
                  key={link.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="w-full"
                >
                  {isFeatureLink ? (
                    <div className="w-full">
                      <div className="flex items-center justify-center gap-2">
                        <Link
                          href={link.href}
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsMobileFeaturesOpen(false);
                          }}
                          className="font-serif text-3xl font-bold tracking-tight text-[#222222] transition-colors hover:text-[#927000]"
                        >
                          {link.name}
                        </Link>
                        <button
                          type="button"
                          aria-label={
                            isMobileFeaturesOpen
                              ? "Hide feature modules"
                              : "Show feature modules"
                          }
                          aria-expanded={isMobileFeaturesOpen}
                          aria-controls="mobile-features-list"
                          onClick={() =>
                            setIsMobileFeaturesOpen((open) => !open)
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-full text-[#222222] transition-colors hover:bg-[#F3C844]/30 hover:text-[#927000]"
                        >
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-5 w-5 transition-transform duration-200 ${
                              isMobileFeaturesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                      <AnimatePresence initial={false}>
                        {isMobileFeaturesOpen && (
                          <m.div
                            id="mobile-features-list"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-3 flex flex-col gap-1 border-y border-[#E8E2D3] py-3">
                              {featureMenuItems.map((feature) => {
                                const href = `/features/${feature.id}`;
                                const isActive = pathname === href;
                                return (
                                  <li key={feature.id}>
                                    <Link
                                      href={href}
                                      onClick={() => {
                                        setIsMenuOpen(false);
                                        setIsMobileFeaturesOpen(false);
                                      }}
                                      className={`block rounded-lg px-3 py-2 text-base font-semibold transition-colors ${
                                        isActive
                                          ? "bg-[#FFF4D6] text-[#927000]"
                                          : "text-[#3F3A31] hover:bg-white hover:text-[#927000]"
                                      }`}
                                    >
                                      {feature.title}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </m.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                  <Link
                    href={link.href}
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsMobileFeaturesOpen(false);
                    }}
                    className="font-serif text-3xl font-bold tracking-tight text-[#222222] transition-colors hover:text-[#927000]"
                  >
                    {link.name}
                  </Link>
                  )}
                </m.div>
                );
              })}

              <div className="pt-5 border-t border-stone-100 flex flex-col items-center gap-2.5 text-sm font-bold text-stone-600">
                <a href={`mailto:${EMAIL}`} className="hover:text-[#B48200]">
                  {EMAIL}
                </a>
                <a href={`tel:${PHONE_NUMBER}`} className="hover:text-[#B48200]">
                  Call: {PHONE_DISPLAY}
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 bg-[#25D366] text-white rounded-xl font-black text-xs uppercase tracking-wider"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
