import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import Link from "next/link";
import ContactEnquiryForm from "@/components/ContactEnquiryForm";
import {
  CtaShine,
  Eyebrow,
  HeroEntrance,
  ScrollReveal,
  SlideLabel,
  StaggerGrid,
  StaggerItem,
  WordReveal,
} from "@/components/MotionPrimitives";
import { FEATURE_MODULES_LIST } from "@/lib/features";
import { EMAIL, PHONE_DISPLAY, PHONE_NUMBER } from "@/lib/site";

const faqs = [
  {
    question: "What is 8am?",
    answer:
      `8am connects ${FEATURE_MODULES_LIST} for institutions and their communities.`,
  },
  {
    question: "Who can use 8am?",
    answer:
      "Institutions, administrators, staff members, and parents can use the platform according to their assigned access.",
  },
  {
    question: "How can our institution get started?",
    answer:
      "Contact our team or submit a demo request to learn more about the platform.",
  },
  {
    question: "How can I request a product demonstration?",
    answer:
      "Use the Book a Demo option on our website to share your institution's details and request a personalized walkthrough.",
  },
];

const contactItems = [
  {
    title: "Email Us",
    description: EMAIL,
    href: `mailto:${EMAIL}`,
    Icon: Mail,
  },
  {
    title: "Call Us",
    description: PHONE_DISPLAY,
    href: `tel:${PHONE_NUMBER}`,
    Icon: Phone,
  },
  {
    title: "Office Address",
    description: "Please email us for office details.",
    Icon: MapPin,
  },
  {
    title: "Working Hours",
    description: "Please contact us to confirm availability.",
    Icon: Clock3,
  },
];

