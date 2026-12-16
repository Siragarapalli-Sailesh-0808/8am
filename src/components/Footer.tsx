import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, Mail, MessageCircle } from "lucide-react";
import {
  EMAIL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
  whatsappLink,
} from "@/lib/site";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinkGroups = [
    {
      title: "Platform",
      links: [
        { name: "Core Features", href: "/features" },
      ],
    },
    {
      title: "Portals",
      links: [
        { name: "School Portal", href: "/schools" },
        { name: "Parent Portal", href: "/parents" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/company" },
        { name: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Compliance", href: "/privacy#grievance" },
      ],
    },
  ];

  return (
    <footer className="border-t border-[#E8E2D3] bg-white py-12 text-[#222222] md:py-14">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 border-b border-[#E8E2D3] pb-10 md:grid-cols-[1.5fr_1fr]">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/media/logo-horizontal.webp"
                alt="8AM"
                width={576}
                height={176}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="max-w-xs text-sm font-medium leading-relaxed text-[#57534E]">
              Centralized school management, smart academics &amp; LMS, AI communication, live bus tracking, and smart fees in one unified platform.
            </p>
            <div className="max-w-xs border border-[#E8E2D3] bg-[#FAFAF8] p-3 text-[11px] leading-relaxed text-[#57534E]">
              <p className="mb-3">
                © {currentYear} Dotmornings Technologies Private Limited. All rights reserved.
              </p>
              <p className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0 text-[#B48200]" />
                <span>Rajahmundry, Andhra Pradesh - 533104</span>
              </p>
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-[10px] font-black uppercase tracking-[0.12em] text-[#222222]">
              Contact
            </h2>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-start gap-2 text-sm font-medium text-[#57534E] transition-colors hover:text-[#B48200]"
                >
                  <Mail size={14} className="mt-0.5 shrink-0" />
                  <span className="break-all">{EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="flex items-center gap-2 text-sm font-medium text-[#57534E] transition-colors hover:text-[#B48200]"
                >
                  <Phone size={14} className="shrink-0" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-[#57534E] transition-colors hover:text-[#128C7E]"
                >
                  <MessageCircle size={14} className="shrink-0" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-8 gap-y-10 pt-8 sm:grid-cols-4"
        >
          {footerLinkGroups.map((group) => (
            <div key={group.title}>
              <h2 className="mb-5 text-[10px] font-black uppercase tracking-[0.12em] text-[#222222]">
                {group.title}
              </h2>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm font-medium text-[#57534E] transition-colors hover:text-[#B48200]"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
