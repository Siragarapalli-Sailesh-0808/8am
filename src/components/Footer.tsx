import Image from "next/image";
import Link from "next/link";
import { ScrollReveal, WordReveal } from "@/components/MotionPrimitives";
import { EMAIL, PHONE_NUMBER } from "@/lib/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Institutions", href: "/institutions" },
  { label: "Parents", href: "/parents" },
  { label: "Features", href: "/features" },
  { label: "About Us", href: "/company" },
  { label: "Contact Us", href: "/contact" },
];

const socialNetworks = ["LinkedIn", "Instagram", "Facebook"];

const footerLinkClass =
  "relative inline-block text-xs text-[#57534E] transition-colors hover:text-[#927000] after:absolute after:-bottom-0.5 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#E0B100] after:transition-transform after:duration-200 hover:after:scale-x-100";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#FBF8F1] text-[#222222]">
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#F3C844] opacity-20 sm:h-52 sm:w-52"
      />
      <ScrollReveal y={14} className="relative mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-9">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 border-b border-[#E8E2D3] pb-7 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))] lg:gap-x-5 [&>*]:min-w-0">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="mb-2 inline-flex items-center">
              <Image
                src="/media/logo-horizontal.webp"
                alt="8am"
                width={576}
                height={176}
                className="h-8 w-auto object-contain sm:h-9"
              />
            </Link>
            <p className="text-xs leading-normal text-[#57534E]">
              Empowering Education Through Technology.
            </p>
          </div>

          <nav aria-label="Quick Links" className="lg:text-right">
            <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em]">
              <WordReveal text="Quick Links" trigger="view" delay={0} />
            </h2>
            <ul className="space-y-2 lg:flex lg:flex-col lg:items-end">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:text-right">
            <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em]">
              <WordReveal text="Get in Touch" trigger="view" delay={0} />
            </h2>
            <ul className="space-y-2 lg:flex lg:flex-col lg:items-end">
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

          <div className="lg:text-right">
            <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em]">
              <WordReveal text="Follow Us" trigger="view" delay={0} />
            </h2>
            <ul className="space-y-2 lg:flex lg:flex-col lg:items-end">
              {socialNetworks.map((network) => (
                <li key={network} className={`${footerLinkClass} lg:text-right`}>
                  {network}
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Legal" className="lg:text-right">
            <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em]">
              <WordReveal text="Legal" trigger="view" delay={0} />
            </h2>
            <ul className="space-y-2 lg:flex lg:flex-col lg:items-end">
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

        <p className="pt-4 text-center text-xs text-[#746A55] sm:text-left">
          © 2026 8am. All Rights Reserved.
        </p>
      </ScrollReveal>
    </footer>
  );
}