export default function ContactPageContent() {
  return (
    <>
      <section
        id="contact-hero"
        className="relative isolate overflow-hidden bg-[#FBF8F1] home-warm-background"
      >
        <div className="relative mx-auto grid min-h-[33rem] max-w-6xl items-center gap-6 px-5 py-10 sm:min-h-[35rem] md:grid-cols-[1fr_0.85fr] md:px-8 md:py-12">
          <div className="relative z-10 min-w-0">
            <Eyebrow immediate className="mb-4 text-[#927000]">
              GET IN TOUCH
            </Eyebrow>
            <h1 className="mb-5 max-w-xl font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl md:text-6xl">
              <WordReveal text="We'd Love to Hear From You." delay={0.1} />
            </h1>
            <HeroEntrance delay={0.16}>
              <p className="mb-7 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
                Have questions about {FEATURE_MODULES_LIST}? Our team can help
                you find the right information or arrange a focused walkthrough.
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.22} className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#contact-info"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#222222] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#927000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#927000]"
              >
                <SlideLabel text="Contact Our Team" />
                <ArrowDown
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-y-1"
                />
              </Link>
              <Link
                href="/demo"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#D8D1C4] bg-white/70 px-6 py-3.5 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#927000]"
              >
                <CalendarDays aria-hidden="true" className="h-4 w-4" />
                <SlideLabel text="Book a Demo" />
              </Link>
            </HeroEntrance>
          </div>

          <HeroEntrance
            delay={0.16}
            className="relative mx-auto w-full max-w-[28rem] py-6"
          >
            <div aria-hidden="true" className="contents">
              <div className="absolute inset-4 rounded-[2.5rem] bg-[#F3C844]/25 blur-xl" />
              <div className="relative rounded-3xl border border-white bg-white p-4 shadow-[0_18px_48px_rgba(34,34,34,0.1)] sm:p-6">
                <div className="mb-7 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#927000]">
                      8am
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#222222]">
                      Let&apos;s connect
                    </p>
                  </div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4D6] text-[#927000]">
                    <MessageCircle aria-hidden="true" className="h-6 w-6" />
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#F3F0E8] px-4 py-3 text-xs leading-relaxed text-[#57534E]">
                    Looking for a more connected institution experience?
                  </div>
                  <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#222222] px-4 py-3 text-xs leading-relaxed text-white">
                    We&apos;re here to hear what your institution needs.
                  </div>
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#F3F0E8] px-4 py-3 text-xs leading-relaxed text-[#57534E]">
                    Great things start with a conversation.
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-2 border-t border-[#EEE8DC] pt-5">
                  <span className="h-2 w-2 rounded-full bg-[#E0B100]" />
                  <span className="text-[11px] text-[#746A55]">
                    Ready to help you get started
                  </span>
                </div>
              </div>
              <span className="absolute -bottom-1 -right-2 flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#FBF8F1] bg-[#E0B100] text-[#222222] shadow-lg">
                <Mail aria-hidden="true" className="h-6 w-6" />
              </span>
            </div>
          </HeroEntrance>
        </div>
      </section>

      <section
        id="contact-intro"
        className="page-section-spacing scroll-mt-16 bg-white"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
        <ScrollReveal className="mx-auto max-w-4xl text-center">
          <Eyebrow align="center" className="mb-3 text-[#927000]">
            LET&apos;S CONNECT
          </Eyebrow>
          <h2 className="mx-auto mb-4 max-w-3xl font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
            <WordReveal text="Let's Talk About the Modules Your Institution Needs." trigger="view" delay={0} />
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
            Ask us about any 8am module, from ERP and Finance to Transport,
            LMS, and assessment. We&apos;ll help you find the right information.
          </p>
        </ScrollReveal>
        </div>
      </section>

      <section
        id="contact-info"
        className="page-section-spacing scroll-mt-16 bg-[#F3F0E8] home-warm-background"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ScrollReveal className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow className="mb-3 text-[#927000]">REACH OUT TO US</Eyebrow>
              <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
                <WordReveal text="We're Just a Message Away." trigger="view" delay={0} />
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#57534E]">
              Choose the way that works best for you. We&apos;ll be glad to
              connect.
            </p>
          </ScrollReveal>
          <StaggerGrid className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {contactItems.map(({ title, description, href, Icon }, index) => (
              <StaggerItem
                key={title}
                from={index % 2 === 0 ? "left" : "right"}
              >
                <article className="group h-full rounded-xl border border-[#E8E2D3] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#D9BF6E] hover:shadow-lg sm:p-5">
                  <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#927000] transition-colors group-hover:bg-[#E0B100] group-hover:text-[#222222]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mb-2 text-sm font-semibold text-[#222222]">
                    <WordReveal text={title} trigger="view" delay={0} />
                  </h3>
                  {href ? (
                    <a
                      className="break-words text-sm leading-relaxed text-[#57534E] underline decoration-[#D9BF6E] underline-offset-4 transition-colors hover:text-[#927000]"
                      href={href}
                    >
                      {description}
                    </a>
                  ) : (
                    <p className="text-sm leading-relaxed text-[#57534E]">
                      {description}
                    </p>
                  )}
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section
        id="contact-form"
        className="page-section-spacing scroll-mt-16 bg-white"
      >
        <div className="mx-auto grid max-w-6xl gap-3 px-5 md:grid-cols-[0.75fr_1.25fr] md:items-center md:gap-10 md:px-8">
          <ScrollReveal>
            <Eyebrow className="mb-3 text-[#927000]">SEND US AN ENQUIRY</Eyebrow>
            <h2 className="mb-2 max-w-md font-serif text-xl font-bold leading-tight text-[#222222] sm:mb-3 sm:text-3xl">
              <WordReveal text="Tell Us How We Can Help." trigger="view" delay={0} />
            </h2>
            <p className="text-xs leading-relaxed text-[#57534E] sm:text-base">
              Please share your details and message. Our team will get in touch
              with you.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
              <span className="font-medium text-[#222222]">
                Prefer email?
              </span>
              <a
                className="inline-flex items-center gap-1.5 text-[#927000] underline decoration-[#D9BF6E] underline-offset-4"
                href={`mailto:${EMAIL}`}
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                {EMAIL}
              </a>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08} className="rounded-3xl border border-[#E8E2D3] bg-[#FBF8F1] p-3 sm:p-5 md:p-6">
            <ContactEnquiryForm />
          </ScrollReveal>
        </div>
      </section>

      <section
        id="contact-faq"
        className="page-section-spacing scroll-mt-16 bg-[#FBF8F1] home-warm-background"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ScrollReveal className="mb-9 max-w-2xl">
            <Eyebrow className="mb-3 text-[#927000]">NEED HELP?</Eyebrow>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              <WordReveal text="Common Questions, Clear Answers." trigger="view" delay={0} />
            </h2>
          </ScrollReveal>
          <StaggerGrid className="grid gap-3 md:grid-cols-2">
            {faqs.map(({ question, answer }, index) => (
              <StaggerItem
                key={question}
                from={index % 2 === 0 ? "left" : "right"}
              >
                <article className="h-full rounded-xl border border-[#E8E2D3] bg-white p-4 transition-colors hover:border-[#D9BF6E] sm:p-5">
                  <h3 className="mb-3 text-base font-semibold leading-snug text-[#222222]">
                    <WordReveal text={question} trigger="view" delay={0} />
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57534E]">
                    {answer}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section
        id="contact-cta"
        className="page-section-spacing relative isolate overflow-hidden bg-[#222222] text-white"
      >
        <div
          aria-hidden="true"
          className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#F3C844] opacity-10 sm:h-72 sm:w-72"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#F3C844] opacity-10 sm:h-80 sm:w-80"
        />
        <ScrollReveal className="relative mx-auto max-w-6xl px-5 text-center md:px-8">
          <Eyebrow align="center" className="mb-3 text-[#F3C844]">
            HERE WHEN YOU&apos;RE READY
          </Eyebrow>
          <h2 className="mb-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">
            <WordReveal text="Need Help Choosing the Right Modules?" trigger="view" delay={0} />
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Tell us about your institution, and we&apos;ll help you explore the
            relevant 8am features.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/demo"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F3C844] px-6 py-3.5 text-sm font-semibold text-[#222222] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <CtaShine />
              <SlideLabel text="Book a Demo" />
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="#contact-form"
              className="group inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <SlideLabel text="Send an Enquiry" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
