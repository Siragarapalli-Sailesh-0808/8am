"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { EMAIL } from "@/lib/site";

export default function ContactEnquiryForm() {
  const [draftReady, setDraftReady] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const organization = String(formData.get("organization") ?? "");
    const subject = String(formData.get("subject") ?? "");
    const message = String(formData.get("message") ?? "");
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Institution / Organization: ${organization || "Not provided"}`,
      "",
      "Message:",
      message,
    ].join("\n");
    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
      `[8am enquiry] ${subject}`,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setDraftReady(true);
  }

  return (
    <div>
      {draftReady && (
        <div
          role="status"
          aria-live="polite"
          className="mb-5 flex gap-3 rounded-2xl border border-[#D9BF6E] bg-[#FFF9E8] p-4 text-sm leading-relaxed text-[#74652F]"
        >
          <CheckCircle2
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0"
          />
          <p>
            Thank you for contacting 8am! Your email draft should now be ready.
            Please send it from your email app to deliver your enquiry. If it
            didn&apos;t open, email us at{" "}
            <a className="font-semibold underline" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            .
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-2 sm:space-y-4">
        <div className="grid grid-cols-1 gap-2 lg:grid-cols-2 lg:gap-4">
          <label className="block text-[11px] font-medium text-[#222222] sm:text-sm">
            Full Name <span className="text-[#927000]">*</span>
            <input
              autoComplete="name"
              className="mt-1 w-full rounded-xl border border-[#DDD6C8] bg-white px-3 py-2 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20 sm:py-2.5"
              name="name"
              placeholder="Your name"
              required
            />
          </label>
          <label className="block text-[11px] font-medium text-[#222222] sm:text-sm">
            Email Address <span className="text-[#927000]">*</span>
            <input
              autoComplete="email"
              className="mt-1 w-full rounded-xl border border-[#DDD6C8] bg-white px-3 py-2 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20 sm:py-2.5"
              name="email"
              placeholder="you@institution.com"
              required
              type="email"
            />
          </label>
          <label className="block text-[11px] font-medium text-[#222222] sm:text-sm">
            Phone Number
            <input
              autoComplete="tel"
              className="mt-1 w-full rounded-xl border border-[#DDD6C8] bg-white px-3 py-2 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20 sm:py-2.5"
              name="phone"
              placeholder="+91"
              type="tel"
            />
          </label>
          <label className="block text-[11px] font-medium text-[#222222] sm:text-sm">
            Institution / Organization Name
            <input
              autoComplete="organization"
              className="mt-1 w-full rounded-xl border border-[#DDD6C8] bg-white px-3 py-2 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20 sm:py-2.5"
              name="organization"
              placeholder="Your institution"
            />
          </label>
        </div>

        <label className="block text-[11px] font-medium text-[#222222] sm:text-sm">
          Subject <span className="text-[#927000]">*</span>
          <input
            className="mt-1 w-full rounded-xl border border-[#DDD6C8] bg-white px-3 py-2 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20 sm:py-2.5"
            name="subject"
            placeholder="What would you like to discuss?"
            required
          />
        </label>

        <label className="block text-[11px] font-medium text-[#222222] sm:text-sm">
          Your Message <span className="text-[#927000]">*</span>
          <textarea
            className="mt-1 min-h-20 w-full resize-y rounded-xl border border-[#DDD6C8] bg-white px-3 py-2 text-sm leading-relaxed text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20 sm:min-h-24 sm:py-2.5"
            name="message"
            placeholder="Share a little about what you need..."
            required
            rows={3}
          />
        </label>

        <button
          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#222222] px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#927000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#927000] sm:w-auto sm:py-2.5"
          type="submit"
        >
          Submit Enquiry
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
          />
        </button>
        <p className="text-[10px] leading-relaxed text-[#746A55] sm:text-xs">
          Submitting opens a prefilled email draft. Your enquiry is sent only
          after you send that email.
        </p>
      </form>
    </div>
  );
}
