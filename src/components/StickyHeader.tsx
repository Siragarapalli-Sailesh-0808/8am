"use client";
import React, { useState, useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { EMAIL, PHONE_DISPLAY, PHONE_NUMBER, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";
import { FEATURE_SECTIONS } from "@/lib/features";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Schools", href: "/schools" },
  { name: "Parents", href: "/parents" },
  { name: "Features", href: "/features" },
  { name: "About Us", href: "/company" },
];
const contactLink = { name: "Contact Us", href: "/contact" };
const featureMenuItems = FEATURE_SECTIONS.flatMap((section) =>
  section.features.map((feature) => ({ ...feature, sectionId: section.id })),
);

export default function StickyHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFeaturesMenuOpen, setIsFeaturesMenuOpen] = useState(false);
  const pathname = usePathname();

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
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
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
      <header className="sticky top-0 z-[100] w-full bg-[#FBF8F1]/95 backdrop-blur-md">
        <div
          className="relative mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5 md:px-8"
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
            className="hidden items-center gap-0 min-[480px]:flex"
            aria-label="Main"
          >
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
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
                    className={`px-1 py-1 text-[9px] font-medium transition-colors md:px-2 md:text-xs ${
                      isActive
                        ? "text-[#927000]"
                        : "text-[#3F3A31]/80 hover:text-[#927000]"
                    }`}
                  >
                    {item.name}
                  </Link>
                  {isFeatureLink && (
                    <AnimatePresence>
                      {isFeaturesMenuOpen && (
                        <m.div
                          id="features-mega-menu"
                          role="region"
                          aria-labelledby="features-mega-menu-title"
                          data-features-menu-panel=""
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-1/2 top-full z-[110] w-[calc(100vw-2rem)] max-w-3xl max-h-[calc(100vh-5rem)] -translate-x-1/2 overflow-y-auto rounded-2xl border border-[#E8E2D3] bg-white shadow-[0_20px_60px_rgba(34,34,34,0.16)] overscroll-contain"
                        >
                          <div className="border-b border-[#E8E2D3] bg-[#FBF8F1] px-4 py-2.5">
                            <h2
                              id="features-mega-menu-title"
                              className="text-xs font-bold text-[#222222]"
                            >
                              Explore all features
                            </h2>
                          </div>
                          <div className="grid grid-cols-1 gap-0 p-1.5 min-[480px]:grid-cols-2 min-[900px]:grid-cols-3">
                            {featureMenuItems.map((feature) => (
                              <Link
                                key={`${feature.sectionId}-${feature.title}`}
                                href={`/features#${feature.sectionId}`}
                                onClick={() =>
                                  setIsFeaturesMenuOpen(false)
                                }
                                className="group flex min-w-0 items-center gap-1.5 rounded-lg p-1.5 transition-colors hover:bg-[#FBF8F1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#927000]"
                              >
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FBF3D5] text-[#927000] transition-colors group-hover:bg-[#F3C844]">
                                  <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5"
                                  />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-xs font-semibold leading-snug text-[#222222] group-hover:text-[#927000]">
                                    {feature.title}
                                  </span>
                                </span>
                              </Link>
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
            className="hidden items-center gap-1 min-[480px]:flex"
            onMouseEnter={() => setIsFeaturesMenuOpen(false)}
          >
            <Link
              href={contactLink.href}
              aria-current={pathname === contactLink.href ? "page" : undefined}
              className={`rounded-md border border-[#D8D1C4] px-2 py-1.5 text-[9px] font-medium transition-colors hover:border-[#927000] hover:text-[#927000] sm:text-[10px] ${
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
            onClick={() => setIsMenuOpen((o) => !o)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 rounded-lg border border-[#D8D1C4] bg-white/60 min-[480px]:hidden"
          >
            <m.span
              animate={isMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              className="block h-[2px] w-4 bg-[#222222]"
            />
            <m.span
              animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block h-[2px] w-4 bg-[#222222]"
            />
            <m.span
              animate={isMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              className="block h-[2px] w-4 bg-[#222222]"
            />
          </button>
        </div>
      </header>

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
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#FBF8F1] lg:hidden"
          >
            <nav className="flex flex-col items-center gap-5 text-center px-6">
              {[...navLinks, contactLink].map((link, i) => (
                <m.div
                  key={link.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-serif text-3xl font-bold tracking-tight text-[#222222] transition-colors hover:text-[#927000]"
                  >
                    {link.name}
                  </Link>
                </m.div>
              ))}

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
