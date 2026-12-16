"use client";
import React, { useState, useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { EMAIL, PHONE_DISPLAY, PHONE_NUMBER, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Schools", href: "/schools" },
  { name: "Parents", href: "/parents" },
  { name: "Features", href: "/features" },
  { name: "About Us", href: "/company" },
  { name: "Contact Us", href: "/contact" },
];

export default function StickyHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isDarkHeroPage =
    pathname === "/company" ||
    pathname === "/schools" ||
    pathname === "/parents" ||
    pathname === "/features";
  const blendsWithDarkHero = isDarkHeroPage && !isScrolled;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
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

  return (
    <>
      <header
        className={`sticky top-0 z-[100] w-full backdrop-blur-md transition-colors duration-200 ${
          isScrolled
            ? "bg-[#F8F7F2]"
            : blendsWithDarkHero
              ? "bg-[#1C1917]"
              : "bg-[#F8F7F2]"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5 md:px-8">
          <Link href="/" aria-label="8AM home" className="flex items-center shrink-0">
            <Image
              src="/media/logo-horizontal.webp"
              alt="8AM"
              width={576}
              height={176}
              preload
              className={`h-7 md:h-8 w-auto ${blendsWithDarkHero ? "brightness-0 invert" : ""}`}
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-2.5 py-1 text-xs font-bold transition-colors ${
                    isActive
                      ? "text-[#B48200]"
                      : blendsWithDarkHero
                        ? "text-white/80 hover:text-white"
                        : "text-[#222222]/80 hover:text-[#B48200]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                blendsWithDarkHero
                  ? "border-white/20 bg-white/10 text-white hover:border-[#25D366] hover:text-[#25D366]"
                  : "border-[#E8E2D3]/80 bg-white/70 text-[#222222] hover:border-[#25D366] hover:text-[#128C7E]"
              }`}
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
            className={`lg:hidden flex flex-col items-center justify-center gap-1.5 w-8 h-8 rounded-lg border ${
              blendsWithDarkHero
                ? "border-white/20 bg-white/10"
                : "border-[#E8E2D3]/80 bg-white/60"
            }`}
          >
            <m.span
              animate={isMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              className={`block w-4 h-[2px] ${blendsWithDarkHero ? "bg-white" : "bg-[#222222]"}`}
            />
            <m.span
              animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className={`block w-4 h-[2px] ${blendsWithDarkHero ? "bg-white" : "bg-[#222222]"}`}
            />
            <m.span
              animate={isMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              className={`block w-4 h-[2px] ${blendsWithDarkHero ? "bg-white" : "bg-[#222222]"}`}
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
            className="lg:hidden fixed inset-0 z-[95] bg-white flex items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-5 text-center px-6">
              {navLinks.map((link, i) => (
                <m.div
                  key={link.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-3xl font-black text-[#222222] hover:text-[#B48200] transition-colors tracking-tight"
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
