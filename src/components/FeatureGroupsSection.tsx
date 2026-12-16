"use client";

import { useState, type FocusEvent } from "react";
import {
  AudioLines,
  BookOpenCheck,
  Bus,
  Building2,
  ChevronDown,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { FEATURE_GROUPS, type FeatureGroupIcon } from "@/lib/features";

const GROUP_ICONS: Record<FeatureGroupIcon, LucideIcon> = {
  building: Building2,
  community: UsersRound,
  bus: Bus,
  learning: BookOpenCheck,
  voice: AudioLines,
};

function FeatureGroupCard({
  group,
}: {
  group: (typeof FEATURE_GROUPS)[number];
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const isOpen = isHovered || isFocused || isExpanded;
  const Icon = GROUP_ICONS[group.icon];

  function handleBlur(event: FocusEvent<HTMLElement>) {
    const nextTarget = event.relatedTarget;
    if (
      !(nextTarget instanceof Node) ||
      !event.currentTarget.contains(nextTarget)
    ) {
      setIsFocused(false);
    }
  }

  return (
    <article
      id={group.id}
      className={`relative rounded-2xl border p-5 transition-colors duration-200 sm:p-6 ${
        isOpen
          ? "border-[#D9BF6E] bg-white shadow-[0_16px_40px_rgba(34,34,34,0.08)]"
          : "border-[#E8E2D3] bg-white/75"
      }`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setIsHovered(false);
      }}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={handleBlur}
    >
      {group.sectionIds.map((sectionId) => (
        <span
          key={sectionId}
          id={sectionId}
          aria-hidden="true"
          className="absolute -top-20"
        />
      ))}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`${group.id}-features`}
        onClick={() => {
          setIsExpanded((expanded) => !expanded);
          setIsFocused(false);
        }}
        className="flex w-full items-start gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#927000] focus-visible:ring-offset-4"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#927000]">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-serif text-lg font-bold leading-snug text-[#222222] sm:text-xl">
            {group.title}
          </span>
          <span className="mt-2 block text-sm leading-relaxed text-[#57534E]">
            {group.description}
          </span>
          <span className="mt-4 flex items-center justify-between gap-3 text-xs font-semibold text-[#746A55]">
            <span>{group.features.length} capabilities</span>
            <span className="inline-flex items-center gap-1 text-[#927000]">
              Explore
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </span>
          </span>
        </span>
      </button>
      <div
        id={`${group.id}-features`}
        aria-hidden={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isOpen
            ? "mt-5 grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul className="min-h-0 overflow-hidden divide-y divide-[#EEE8DC] border-t border-[#EEE8DC]">
          {group.features.map((feature) => (
            <li key={feature.title} className="py-3 first:pt-4 last:pb-0">
              <h3 className="text-sm font-semibold text-[#222222]">
                {feature.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function FeatureGroupsSection() {
  return (
    <section
      id="platform-features"
      className="scroll-mt-16 bg-[#FBF8F1] py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-8 max-w-3xl md:mb-10">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
            EXPLORE THE PLATFORM
          </p>
          <h2 className="mb-4 font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
            Five connected areas. One simpler school day.
          </h2>
          <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
            Hover or select a group to preview the features inside.
          </p>
        </div>
        <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {FEATURE_GROUPS.map((group) => (
            <FeatureGroupCard key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
