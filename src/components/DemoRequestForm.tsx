"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { EMAIL } from "@/lib/site";

export default function DemoRequestForm() {
  const [draftReady, setDraftReady] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const fields = [
      ["Full name", "name"],
      ["Work email", "email"],
      ["Phone number", "phone"],
      ["School / Institution", "institution"],
      ["Designation", "designation"],
      ["Number of students", "students"],
      ["Number of branches", "branches"],
      ["Preferred demo date", "date"],
      ["Preferred time", "time"],
      ["Additional requirements", "requirements"],
    ];
    const body = fields
      .map(([label, name]) => {
        const value = String(formData.get(name) ?? "").trim();
        return `${label}: ${value || "Not provided"}`;
      })
      .join("\n");
    const institution = String(formData.get("institution") ?? "").trim();
    const subject = institution
      ? `8am demo request - ${institution}`
      : "8am demo request";

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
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
            Thank you for your interest in 8am! Your demo request email draft
            should now be ready. Please send it from your email app to complete
            your request. If it didn&apos;t open, email us at{" "}
            <a className="font-semibold underline" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            .
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-medium text-[#222222]">
            Full Name <span className="text-[#927000]">*</span>
            <input
              autoComplete="name"
              className="mt-2 w-full rounded-xl border border-[#DDD6C8] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20"
              name="name"
              placeholder="Your name"
              required
            />
          </label>
          <label className="block text-sm font-medium text-[#222222]">
            Work Email Address <span className="text-[#927000]">*</span>
            <input
              autoComplete="email"
              className="mt-2 w-full rounded-xl border border-[#DDD6C8] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20"
              name="email"
              placeholder="you@school.com"
              required
              type="email"
            />
          </label>
          <label className="block text-sm font-medium text-[#222222]">
            Phone Number <span className="text-[#927000]">*</span>
            <input
              autoComplete="tel"
              className="mt-2 w-full rounded-xl border border-[#DDD6C8] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20"
              name="phone"
              placeholder="+91"
              required
              type="tel"
            />
          </label>
          <label className="block text-sm font-medium text-[#222222]">
            School / Institution Name{" "}
            <span className="text-[#927000]">*</span>
            <input
              autoComplete="organization"
              className="mt-2 w-full rounded-xl border border-[#DDD6C8] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20"
              name="institution"
              placeholder="Your institution"
              required
            />
          </label>
          <label className="block text-sm font-medium text-[#222222]">
            Your Designation
            <input
              autoComplete="organization-title"
              className="mt-2 w-full rounded-xl border border-[#DDD6C8] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20"
              name="designation"
              placeholder="e.g. Principal"
            />
          </label>
          <label className="block text-sm font-medium text-[#222222]">
            Number of Students
            <input
              className="mt-2 w-full rounded-xl border border-[#DDD6C8] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20"
              min="1"
              name="students"
              placeholder="Approximate count"
              type="number"
            />
          </label>
          <label className="block text-sm font-medium text-[#222222]">
            Number of Branches
            <input
              className="mt-2 w-full rounded-xl border border-[#DDD6C8] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20"
              min="1"
              name="branches"
              placeholder="e.g. 1"
              type="number"
            />
          </label>
          <label className="block text-sm font-medium text-[#222222]">
            Preferred Demo Date
            <input
              className="mt-2 w-full rounded-xl border border-[#DDD6C8] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20"
              name="date"
              type="date"
            />
          </label>
          <label className="block text-sm font-medium text-[#222222] sm:col-span-2">
            Preferred Time
            <input
              className="mt-2 w-full rounded-xl border border-[#DDD6C8] bg-white px-4 py-3 text-sm text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20 sm:max-w-[calc(50%-0.625rem)]"
              name="time"
              type="time"
            />
          </label>
        </div>

        <label className="block text-sm font-medium text-[#222222]">
          Additional Requirements
          <textarea
            className="mt-2 min-h-32 w-full resize-y rounded-xl border border-[#DDD6C8] bg-white px-4 py-3 text-sm leading-relaxed text-[#222222] outline-none transition focus:border-[#927000] focus:ring-2 focus:ring-[#E0B100]/20"
            name="requirements"
            placeholder="Anything specific you'd like us to cover?"
            rows={4}
          />
        </label>

        <button
          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#222222] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#927000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#927000] sm:w-auto"
          type="submit"
        >
          Request a Demo
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
          />
        </button>
        <p className="text-xs leading-relaxed text-[#746A55]">
          Submitting opens a prefilled email draft. Your request is sent only
          after you send that email.
        </p>
      </form>
    </div>
  );
}
