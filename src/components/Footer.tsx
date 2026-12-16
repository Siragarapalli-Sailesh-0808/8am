import Image from "next/image";
import Link from "next/link";
import { EMAIL, PHONE_NUMBER } from "@/lib/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Schools", href: "/schools" },
  { label: "Parents", href: "/parents" },
  { label: "Features", href: "/features" },
  { label: "About Us", href: "/company" },
  { label: "Contact Us", href: "/contact" },
];

const socialNetworks = ["LinkedIn", "Instagram", "Facebook"];

const footerLinkClass =
  "text-sm text-[#57534E] transition-colors hover:text-[#927000]";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#FBF8F1] text-[#222222]">
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-20 sm:h-72 sm:w-72"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-14">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-b border-[#E8E2D3] pb-10 lg:grid-cols-[1.3fr_repeat(4,minmax(0,1fr))]">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="mb-4 inline-flex items-center">
              <Image
                src="/media/logo-horizontal.webp"
                alt="8am"
                width={576}
                height={176}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#57534E]">
              Empowering Education Through Technology.
            </p>
          </div>

          <nav aria-label="Quick Links">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em]">
              Quick Links
            </h2>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em]">
              Get in Touch
            </h2>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${EMAIL}`} className={footerLinkClass}>
                  Email Us
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_NUMBER}`} className={footerLinkClass}>
                  Call Us
                </a>
              </li>
              <li>
                <Link href="/demo" className={footerLinkClass}>
                  Book a Demo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em]">
              Follow Us
            </h2>
            <ul className="space-y-3">
              {socialNetworks.map((network) => (
                <li key={network} className={footerLinkClass}>
                  {network}
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Legal">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em]">
              Legal
            </h2>
            <ul className="space-y-3">
              <li>
                <Link href="/privacy" className={footerLinkClass}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className={footerLinkClass}>
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="pt-6 text-center text-xs text-[#746A55] sm:text-left">
          © 2026 8am. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
