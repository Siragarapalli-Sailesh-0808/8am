"use client";
import React, { useState, useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { EMAIL, PHONE_DISPLAY, PHONE_NUMBER, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";

const navLinks = [
  { name: "Features", href: "/#features" },
  { name: "Workflow", href: "/#workflow" },
  { name: "Schools", href: "/schools" },
  { name: "Parents", href: "/parents" },
  { name: "About Us", href: "/company" },
];

export default function StickyHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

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
        className={`sticky top-0 z-[100] w-full bg-white/95 backdrop-blur-md transition-shadow duration-200 border-b ${
          isScrolled ? "border-[#E8E2D3] shadow-sm" : "border-stone-100"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
          <Link href="/" aria-label="8AM home" className="flex items-center shrink-0">
            <Image
              src="/media/logo-horizontal.webp"
              alt="8AM"
              width={576}
              height={176}
              preload
              className="h-9 md:h-10 w-auto"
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
                  className={`px-3.5 py-2 text-sm font-bold transition-colors ${
                    isActive
                      ? "text-[#B48200]"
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
              className="rounded-xl border border-[#E8E2D3] bg-white px-4 py-2.5 text-sm font-bold text-[#222222] transition-colors hover:border-[#25D366] hover:text-[#128C7E]"
            >
              WhatsApp
            </a>
            <Link
              href="/contact"
              className="rounded-xl bg-[#222222] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-black"
            >
              Book a Free Demo
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((o) => !o)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden flex flex-col items-center justify-center gap-1.5 w-10 h-10 rounded-xl border border-[#E8E2D3] bg-[#F8F7F2]"
          >
            <m.span
              animate={isMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              className="block w-4 h-[2px] bg-[#222222]"
            />
            <m.span
              animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-4 h-[2px] bg-[#222222]"
            />
            <m.span
              animate={isMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              className="block w-4 h-[2px] bg-[#222222]"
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

              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="mt-2 rounded-xl bg-[#E0B100] px-8 py-3.5 text-sm font-black text-[#222222] shadow-lg"
              >
                Book a Free Demo
              </Link>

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
