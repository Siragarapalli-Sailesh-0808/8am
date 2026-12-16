import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, ArrowRight, Mail, MessageCircle } from "lucide-react";
import {
  EMAIL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "@/lib/site";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    platform: [
      { name: "Core Features", href: "/#features" },
      { name: "Daily Workflow", href: "/#workflow" },
      { name: "School Portal", href: "/schools" },
      { name: "Parent Portal", href: "/parents" },
    ],
    company: [
      { name: "About Us", href: "/company" },
      { name: "Contact Us", href: "/contact" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  };

  return (
    <footer className="bg-[#1C1917] text-white pt-14 pb-12 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-2">
              <Image
                src="/media/logo-horizontal.webp"
                alt="8AM"
                width={576}
                height={176}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-white/70 leading-relaxed font-medium max-w-sm">
              Centralized school management, smart academics &amp; LMS, AI communication, live bus tracking, and smart fees in one unified platform.
            </p>
            <div className="space-y-2 text-xs text-white/70 font-medium">
              <p className="flex items-center gap-2">
                <MapPin size={14} className="text-[#FAC515] shrink-0" />
                <span>Rajahmundry, Andhra Pradesh - 533104</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail size={14} className="text-[#FAC515] shrink-0" />
                <a href={`mailto:${EMAIL}`} className="hover:text-[#FAC515] transition-colors">
                  {EMAIL}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={14} className="text-[#FAC515] shrink-0" />
                <a href={`tel:${PHONE_NUMBER}`} className="hover:text-[#FAC515] transition-colors">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle size={14} className="text-[#25D366] shrink-0" />
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#FAC515] mb-5">
              Platform
            </h4>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 hover:text-white transition-colors inline-flex items-center gap-1 font-medium"
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#FAC515] mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 hover:text-white transition-colors inline-flex items-center gap-1 font-medium"
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-white/5 border border-white/10 p-6">
              <p className="text-base font-black text-white mb-2">
                Ready to simplify school operations? Start here.
              </p>
              <p className="text-xs text-white/70 font-medium mb-5">
                Schedule a live walkthrough of 8AM&apos;s school management, AI voice calling, smart fees, and fleet tracking suite.
              </p>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E0B100] px-5 py-3.5 text-sm font-black text-[#222222] shadow-lg hover:bg-[#FAC515] transition-colors"
              >
                <span>Book a Free Demo</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div className="flex flex-wrap justify-center sm:justify-start gap-6 text-xs font-semibold text-white/60">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy#grievance" className="hover:text-white transition-colors">
              Compliance
            </Link>
          </div>

          <p className="text-xs font-medium text-white/55">
            © {currentYear} Dotmornings Technologies Private Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
